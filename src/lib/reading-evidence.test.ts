import { describe, expect, it } from 'vitest';
import { computeCoreLayers, convergenceSignals, type CoreLayers } from './ai/core-layers';
import { personalReadingEvidence, pairReadingEvidence, evidenceMethodCount } from './reading-evidence';
const input = { nameKanji: '山田 花子', nameRomaji: 'HANAKO YAMADA', birthDate: '1990-04-12', birthTime: '09:30', birthTimeUnknown: false, bloodType: 'A' };
const base = computeCoreLayers(input)!;
const fire = { ...base, western: { ...base.western, sunElement: '火', moonElement: '火', moonUncertain: false }, shichu: { ...base.shichu, dayElement: '水' }, eastern: { ...base.eastern, element: '金' }, numerology: { ...base.numerology, lifePath: 4 }, animal: { ...base.animal, group: null } } as CoreLayers;
describe('calculated reading evidence', () => {
  it('consumes the existing five-art verdicts without mutating values', () => {
    const before = JSON.stringify(base);
    const e = personalReadingEvidence(base);
    expect(e.overlaps.length).toBe(convergenceSignals(base).length);
    expect(e.overlaps.length).toBeLessThanOrEqual(3);
    expect(e.contrasts.length).toBeLessThanOrEqual(2);
    expect(JSON.stringify(base)).toBe(before);
  });
  it('labels Sun and Moon as two items of one art, not two arts', () => {
    expect(personalReadingEvidence(fire).overlaps).toEqual([{ trait: 'expression', methods: ['sun', 'moon'] }]);
    expect(evidenceMethodCount(['sun', 'moon'])).toBe(1);
    expect(evidenceMethodCount(['sun', 'moon', 'numerology'])).toBe(2);
  });
  it('omits uncertain Moon evidence and gaps without altering the computed record', () => {
    const unknown = { ...fire, western: { ...fire.western, moonUncertain: true }, cross: [{ pair: '動物占い × 月星座', a: 'x', b: 'y', verdict: 'ギャップ' }] };
    expect(personalReadingEvidence(unknown).overlaps).toEqual([]);
    expect(personalReadingEvidence(unknown).contrasts).toEqual([]);
    expect(unknown.cross).toHaveLength(1);
  });
  it('does not invent missing name, soul or birth data', () => {
    expect(personalReadingEvidence(null)).toEqual({ kind: 'personal', overlaps: [], contrasts: [] });
    const unknown = { ...base, name: null, cross: [{ pair: '姓名の人格 × ソウル数', a: 'x', b: 'y', verdict: 'ギャップ' }] };
    expect(personalReadingEvidence(unknown).contrasts).toEqual([]);
    expect(pairReadingEvidence(base, null)).toEqual({ kind: 'pair', overlaps: [], contrasts: [] });
  });
  it('keeps a shared trait and a true two-person contrast distinct', () => {
    const a: CoreLayers = { ...fire, shichu: { ...fire.shichu, dayElement: '水' }, eastern: { ...fire.eastern, element: '水' } };
    const b: CoreLayers = { ...fire, shichu: { ...fire.shichu, dayElement: '金' }, eastern: { ...fire.eastern, element: '金' } };
    const pair = pairReadingEvidence(a, b);
    expect(pair.overlaps).toEqual([{ trait: 'expression', a: ['sun', 'moon'], b: ['sun', 'moon'] }]);
    expect(pair.contrasts).toEqual([{ a: { trait: 'inquiry', methods: ['pillars', 'zodiac'] }, b: { trait: 'decision', methods: ['pillars', 'zodiac'] } }]);
    const swapped = pairReadingEvidence(b, a);
    expect(swapped.contrasts).toEqual(pair.contrasts.map(x => ({ a: x.b, b: x.a })));
    expect(swapped.overlaps).toEqual(pair.overlaps.map(x => ({ trait: x.trait, a: x.b, b: x.a })));
  });
  it('does not manufacture either a shared trait or a contrast', () => {
    const water = { ...fire, western: { ...fire.western, sunElement: '水', moonElement: '水' } };
    expect(pairReadingEvidence(fire, water).overlaps).toEqual([]);
    expect(pairReadingEvidence(fire, fire).contrasts).toEqual([]);
  });
  it('updates evidence when the actual individual subject changes', () => {
    const next = computeCoreLayers({ ...input, birthDate: '1988-11-03' });
    expect(personalReadingEvidence(next)).not.toEqual(personalReadingEvidence(base));
    expect(pairReadingEvidence(base, next)).not.toEqual(pairReadingEvidence(base, base));
  });
});
