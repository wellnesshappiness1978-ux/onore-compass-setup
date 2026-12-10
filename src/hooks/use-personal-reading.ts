import { useCallback, useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { canStreamResponses, classifyReadingError, consumeReadingJson, consumeReadingStream, type ReadingFailureCode, readingCacheKey, readReadingCache, writeReadingCache, readingCacheEpoch } from '@/lib/reading-cache';
import { localIso } from '@/lib/day-compass';
import type { generateHomeReading } from '@/lib/ai/home-reading.functions';
import type { UserProfile } from '@/components/Onboarding';
import type { Language } from '@/lib/translations';
import { essenceKeys, approachKeys } from '@/lib/trait-reading';
import { readCloudReading, saveCloudReading } from '@/lib/cloud-reading-cache';

type Reading = Awaited<ReturnType<typeof generateHomeReading>>;
type Request = { profile: UserProfile; language: Language; goal?: string; subject?: { label: string; isSelf: boolean }; group?: { name: string; members: UserProfile[] } };
type PartialReading = { primaryComplete?: boolean; catchphrase?: string; essence?: Partial<Reading['essence']>; deeperEssence?: Partial<Reading['deeperEssence']>; approaches?: Partial<Reading['approaches']>; axisSummary?: string; manualCore?: string; manualDecision?: string; manualTiming?: string };
const stringMap = (keys: readonly string[]) => z.object(Object.fromEntries(keys.map(k => [k, z.string()])));
const cacheSchema = z.object({ catchphrase: z.string(), essence: stringMap(essenceKeys), approaches: stringMap(approachKeys), axisSummary: z.string(), approachAvailability: z.record(z.string(), z.enum(['reference', 'context', 'unavailable'])) }).passthrough();
type Flight = { promise: Promise<unknown>; partial?: PartialReading; listeners: Set<(p: PartialReading) => void> };
const flights = new Map<string, Flight>();
/** Waits 30s, 60s, then 120s between automatic attempts after a failed reading. */
export const readingRetryDelay = (attempt: number) => [30_000, 60_000, 120_000][Math.min(attempt, 2)] ?? 120_000;

export function usePersonalReading(request: Request, kind: 'full' | 'quick' = 'full', enabled = true) {
  const client = useQueryClient();
  const [identity, setIdentity] = useState({ key: '', sig: '' });
  const [partial, setPartial] = useState<{ key: string; value: PartialReading }>({ key: '', value: {} });
  const normalized = { ...request, goal: request.goal ?? '', subject: request.subject ?? { label: 'you', isSelf: true } };
  const sig = JSON.stringify(normalized);
  const key = identity.sig === sig ? identity.key : '';
  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const next = readingCacheKey(kind, localIso(new Date()), normalized, data.session?.user.id ?? 'guest');
      const schema = kind === 'full' ? cacheSchema : z.object({ catchphrase: z.string(), essence: stringMap(essenceKeys) });
      const cached = readReadingCache(next, schema);
      if (cached) { client.setQueryData([next], cached); void saveCloudReading(next,cached).catch(()=>undefined); }
      setIdentity({ key: next, sig });
    });
    return () => { active = false; };
  }, [sig, kind, client]);
  const query = useQuery<Reading>({
    queryKey: [key], enabled: Boolean(key) && enabled, staleTime: Infinity, gcTime: Infinity, retry: 3, retryDelay: readingRetryDelay, retryOnMount: false, refetchOnWindowFocus: false,
    queryFn: async () => {
      // Also restore here after query eviction or a screen re-entry: no network for a completed reading.
      const schema = kind === 'full' ? cacheSchema : z.object({ catchphrase: z.string(), essence: stringMap(essenceKeys) });
      const cached = readReadingCache(key, schema);
      if (cached) return cached as Reading;
      let flight = flights.get(key);
      if (!flight) {
        const listeners = new Set<(p: PartialReading) => void>();
        const epoch = readingCacheEpoch();
        const next: Flight = { listeners, promise: Promise.resolve(undefined) };
        next.promise = (async () => {
          const saved = await readCloudReading(key,schema);
          if (saved) { writeReadingCache(key,saved); return saved; }
          const { data: auth } = await supabase.auth.getSession();
          const headers: Record<string, string> = { 'Content-Type': 'application/json' };
          if (auth.session) headers['Authorization'] = `Bearer ${auth.session.access_token}`;
          // The server also stores a signed-in result under this key, so a dropped connection is recoverable.
          const body = JSON.stringify({ ...normalized, kind, cacheKey: key });
          const stream = canStreamResponses();
          const response = await fetch(stream ? '/api/readings' : '/api/readings?mode=json', { method: 'POST', headers, body });
          const value = stream ? await consumeReadingStream(response, value => {
          next.partial = value as PartialReading;
          for (const listener of listeners) listener(next.partial);
          }) : await consumeReadingJson(response);
          if (epoch === readingCacheEpoch()) { writeReadingCache(key,value); await saveCloudReading(key,value).catch(()=>undefined); }
          return value;
        })().finally(() => flights.delete(key));
        flights.set(key, next); flight = next;
      }
      return await flight.promise as Reading;
    },
  });
  useEffect(() => {
    if (!key || !enabled) return;
    const listener = (value: PartialReading) => setPartial({ key, value });
    const flight = flights.get(key);
    if (flight?.partial) listener(flight.partial);
    flight?.listeners.add(listener);
    return () => { flight?.listeners.delete(listener); };
  }, [key, enabled, query.isFetching]);
  const { isError, refetch } = query;
  // Returning from sleep or regaining a connection checks the saved copy first (inside queryFn), once per failure.
  useEffect(() => {
    if (!key || !enabled || typeof window === 'undefined') return;
    const resume = () => { if (document.visibilityState === 'visible' && isError && !flights.has(key)) void refetch(); };
    document.addEventListener('visibilitychange', resume);
    window.addEventListener('online', resume);
    return () => { document.removeEventListener('visibilitychange', resume); window.removeEventListener('online', resume); };
  }, [key, enabled, isError, refetch]);
  useEffect(() => { if (query.error) console.warn('[reading] failed', classifyReadingError(query.error), query.error); }, [query.error]);
  const retry = useCallback(() => { if (key && !flights.has(key)) void refetch(); }, [key, refetch]);
  const failureCode: ReadingFailureCode | 'PENDING' | undefined = query.error ? classifyReadingError(query.error) : query.isFetching ? 'PENDING' : undefined;
  const partialValue = partial.key === key ? partial.value : {};
  // The core pass is final: the screen shows it as confirmed while the remaining passes arrive.
  const primaryReady = Boolean(query.data) || partialValue.primaryComplete === true;
  return { ...query, retry, failureCode, primaryReady, partial: partialValue, isPending: enabled && (!key || query.isPending) };
}