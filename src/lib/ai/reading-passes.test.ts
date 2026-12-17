import { describe, expect, it, vi } from 'vitest';
import { PRIMARY_COMPLETE, readingPassIds, readingPassOptions, readingPassPrompt, readingPasses, readingPassSchema, readingSchema, runPasses } from './home-reading.server';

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
  it('runs five passes in parallel without a scratchpad; only the short lead pass lowers reasoning', async () => {
    const generate = vi.fn(async (p: string) => sample(/THIS PASS \((\w+)\)/.exec(p)![1] as (typeof readingPassIds)[number]));
    const result = await runPasses('P', undefined, undefined, undefined, generate as never);
    expect(generate).toHaveBeenCalledTimes(5);
    for (const call of generate.mock.calls) {
      const id = /THIS PASS \((\w+)\)/.exec((call as unknown[])[0] as string)![1] as (typeof readingPassIds)[number];
      expect((call as unknown[])[4]).toEqual(readingPassOptions[id]);
      expect(readingPassOptions[id].scratchpad).toBe(false);
    }
    expect(readingPassOptions.lead.reasoningEffort).toBe('low');
    for (const id of ['summary', 'essence', 'lenses', 'depth'] as const) expect(readingPassOptions[id]).toEqual({ scratchpad: false });
    expect(readingSchema.safeParse(result).success).toBe(true);
  });
  it('only regenerates passes missing from the saved store', async () => {
    const generate = vi.fn(async (p: string) => sample(/THIS PASS \((\w+)\)/.exec(p)![1] as (typeof readingPassIds)[number]));
    const partials: Record<string, unknown>[] = [];
    await runPasses('P', v => partials.push(v as Record<string, unknown>), undefined, { done: { lead: sample('lead'), summary: sample('summary'), essence: sample('essence'), lenses: sample('lenses') } }, generate as never);
    expect(generate).toHaveBeenCalledTimes(1);
    expect((generate.mock.calls[0] as unknown[])[0]).toContain('THIS PASS (depth)');
    expect(partials[0]?.[PRIMARY_COMPLETE]).toBe(true);
  });
  it('confirms the screen as soon as the lead pass ends, before the long passes', async () => {
    let releaseRest: () => void = () => undefined;
    const rest = new Promise<void>(r => { releaseRest = r; });
    const generate = vi.fn(async (p: string) => {
      const id = /THIS PASS \((\w+)\)/.exec(p)![1] as (typeof readingPassIds)[number];
      if (id !== 'lead') await rest;
      return sample(id);
    });
    const partials: Record<string, unknown>[] = [];
    const run = runPasses('P', v => partials.push(v as Record<string, unknown>), undefined, undefined, generate as never);
    await vi.waitFor(() => expect(partials.at(-1)?.[PRIMARY_COMPLETE]).toBe(true));
    expect(partials.at(-1)?.['manualCore']).toBeTruthy();
    expect(partials.at(-1)?.['axisSummary']).toBeUndefined();
    releaseRest();
    await run;
  });
  it('gives each pass only its own field contracts and keeps shared context', () => {
    const prompt = ['SHARED VOICE:', 'synthesis: about 150', 'name: about 100', 'manualCore, manualDecision, manualTiming: 80–120', 'grandSummary: 500–800', 'essence is six distinct passages', '- essence.outward: x', 'approaches contains all seventeen', 'axisSummary is the conclusion', 'GROUP AXIS SUMMARY OVERRIDE: axisSummary is', 'DEEPER ESSENCE BIRTH REFERENCES:', '{"roots":1}', 'deeperEssence: four', 'Name character grid: 天格', 'BANNED hedges: x'].join('\n');
    const lead = readingPassPrompt(prompt, 'lead');
    for (const kept of ['SHARED VOICE:', 'synthesis: about 150', 'manualCore, manualDecision, manualTiming', 'Name character grid', 'BANNED hedges', 'THIS PASS (lead)']) expect(lead).toContain(kept);
    for (const dropped of ['name: about 100', 'grandSummary: 500', 'essence is six', '- essence.outward', 'approaches contains', 'axisSummary is the conclusion', 'GROUP AXIS SUMMARY OVERRIDE', '{"roots":1}', 'deeperEssence: four']) expect(lead).not.toContain(dropped);
    expect(readingPassPrompt(prompt, 'depth')).toContain('{"roots":1}');
    expect(readingPassPrompt(prompt, 'summary')).toContain('GROUP AXIS SUMMARY OVERRIDE');
    expect(readingPassPrompt(prompt, 'essence')).toContain('- essence.outward');
  });
});
