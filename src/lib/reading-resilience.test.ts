import { describe, expect, it } from 'vitest';
import { classifyReadingError, consumeReadingJson, consumeReadingStream, ReadingFailure } from './reading-cache';
import { acceptableCacheKey } from './ai/reading-stream.server';
import { readingRetryDelay } from '@/hooks/use-personal-reading';

const ndjson = (lines: object[]) => new Response(lines.map(l => JSON.stringify(l)).join('\n') + '\n');

describe('reading resilience', () => {
  it('skips keep-alive pings and returns the completed reading', async () => {
    const partials: unknown[] = [];
    const value = await consumeReadingStream(ndjson([{ type: 'start' }, { type: 'ping' }, { type: 'partial', value: { a: 1 } }, { type: 'ping' }, { type: 'complete', value: { a: 2 } }]), v => partials.push(v));
    expect(value).toEqual({ a: 2 });
    expect(partials).toEqual([{ a: 1 }]);
  });
  it('classifies a stream that ends before completion as INCOMPLETE', async () => {
    await expect(consumeReadingStream(ndjson([{ type: 'ping' }]), () => undefined)).rejects.toMatchObject({ code: 'INCOMPLETE' });
  });
  it('classifies server error frames and HTTP failures as SERVER_ERROR', async () => {
    await expect(consumeReadingStream(ndjson([{ type: 'error', message: 'x' }]), () => undefined)).rejects.toMatchObject({ code: 'SERVER_ERROR' });
    await expect(consumeReadingStream(new Response('no', { status: 503 }), () => undefined)).rejects.toMatchObject({ code: 'SERVER_ERROR' });
  });
  it('reads the non-streaming JSON reply', async () => {
    expect(await consumeReadingJson(Response.json({ type: 'complete', value: { ok: true } }))).toEqual({ ok: true });
    await expect(consumeReadingJson(Response.json({ type: 'error', message: 'x' }, { status: 502 }))).rejects.toBeInstanceOf(ReadingFailure);
  });
  it('maps browser errors to readable codes', () => {
    expect(classifyReadingError(new TypeError('Failed to fetch'))).toBe('NETWORK');
    expect(classifyReadingError(new TypeError('x is not a function'))).toBe('COMPAT_ERROR');
    expect(classifyReadingError(Object.assign(new Error('t'), { name: 'AbortError' }))).toBe('TIMEOUT');
  });
  it('retries after 30s, 60s and 120s', () => {
    expect([0, 1, 2].map(readingRetryDelay)).toEqual([30_000, 60_000, 120_000]);
  });
  it('accepts only reading cache keys for server-side saving', () => {
    expect(acceptableCacheKey('onore-reading:v1:full')).toBe(true);
    expect(acceptableCacheKey('onore-today-ai:v12:x')).toBe(true);
    expect(acceptableCacheKey('profiles')).toBe(false);
    expect(acceptableCacheKey(42)).toBe(false);
  });
});
