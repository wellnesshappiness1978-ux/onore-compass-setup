import { z } from 'zod';

const PREFIX = 'onore-reading:v1:';
const ACCESS_KEY = 'onore-reading-access:v1';
const memory = new Map<string, unknown>();
function touch(key: string) {
  const times: Record<string, number> = JSON.parse(localStorage.getItem(ACCESS_KEY) ?? '{}');
  const live = Object.keys(localStorage).filter(k => k.startsWith(PREFIX));
  const next = Object.fromEntries(live.map(k => [k, k === key ? Date.now() : times[k] ?? 0]));
  localStorage.setItem(ACCESS_KEY, JSON.stringify(next));
}
let cacheEpoch = 0;
export const readingCacheEpoch = () => cacheEpoch;
export function readingCacheKey(kind: string, day: string, request: unknown, owner = 'guest') {
  // Full structured inputs are retained in the key: no collisions between profiles, parents or goals.
  return PREFIX + JSON.stringify([owner, kind === 'full' ? 'full-precision-v10' : kind, day, request]);
}
export function readReadingCache<T>(key: string, schema: z.ZodType<T>): T | undefined {
  try {
    const result = schema.safeParse(memory.get(key) ?? JSON.parse(localStorage.getItem(key) ?? 'null'));
    if (!result.success) return undefined;
    memory.set(key, result.data);
    try { touch(key); } catch { /* optional eviction metadata */ }
    return result.data;
  } catch { return undefined; }
}
export function writeReadingCache(key: string, value: unknown) {
  memory.set(key, value);
  try {
    // Bound device storage; eviction affects only regenerable readings.
    const keys = Object.keys(localStorage).filter(k => k.startsWith(PREFIX));
    if (!keys.includes(key) && keys.length >= 16) {
      let times: Record<string, number> = {};
      try { times = JSON.parse(localStorage.getItem(ACCESS_KEY) ?? '{}'); } catch { /* old storage */ }
      const oldest = keys.sort((a, b) => (times[a] ?? 0) - (times[b] ?? 0))[0] ?? '';
      localStorage.removeItem(oldest);
      // Device copies remain bounded; session memory survives device eviction until sign-out.
    }
    localStorage.setItem(key, JSON.stringify(value));
    touch(key);
  } catch { /* device storage unavailable */ }
}
export function clearReadingCaches() {
  cacheEpoch += 1;
  memory.clear();
  try { localStorage.removeItem(ACCESS_KEY); } catch { /* storage unavailable */ }
  try { for (const key of Object.keys(localStorage)) if (key.startsWith(PREFIX) || key.startsWith('onore-today-ai:')) localStorage.removeItem(key); } catch { /* storage unavailable */ }
}

/** Handles split NDJSON frames and UTF-8 characters, emitting genuine arriving objects. */
export type ReadingFailureCode = 'TIMEOUT' | 'NETWORK' | 'STREAM_UNSUPPORTED' | 'COMPAT_ERROR' | 'SERVER_ERROR' | 'INCOMPLETE';
/** Classified reading failure so the sample notice can show a short diagnostic code. */
export class ReadingFailure extends Error {
  code: ReadingFailureCode;
  constructor(code: ReadingFailureCode, message: string) { super(message); this.name = 'ReadingFailure'; this.code = code; }
}
export function classifyReadingError(error: unknown): ReadingFailureCode {
  if (error instanceof ReadingFailure) return error.code;
  if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')) return 'TIMEOUT';
  if (error instanceof TypeError) return /fetch|network|load/i.test(error.message) ? 'NETWORK' : 'COMPAT_ERROR';
  if (error instanceof SyntaxError) return 'INCOMPLETE';
  return 'SERVER_ERROR';
}
/** True when this browser can read a fetch body incrementally. */
export function canStreamResponses(): boolean {
  return typeof ReadableStream !== 'undefined' && typeof TextDecoder !== 'undefined' && typeof Response !== 'undefined' && 'body' in Response.prototype;
}
/** Handles split NDJSON frames, keep-alive pings and UTF-8 characters, emitting genuine arriving objects. */
export async function consumeReadingStream(response: Response, onPartial: (value: unknown) => void): Promise<unknown> {
  if (!response.ok) throw new ReadingFailure('SERVER_ERROR', `Reading unavailable (${response.status})`);
  if (!response.body || typeof response.body.getReader !== 'function') throw new ReadingFailure('STREAM_UNSUPPORTED', 'Streaming body unavailable');
  const reader = response.body.getReader(), decoder = new TextDecoder();
  let pending = '', complete: unknown;
  const frame = (line: string) => {
    if (!line.trim()) return;
    let event: { type?: string; value?: unknown; message?: string };
    try { event = JSON.parse(line); } catch { throw new ReadingFailure('INCOMPLETE', 'Malformed reading frame'); }
    if (event.type === 'ping') return;
    if (event.type === 'partial') onPartial(event.value);
    if (event.type === 'complete') complete = event.value;
    if (event.type === 'error') throw new ReadingFailure('SERVER_ERROR', event.message ?? 'Reading failed');
  };
  while (true) {
    let chunk: ReadableStreamReadResult<Uint8Array>;
    try { chunk = await reader.read(); } catch { throw new ReadingFailure('NETWORK', 'Connection lost while reading'); }
    pending += decoder.decode(chunk.value, { stream: !chunk.done });
    const lines = pending.split('\n'); pending = lines.pop() ?? '';
    for (const line of lines) frame(line);
    if (chunk.done) break;
  }
  frame(pending);
  if (!complete) throw new ReadingFailure('INCOMPLETE', 'Incomplete reading');
  return complete;
}
/** Non-streaming JSON reply (`?mode=json`) for browsers that cannot read a body incrementally. */
export async function consumeReadingJson(response: Response): Promise<unknown> {
  if (!response.ok) throw new ReadingFailure('SERVER_ERROR', `Reading unavailable (${response.status})`);
  let body: { type?: string; value?: unknown; message?: string };
  try { body = await response.json(); } catch { throw new ReadingFailure('INCOMPLETE', 'Malformed reading'); }
  if (body.type !== 'complete' || !body.value) throw new ReadingFailure('SERVER_ERROR', body.message ?? 'Reading failed');
  return body.value;
}
