import { describe, expect, it, vi } from 'vitest';
import { PRIMARY_COMPLETE, readingPassIds, readingPasses, readingPassSchema, readingSchema, runPasses } from './home-reading.server';

const sample = (id: (typeof readingPassIds)[number]) => {
  const shape = readingPassSchema(id).shape as Record<string, { _def?: unknown }>;
  const full: Record<string, unknown> = {
    catchphrase: 'c', essence: { outward: 'o', inner: 'i', growth: 'g', resilience: 'r', relationships: 'l', gift: 'f' },
    deeperEssence: { roots: 'r', energy: 'e', learning: 'l', guidance: 'g' }, axisSummary: 'a', synthesis: 's'.repeat(80),
    name: 'n'.repeat(40), mind: 'm'.repeat(40), instinct: 'i'.repeat(40), strength: 's'.repeat(40), nameFortune: '', caution: 'c'.repeat(40),
    manualCore: 'm'.repeat(40), manualDecision: 'd'.repeat(40), manualTiming: 't'.repeat(40), keySummary: 'k', grandSummary: 'g'.repeat(520),
    numerologyTrial: 'n', astroRecovery: 'a', pillarsTiming: 'p', animalSwitch: 'a', colorPractice: 'c', helioGuide: 'h',
  };
  const approaches = (readingSchema.shape.approaches as unknown as { shape: Record<string, unknown> }).shape;
  full['approaches'] = Object.fromEntries(Object.keys(approaches).map(k => [k, 'x']));
  return Object.fromEntries(Object.keys(shape).map(k => [k, full[k]]));
};

describe('personal reading passes', () => {
  it('covers every schema field exactly once', () => {
    const all = readingPassIds.flatMap(id => [...readingPasses[id]]);
    expect(new Set(all).size).toBe(all.length);
    expect([...all].sort()).toEqual(Object.keys(readingSchema.shape).sort());
  });
  it('runs every pass in parallel with the same model options and no scratchpad', async () => {
    const generate = vi.fn(async (p: string) => sample(/THIS PASS \((\w+)\)/.exec(p)![1] as (typeof readingPassIds)[number]));
    const result = await runPasses('P', undefined, undefined, undefined, generate as never);
    expect(generate).toHaveBeenCalledTimes(3);
    for (const call of generate.mock.calls) expect((call as unknown[])[4]).toEqual({ scratchpad: false });
    expect(readingSchema.safeParse(result).success).toBe(true);
  });
  it('only regenerates passes missing from the saved store and marks the primary pass complete', async () => {
    const generate = vi.fn(async (p: string) => sample(/THIS PASS \((\w+)\)/.exec(p)![1] as (typeof readingPassIds)[number]));
    const partials: Record<string, unknown>[] = [];
    await runPasses('P', v => partials.push(v as Record<string, unknown>), undefined, { done: { primary: sample('primary'), lenses: sample('lenses') } }, generate as never);
    expect(generate).toHaveBeenCalledTimes(1);
    expect((generate.mock.calls[0] as unknown[])[0]).toContain('THIS PASS (depth)');
    expect(partials[0]?.[PRIMARY_COMPLETE]).toBe(true);
  });
});
