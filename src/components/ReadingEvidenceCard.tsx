import { memo, type ReactNode } from 'react';
import { readingEvidenceCopy } from '@/lib/reading-evidence-copy';
import { evidenceMethodCount, type EvidenceMethod, type ReadingEvidence } from '@/lib/reading-evidence';
import type { Language } from '@/lib/translations';
import { SacredDisclosure } from './ui/sacred-disclosure';

/** Local calculated evidence: no model calls, narration, export or membership mutation. */
export default memo(function ReadingEvidenceCard({ evidence, language, names, detailsAllowed = false }: {
  evidence: ReadingEvidence; language: Language; names?: readonly [string, string]; detailsAllowed?: boolean;
}) {
  const t = readingEvidenceCopy[language];
  const labels = names ?? [t.you, t.other];
  const sources = (methods: EvidenceMethod[], person?: string) => <p className="mt-1 text-xs leading-5 text-muted-foreground">{person ? `${person} · ` : ''}{methods.map(m => t.methods[m]).join(' / ')}{evidenceMethodCount(methods) === 1 && <span className="mt-1 block">{t.sameArt}</span>}</p>;
  const item = (heading: string, content: ReactNode, key: string) => <div key={key} className="min-w-0 border-l-2 border-primary/25 pl-3"><h4 className="text-xs font-medium text-primary">{heading}</h4>{content}</div>;
  const personalOverlap = (x: Extract<ReadingEvidence, { kind: 'personal' }>['overlaps'][number]) => item(t.overlap, <><p className="mt-1 text-sm leading-6">{t.traits[x.trait].name}</p><p className="text-xs leading-5 text-foreground/80">{t.traits[x.trait].description}</p>{sources(x.methods)}</>, x.trait);
  const personalGap = (x: Extract<ReadingEvidence, { kind: 'personal' }>['contrasts'][number]) => item(t.gap, <><p className="mt-1 text-sm leading-6">{t.gaps[x.gap].name}</p><p className="text-xs leading-5 text-foreground/80">{t.gaps[x.gap].description}</p>{sources(x.methods)}</>, x.gap);
  return <section aria-label={evidence.kind === 'personal' ? t.personalTitle : t.pairTitle} data-testid="reading-evidence" className="my-4 min-w-0 rounded-lg border border-primary/20 bg-primary/5 p-3 text-left [overflow-wrap:anywhere] sm:p-4">
    <h3 className="font-serif text-sm text-primary">{evidence.kind === 'personal' ? t.personalTitle : t.pairTitle}</h3>
    <p className="mt-1 text-[11px] leading-4 text-muted-foreground">{t.scope}</p>
    <div className="mt-3 space-y-3">
      {evidence.kind === 'personal' ? <>
        {evidence.overlaps[0] ? personalOverlap(evidence.overlaps[0]) : item(t.overlap, <p className="mt-1 text-xs leading-5 text-muted-foreground">{t.noOverlap}</p>, 'none-overlap')}
        {evidence.contrasts[0] ? personalGap(evidence.contrasts[0]) : item(t.gap, <p className="mt-1 text-xs leading-5 text-muted-foreground">{t.noGap}</p>, 'none-gap')}
        {(evidence.overlaps.length > 1 || evidence.contrasts.length > 1) && <SacredDisclosure title={<span className="text-xs">{t.more}</span>} closeLabel={t.close} className="border-t border-primary/15"><div className="space-y-3 pt-2">{evidence.overlaps.slice(1).map(personalOverlap)}{evidence.contrasts.slice(1).map(personalGap)}</div></SacredDisclosure>}
      </> : <>
        {evidence.overlaps[0] ? item(t.pairOverlap, <><p className="mt-1 text-sm leading-6">{t.traits[evidence.overlaps[0].trait].name}</p><p className="text-xs leading-5 text-foreground/80">{t.traits[evidence.overlaps[0].trait].description}</p>{sources(evidence.overlaps[0].a, labels[0])}{sources(evidence.overlaps[0].b, labels[1])}</>, 'pair-overlap') : item(t.pairOverlap, <p className="mt-1 text-xs leading-5 text-muted-foreground">{t.noOverlap}</p>, 'none-overlap')}
        {evidence.contrasts[0] ? item(t.pairGap, <><p className="mt-1 text-sm leading-6">{labels[0]} · {t.traits[evidence.contrasts[0].a.trait].name}<br />{labels[1]} · {t.traits[evidence.contrasts[0].b.trait].name}</p>{sources(evidence.contrasts[0].a.methods, labels[0])}{sources(evidence.contrasts[0].b.methods, labels[1])}<p className="mt-1 text-xs leading-5 text-foreground/80">{t.pairDifference}</p></>, 'pair-gap') : item(t.pairGap, <p className="mt-1 text-xs leading-5 text-muted-foreground">{t.noGap}</p>, 'none-gap')}
        {detailsAllowed && (evidence.overlaps.length > 0 || evidence.contrasts.length > 0) && <div data-testid="evidence-practice"><SacredDisclosure title={<span className="text-xs">{t.practice}</span>} closeLabel={t.close} className="border-t border-primary/15"><div className="space-y-2 pt-2 text-xs leading-5">{evidence.overlaps[0] && <p>{t.traits[evidence.overlaps[0].trait].practice}</p>}{evidence.contrasts[0] && <><p>{labels[0]} · {t.traits[evidence.contrasts[0].a.trait].practice}</p><p>{labels[1]} · {t.traits[evidence.contrasts[0].b.trait].practice}</p></>}</div></SacredDisclosure></div>}
      </>}
    </div>
  </section>;
});
