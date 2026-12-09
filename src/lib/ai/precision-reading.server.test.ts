import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
const mocks = vi.hoisted(() => ({ stream: vi.fn() }));
vi.mock('@lovable.dev/ai-gateway', async (orig) => ({ ...(await orig<object>()), streamChatCompletion: mocks.stream }));
import { precisionObject, precisionText, stripScratchpad, withScratchpad } from './precision-reading.server';

const chunks = (parts: string[]) => (async function* () { for (const [i, p] of parts.entries()) yield { choices: [{ delta: { content: p }, finish_reason: i === parts.length - 1 ? 'stop' : null }] }; })();

describe('precision reading', () => {
  it('adds the hidden scratchpad first', () => {
    const s = withScratchpad({ type: 'object', properties: { a: { type: 'string' } }, required: ['a'] });
    expect(Object.keys(s['properties'] as object)).toEqual(['internal_reasoning', 'a']);
    expect(stripScratchpad({ internal_reasoning: 'x', a: 1 })).toEqual({ a: 1 });
  });
  it('strips the scratchpad from partials and results and keeps schema validation', async () => {
    mocks.stream.mockResolvedValueOnce(chunks(['{"internal_reasoning":"secret",', '"a":"ok"}']));
    const partials: unknown[] = [];
    const out = await precisionObject('p', z.object({ a: z.string() }).strict(), (v) => partials.push(v));
    expect(out).toEqual({ a: 'ok' });
    expect(JSON.stringify(partials)).not.toContain('secret');
    mocks.stream.mockResolvedValueOnce(chunks(['{"internal_reasoning":"x","b":1}']));
    await expect(precisionObject('p', z.object({ a: z.string() }).strict())).rejects.toThrow();
  });
  it('can omit the scratchpad for large readings', async () => {
    mocks.stream.mockResolvedValueOnce(chunks(['{"a":"ok"}']));
    await precisionObject('p', z.object({ a: z.string() }).strict(), undefined, undefined, { scratchpad: false });
    expect(Object.keys(mocks.stream.mock.calls.at(-1)?.[0].response_format.json_schema.schema.properties)).toEqual(['a']);
  });
  it('uses Carbon by default and Neon for realtime', async () => {
    mocks.stream.mockResolvedValueOnce(chunks(['a'])).mockResolvedValueOnce(chunks(['b']));
    for await (const _ of precisionText([{ role: 'user', content: 'x' }])) void _;
    for await (const _ of precisionText([{ role: 'user', content: 'x' }], undefined, undefined, { tier: 'realtime' })) void _;
    expect(mocks.stream.mock.calls.at(-2)?.[0].model).toBe('google/gemini-4-carbon');
    expect(mocks.stream.mock.calls.at(-1)?.[0].model).toBe('google/gemini-4-neon');
  });
  it('does not retry on non-reasoning errors', async () => {
    mocks.stream.mockReset().mockRejectedValueOnce(new Error('boom'));
    await expect((async () => { for await (const _ of precisionText([{ role: 'user', content: 'x' }])) void _; })()).rejects.toThrow('boom');
    expect(mocks.stream).toHaveBeenCalledTimes(1);
  });
});
