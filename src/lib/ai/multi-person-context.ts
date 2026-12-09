import { computeCoreLayers, convergenceSignals, innerOuterContrasts, type CoreInput } from './core-layers';

/** One person's own computed inputs. Never filled from another person's values. */
type Opt<T> = T | undefined;
export type PersonInput = { label: string; relationship?: Opt<string>; role?: Opt<string>; birthDate: string; birthTime?: Opt<string>; birthTimeUnknown?: Opt<boolean>; nameKanji?: Opt<string>; nameRomaji?: Opt<string>; bloodType?: Opt<string>; birthPlace?: Opt<string>; birthCity?: Opt<string> };

export function personSignals(p: PersonInput) {
  const input: CoreInput = { nameKanji: p.nameKanji ?? p.label, nameRomaji: p.nameRomaji ?? '', birthDate: p.birthDate, birthTime: p.birthTime ?? '', birthTimeUnknown: p.birthTimeUnknown ?? !p.birthTime, bloodType: p.bloodType ?? '', ...(p.birthPlace ? { birthPlace: p.birthPlace } : {}), ...(p.birthCity ? { birthCity: p.birthCity } : {}) };
  const layers = computeCoreLayers(input);
  return { traits: layers ? convergenceSignals(layers) : [], gaps: layers ? innerOuterContrasts(layers) : [] };
}

/** Deterministic multi-person block: per-person convergence/gaps plus shared and contrasting traits. */
export function multiPersonContext(people: PersonInput[], link: { relationship?: Opt<string>; concern?: Opt<string>; goal?: Opt<string>; day?: Opt<string> } = {}): string {
  const sig = people.map(personSignals);
  const blocks = people.map((p, i) => {
    const s = sig[i]!;
    return [`[人物] ${p.label}${p.relationship ? ` / 関係性:${p.relationship}` : ''}${p.role ? ` / 役割:${p.role}` : ''}`,
      `  収束シグナル: ${s.traits.length ? s.traits.map(t => `${t.trait}（${t.systems.join('・')}）`).join(' / ') : '重なる資質なし'}`,
      `  表と内面のギャップ: ${s.gaps.length ? s.gaps.map(g => `${g.pair}：社会の顔=${g.outward} ／ 内面=${g.inner}`).join(' | ') : '目立つギャップなし'}`].join('\n');
  });
  const traitSets = sig.map(s => new Set(s.traits.map(t => t.trait)));
  const counts = new Map<string, number>();
  traitSets.forEach(set => set.forEach(t => counts.set(t, (counts.get(t) ?? 0) + 1)));
  const shared = [...counts].filter(([, n]) => n >= 2).map(([t]) => t).sort();
  const contrasts: string[] = [];
  people.forEach((a, i) => people.forEach((b, j) => {
    if (i >= j) return;
    const onlyA = [...traitSets[i]!].filter(t => !traitSets[j]!.has(t));
    const onlyB = [...traitSets[j]!].filter(t => !traitSets[i]!.has(t));
    if (onlyA.length && onlyB.length) contrasts.push(`${a.label}の${onlyA[0]} ⇔ ${b.label}の${onlyB[0]}`);
  }));
  const linkLine = [link.relationship && `関係性:${link.relationship}`, link.concern && `相談:${link.concern}`, link.goal && `目的:${link.goal}`, link.day && `対象日:${link.day}`].filter(Boolean).join(' / ');
  return [...blocks, '[組み合わせの接続]',
    `  共通点: ${shared.length ? shared.join(' / ') : '共通の収束語なし（違いを補い合う組み合わせとして扱う）'}`,
    `  対照点: ${contrasts.length ? contrasts.slice(0, 6).join(' | ') : 'なし'}`,
    ...(linkLine ? [`  ${linkLine}`] : [])].join('\n');
}

/** Internal-only constraints and shared multi-person voice directives. */
export const multiPersonDirectives = `HOW TO USE [人物] AND [組み合わせの接続] (internal, never quote these labels): ground every point in each person's own signals; never transfer one person's traits to another; describe differences without ranking anyone. Write concrete everyday scenes as direct assertions (no 「たとえば」, no 「〜のように」, no analogies or hypothetical scenes), explain moments of misalignment as differences in rhythm rather than ill intent, and give one ready-to-say sentence. INTERNAL CONSTRAINTS (obey silently, never write them in the body): birth patterns are symbolic reflection, not verified personality, measured compatibility, predictions, medical, investment or hiring judgments. Never write meta phrases such as 「〜として描かれます」「〜という象徴で」「参考値に」「感じ方は経験や場面で変わります」 or any disclaimer; the UI shows disclaimers.`;
