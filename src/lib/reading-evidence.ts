import { convergenceSignals, innerOuterContrasts, type CoreLayers } from './ai/core-layers';

export const evidenceTraits = ['growth', 'expression', 'steadiness', 'decision', 'inquiry', 'harmony', 'empathy', 'intuition'] as const;
export type EvidenceTrait = typeof evidenceTraits[number];
export const evidenceMethods = ['sun', 'moon', 'pillars', 'zodiac', 'numerology', 'animal', 'name', 'soul'] as const;
export type EvidenceMethod = typeof evidenceMethods[number];
export const evidenceGaps = ['direction', 'desire', 'emotion'] as const;
export type EvidenceGap = typeof evidenceGaps[number];
const traits: Record<string, EvidenceTrait> = { 成長: 'growth', 表現: 'expression', 堅実: 'steadiness', 決断: 'decision', 探究: 'inquiry', 調和: 'harmony', 共感: 'empathy', 直感: 'intuition' };
const methods: Record<string, EvidenceMethod> = { '西洋占星術・太陽': 'sun', '西洋占星術・月': 'moon', '四柱推命・日干': 'pillars', 干支: 'zodiac', 数秘術: 'numerology', 動物占い: 'animal' };
const gaps: Record<string, EvidenceGap> = { '四柱推命の日干 × 太陽星座': 'direction', '姓名の人格 × ソウル数': 'desire', '動物占い × 月星座': 'emotion' };
const gapSources: Record<EvidenceGap, EvidenceMethod[]> = { direction: ['pillars', 'sun'], desire: ['name', 'soul'], emotion: ['animal', 'moon'] };
export type EvidenceOverlap = { trait: EvidenceTrait; methods: EvidenceMethod[] };
export type EvidenceContrast = { gap: EvidenceGap; methods: EvidenceMethod[] };
export type PersonalEvidence = { kind: 'personal'; overlaps: EvidenceOverlap[]; contrasts: EvidenceContrast[] };
export type PairEvidence = { kind: 'pair'; overlaps: { trait: EvidenceTrait; a: EvidenceMethod[]; b: EvidenceMethod[] }[]; contrasts: { a: EvidenceOverlap; b: EvidenceOverlap }[] };
export type ReadingEvidence = PersonalEvidence | PairEvidence;

/** Presentation only: consume existing verdicts, never change their calculation or prompt. */
export function personalReadingEvidence(core: CoreLayers | null): PersonalEvidence {
  if (!core) return { kind: 'personal', overlaps: [], contrasts: [] };
  const overlaps = convergenceSignals(core).flatMap(signal => {
    const trait = traits[signal.trait];
    const sources = signal.systems.flatMap(s => methods[s] ? [methods[s]!] : []);
    return trait && sources.length >= 2 ? [{ trait, methods: sources }] : [];
  });
  // An uncertain Moon is already omitted by convergenceSignals; suppress its gap in the UI too.
  const safeCore = core.western.moonUncertain ? { ...core, cross: core.cross.filter(x => x.pair !== '動物占い × 月星座') } : core;
  const contrasts = innerOuterContrasts(safeCore).flatMap(signal => {
    const gap = gaps[signal.pair];
    if (!gap || (gap === 'desire' && (!core.name || !core.numerology.soul))) return [];
    return [{ gap, methods: [...gapSources[gap]] }];
  });
  return { kind: 'personal', overlaps, contrasts };
}

/** Exactly two independent calculated people; no owner fallback or aggregate substitution. */
export function pairReadingEvidence(a: CoreLayers | null, b: CoreLayers | null): PairEvidence {
  if (!a || !b) return { kind: 'pair', overlaps: [], contrasts: [] };
  const left = personalReadingEvidence(a).overlaps;
  const right = personalReadingEvidence(b).overlaps;
  const shared = left.flatMap(x => {
    const y = right.find(y => y.trait === x.trait);
    return y ? [{ trait: x.trait, a: [...x.methods], b: [...y.methods] }] : [];
  }).sort((x, y) => evidenceTraits.indexOf(x.trait) - evidenceTraits.indexOf(y.trait)).slice(0, 1);
  // Stable trait order makes swapping the two people swap attribution, not change the chosen pair.
  const onlyLeft = left.filter(x => !right.some(y => y.trait === x.trait)).sort((x, y) => evidenceTraits.indexOf(x.trait) - evidenceTraits.indexOf(y.trait));
  const onlyRight = right.filter(x => !left.some(y => y.trait === x.trait)).sort((x, y) => evidenceTraits.indexOf(x.trait) - evidenceTraits.indexOf(y.trait));
  return { kind: 'pair', overlaps: shared, contrasts: onlyLeft[0] && onlyRight[0] ? [{ a: onlyLeft[0], b: onlyRight[0] }] : [] };
}

/** Sun/Moon and numerology/soul are items of one method, not independent arts. */
export function evidenceMethodCount(sources: EvidenceMethod[]): number {
  return new Set(sources.map(s => s === 'sun' || s === 'moon' ? 'western' : s === 'soul' ? 'numerology' : s)).size;
}
