// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import ReadingEvidenceCard from './ReadingEvidenceCard';
import { hasDeepCompatibility } from '@/lib/plan-benefits';
import { readingEvidenceCopy } from '@/lib/reading-evidence-copy';
import type { PairEvidence } from '@/lib/reading-evidence';
const evidence: PairEvidence = { kind: 'pair', overlaps: [{ trait: 'expression', a: ['sun', 'moon'], b: ['sun', 'numerology'] }], contrasts: [{ a: { trait: 'decision', methods: ['pillars', 'zodiac'] }, b: { trait: 'inquiry', methods: ['pillars', 'zodiac'] } }] };
describe('evidence visibility and attribution', () => {
  it.each(['free', 'standard', 'vip', 'b2b', 'b2b-premium'])('%s shows the two summaries to everyone, actions only to signed-in VIP+', plan => {
    for (const signedIn of [false, true]) {
      const allowed = signedIn && hasDeepCompatibility(plan);
      const html = renderToStaticMarkup(<ReadingEvidenceCard evidence={evidence} language="ja" names={['人物A', '人物B']} detailsAllowed={allowed} />);
      expect(html).toContain(readingEvidenceCopy.ja.pairOverlap);
      expect(html).toContain(readingEvidenceCopy.ja.pairGap);
      expect(html.includes('data-testid="evidence-practice"')).toBe(signedIn && ['vip', 'b2b', 'b2b-premium'].includes(plan));
      expect(html.includes(`>${readingEvidenceCopy.ja.practice}</span>`)).toBe(allowed);
      expect(html).not.toContain(readingEvidenceCopy.ja.traits.expression.practice);
    }
  });
  it('opens VIP actions only when requested and closes them again', async () => {
    (globalThis as unknown as Record<string, unknown>)['IS_REACT_ACT_ENVIRONMENT'] = true;
    const container = document.createElement('div'); document.body.append(container);
    const root = createRoot(container);
    try {
      await act(async () => root.render(<ReadingEvidenceCard evidence={evidence} language="ja" names={['人物A', '人物B']} detailsAllowed />));
      expect(container.textContent).not.toContain(readingEvidenceCopy.ja.traits.expression.practice);
      const trigger = container.querySelector<HTMLButtonElement>('button[aria-expanded]');
      expect(trigger).not.toBeNull();
      await act(async () => trigger!.click());
      expect(container.textContent).toContain(readingEvidenceCopy.ja.traits.expression.practice);
      await act(async () => trigger!.click());
      expect(container.textContent).not.toContain(readingEvidenceCopy.ja.traits.expression.practice);
    } finally { await act(async () => root.unmount()); container.remove(); }
  });
  it('keeps source names attached to the selected pair and swaps both together', () => {
    const render = (e: PairEvidence, names: readonly [string, string]) => renderToStaticMarkup(<ReadingEvidenceCard evidence={e} language="en" names={names} />);
    expect(render(evidence, ['Alice', 'Bob'])).toContain('Alice · Western astrology: Sun / Western astrology: Moon');
    expect(render(evidence, ['Alice', 'Bob'])).toContain('Bob · Western astrology: Sun / Numerology');
    const swapped: PairEvidence = { kind: 'pair', overlaps: evidence.overlaps.map(x => ({ trait: x.trait, a: x.b, b: x.a })), contrasts: evidence.contrasts.map(x => ({ a: x.b, b: x.a })) };
    expect(render(swapped, ['Bob', 'Alice'])).toContain('Alice · Western astrology: Sun / Western astrology: Moon');
    expect(render(swapped, ['Bob', 'Alice'])).toContain('Bob · Western astrology: Sun / Numerology');
  });
});
