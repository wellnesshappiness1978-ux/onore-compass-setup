/** Raw HTTP boundary for private, progressive structured readings. No shared HTTP cache. */
export async function handleReadingStream(request: Request) {
  let input: unknown;
  try { input = await request.json(); } catch { return new Response('Invalid reading', { status: 400 }); }
  const kind = typeof input === 'object' && input !== null && 'kind' in input ? input.kind : null;
  if (kind !== 'full' && kind !== 'quick' && kind !== 'today') return new Response('Invalid reading', { status: 400 });
  const ownerPromise = verifiedCacheOwner(request, input);
  let run: (onPartial: (value: unknown) => void, signal: AbortSignal) => Promise<unknown>;
  try {
    if (kind === 'today') {
      const module = await import('./today-fortune.server');
      const data = module.parseReadingInput(input);
      run = (onPartial, signal) => module.runReading(data, onPartial, signal);
    } else if (kind === 'quick') {
      const module = await import('./quick-essence.server');
      const data = module.parseReadingInput(input);
      run = (onPartial, signal) => module.runReading(data, onPartial, signal);
    } else {
      const module = await import('./home-reading.server');
      const data = module.parseReadingInput(input);
      // Completed passes are saved separately so a retry only generates the missing ones.
      run = async (onPartial, signal) => {
        const owner = await ownerPromise;
        const store = owner ? await loadPassStore(owner) : undefined;
        return module.runReading(data, onPartial, signal, store);
      };
    }
  } catch { return new Response('Invalid profile', { status: 400 }); }
  const owner = await ownerPromise;
  const jsonMode = new URL(request.url).searchParams.get('mode') === 'json';
  // Generation is detached from the client connection so a dropped phone still gets a saved result.
  const shared = owner ? inflight.get(owner.identity) : undefined;
  const listeners = new Set<(value: unknown) => void>();
  const job = shared ?? (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), GENERATION_LIMIT_MS);
    try {
      const result = await run(value => { for (const l of listeners) l(value); }, controller.signal);
      if (owner) await saveServerReading(owner, result).catch(() => console.error('Reading cache save failed'));
      return result;
    } finally { clearTimeout(timer); if (owner) inflight.delete(owner.identity); }
  })();
  if (owner && !shared) inflight.set(owner.identity, job);
  if (jsonMode) {
    try { return Response.json({ type: 'complete', value: await job }, { headers: { 'Cache-Control': 'private, no-store' } }); }
    catch (error) { return Response.json({ type: 'error', message: safeMessage(error) }, { status: 502, headers: { 'Cache-Control': 'private, no-store' } }); }
  }
  const encoder = new TextEncoder();
  let ping: ReturnType<typeof setInterval> | undefined;
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let open = true;
      const send = (event: object) => { if (!open) return; try { controller.enqueue(encoder.encode(JSON.stringify(event) + '\n')); } catch { open = false; } };
      const listener = (value: unknown) => send({ type: 'partial', value });
      listeners.add(listener);
      ping = setInterval(() => send({ type: 'ping' }), PING_MS);
      try {
        send({ type: 'start' });
        send({ type: 'complete', value: await job });
      } catch (error) {
        console.error('Reading generation failed', error instanceof Error ? error.name : 'UnknownError');
        send({ type: 'error', message: safeMessage(error) });
      } finally {
        clearInterval(ping); listeners.delete(listener);
        if (open) { open = false; try { controller.close(); } catch { /* client already gone */ } }
      }
    },
    cancel() { clearInterval(ping); },
  });
  return new Response(body, { headers: { 'Content-Type': 'application/x-ndjson', 'Cache-Control': 'private, no-store, no-transform' } });
}

const PING_MS = 15_000;
const GENERATION_LIMIT_MS = 6 * 60_000;
type Owner = { userId: string; cacheKey: string; identity: string };
const inflight = new Map<string, Promise<unknown>>();
const safeMessage = (error: unknown) => error instanceof Error && error.message === 'AI is unavailable' ? 'AI is unavailable' : 'Reading could not be generated. Please try again later.';

/** Cache keys the client may ask the server to store for its own verified account. */
export function acceptableCacheKey(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 4000 && (value.startsWith('onore-reading:') || value.startsWith('onore-today-ai:'));
}

async function verifiedCacheOwner(request: Request, input: unknown): Promise<Owner | undefined> {
  const cacheKey = typeof input === 'object' && input !== null && 'cacheKey' in input ? (input as { cacheKey: unknown }).cacheKey : undefined;
  const authorization = request.headers.get('authorization') ?? '';
  if (!acceptableCacheKey(cacheKey) || !authorization.startsWith('Bearer ')) return;
  try {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { data, error } = await supabaseAdmin.auth.getUser(authorization.slice(7));
    if (error || !data.user) return;
    return { userId: data.user.id, cacheKey, identity: `${data.user.id}:${cacheKey}` };
  } catch { return; }
}

async function saveServerReading(owner: Owner, value: unknown) {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(owner.cacheKey))), v => v.toString(16).padStart(2, '0')).join('');
  const { error } = await supabaseAdmin.from('reading_device_cache').upsert({ user_id: owner.userId, cache_key: digest, local_key: owner.cacheKey, result: JSON.parse(JSON.stringify(value)), updated_at: new Date().toISOString() });
  if (error) throw error;
}

const passKey = (owner: Owner) => `onore-reading-parts:${owner.cacheKey}`;
async function passDigest(owner: Owner) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(passKey(owner)))), v => v.toString(16).padStart(2, '0')).join('');
}
/** Server-only partial pass record; its `onore-reading-parts:` prefix is never restored as a finished reading. */
async function loadPassStore(owner: Owner) {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const cache_key = await passDigest(owner);
  let done: Record<string, Record<string, unknown>> = {};
  let chain: Promise<void> = Promise.resolve();
  try {
    const { data } = await supabaseAdmin.from('reading_device_cache').select('result').eq('user_id', owner.userId).eq('cache_key', cache_key).maybeSingle();
    if (data?.result && typeof data.result === 'object' && !Array.isArray(data.result)) done = { ...(data.result as Record<string, Record<string, unknown>>) };
  } catch { /* start fresh */ }
  return {
    done,
    // Writes are chained so a slower earlier upsert never overwrites a later superset.
    save: (id: string, value: Record<string, unknown>) => (chain = chain.then(async () => {
      done = { ...done, [id]: value };
      const { error } = await supabaseAdmin.from('reading_device_cache').upsert({ user_id: owner.userId, cache_key, local_key: passKey(owner), result: JSON.parse(JSON.stringify(done)), updated_at: new Date().toISOString() });
      if (error) throw error;
    })),
  };
}
