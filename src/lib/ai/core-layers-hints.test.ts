import { describe, expect, it } from 'vitest';
import { computeCoreLayers, convergenceSignals, crossAnalysisHints, focusMemo, innerOuterContrasts, type CoreLayers } from './core-layers';

const input = { nameKanji: '山田 花子', nameRomaji: 'YAMADA HANAKO', birthDate: '1990-08-15', birthTime: '10:30', birthTimeUnknown: false, bloodType: 'A' };
const fixed = new Date('2026-01-01T00:00:00Z');
const layers = computeCoreLayers(input, fixed) as CoreLayers;

describe('cross-analysis hints', () => {
  it('leaves the computed layers unchanged', () => {
    const before = JSON.stringify(computeCoreLayers(input, fixed));
    crossAnalysisHints(layers, { bloodType: 'A' });
    expect(JSON.stringify(computeCoreLayers(input, fixed))).toBe(before);
  });
  it('only reports traits shared by two or more systems, with their sources', () => {
    for (const v of convergenceSignals(layers)) expect(v.systems.length).toBeGreaterThanOrEqual(2);
    const fake = { ...layers, western: { ...layers.western, sunElement: '火', moonElement: '火', moonUncertain: false }, shichu: { ...layers.shichu, dayElement: '水' }, eastern: { ...layers.eastern, element: '金' }, numerology: { ...layers.numerology, lifePath: 4 }, animal: { ...layers.animal, group: null } } as CoreLayers;
    expect(convergenceSignals(fake)).toEqual([{ trait: '表現', systems: ['西洋占星術・太陽', '西洋占星術・月'] }]);
  });
  it('skips an uncertain moon', () => {
    const fake = { ...layers, western: { ...layers.western, sunElement: '火', moonElement: '火', moonUncertain: true }, shichu: { ...layers.shichu, dayElement: '水' }, eastern: { ...layers.eastern, element: '金' }, numerology: { ...layers.numerology, lifePath: 4 }, animal: { ...layers.animal, group: null } } as CoreLayers;
    expect(convergenceSignals(fake)).toEqual([]);
  });
  it('never counts blood type, siblings or birthplace as convergence', () => {
    const text = crossAnalysisHints(layers, { bloodType: 'A', siblingOrder: '長女', birthPlace: '東京都' });
    const conv = text.split('\n')[0]!;
    expect(conv).not.toMatch(/血液型|兄弟|出生地/);
    expect(text).toContain('象徴的な背景（性格の根拠にしない）：血液型A・兄弟構成長女・出生地東京都');
  });
  it('builds at most two gaps from existing gap verdicts', () => {
    const fake = { ...layers, cross: [1, 2, 3].map(i => ({ pair: `p${i}`, a: 'a', b: 'b', verdict: '向きが対照的（ギャップ）' })) } as CoreLayers;
    expect(innerOuterContrasts(fake)).toHaveLength(2);
    expect(innerOuterContrasts({ ...layers, cross: [{ pair: 'x', a: 'a', b: 'b', verdict: '同じ向きで重なる' }] } as CoreLayers)).toEqual([]);
  });
  it('selects focus by subject and goal, generic without a goal', () => {
    expect(focusMemo({}).focus[0]).toContain('フリー');
    const m = focusMemo({ goalThemes: ['love'], subject: { label: 'ゆき', isSelf: false } });
    expect(m.focus[0]).toContain('恋愛');
    expect(m.who).toContain('ゆき');
  });
});
