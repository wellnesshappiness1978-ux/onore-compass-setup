import { computeCoreLayers, coreLayersPrompt, crossAnalysisHints, type CoreInput, type HintExtras } from "./core-layers";
import { birthColorSpectrum } from "../birth-color-spectrum";
import { natalSky } from "../natal-sky";
import { directionEnergy } from "../day-compass";
import { biorhythm } from "../team-analysis";
import { nineStarProfile } from "../calendar-traditions";
import { helioPhase } from "./helio-phase";
import { approachStatuses } from "../trait-reading";
import { parseSiblingComposition } from "../sibling-order";
import { computeExtendedArts, extendedArtsPrompt } from "../extended-arts";
import { artPrinciplesPrompt } from "../art-overview-copy";
import { assessDirections, nineStarBoards } from "../kyusei-kigaku";
import { deeperEssenceContext } from '../deeper-essence';
import { consultationHeadings } from "../consultation-card";
import type { Language } from "../translations";

type Input = CoreInput & {
  birthPlace: string;
  nameKana: string;
  birthCity: string;
  siblingOrder: string;
  gender?: "male" | "female" | "other" | "undisclosed";
  father?: { birthDate: string; birthPlace?: string; birthCity?: string } | null | undefined;
  mother?: { birthDate: string; birthPlace?: string; birthCity?: string } | null | undefined;
};

export type ConsultationAnchorInput = {
  targetLabel?: string | undefined;
  isSelf: boolean;
  goal?: string | undefined;
  relationshipType?: string | undefined;
  relationship?: string | undefined;
  group?: { name: string; members: { name: string; relationshipType?: string; relationship?: string; bloodType?: string; siblingOrder?: string }[] } | undefined;
  bloodType?: string | undefined;
  siblingOrder?: string | undefined;
  birthPlace?: string | undefined;
  birthCity?: string | undefined;
};

/** Fixed per-turn consultation conditions: subject, goal, relationship and background. Re-sent before every latest message so long conversations never drift. */
export function consultationAnchor(a: ConsultationAnchorInput): string {
  const bg = (blood?: string, sib?: string) => [blood ? `blood ${blood}` : "", sib ? `siblings ${sib}` : ""].filter(Boolean).join(", ") || "n/a";
  const lines = [
    `[CURRENT CONSULTATION CONDITIONS]`,
    `Subject: ${a.group ? `group "${a.group.name}"` : a.isSelf ? "the account holder (address as あなた)" : `${a.targetLabel ?? "selected member"} (registered member, not the owner)`}`,
    `Goal: ${a.goal?.trim() || "free (no fixed goal)"}`,
  ];
  if (!a.group && !a.isSelf) lines.push(`Relationship to the owner: ${[a.relationshipType, a.relationship].filter(Boolean).join(" / ") || "unspecified"}`);
  if (a.group) lines.push(`Members: ${a.group.members.map(m => `${m.name} (relationship ${[m.relationshipType, m.relationship].filter(Boolean).join(" / ") || "unspecified"}; background ${bg(m.bloodType, m.siblingOrder)})`).join("; ") || "none"}`);
  else lines.push(`Background context only, never personality evidence: ${bg(a.bloodType, a.siblingOrder)}${a.birthPlace || a.birthCity ? `, birthplace ${[a.birthPlace, a.birthCity].filter(Boolean).join(" ")}` : ""}`);
  lines.push("Keep this subject, goal and relationship fixed for this answer even if earlier turns discussed others.");
  return lines.join("\n");
}

export function consultationContext(profile: Input, day: string, hintExtras: HintExtras = {}) {
  const date = new Date(`${day}T12:00:00Z`);
  const core = computeCoreLayers(profile, date);
  const colors = birthColorSpectrum(profile);
  const earth = helioPhase(profile.birthDate, date);
  const nineStars = nineStarProfile(
    profile.birthDate,
    profile.birthTime,
    profile.birthTimeUnknown,
    profile.gender,
  );
  const sky = natalSky(profile.birthDate, profile.birthTime, profile.birthTimeUnknown);
  const status = approachStatuses({
    core: Boolean(core),
    earth: Boolean(earth),
    nineStars: Boolean(nineStars),
    color: Boolean(colors),
    blood: Boolean(profile.bloodType),
    name: Boolean(profile.nameKanji?.trim()),
    siblings: Boolean(profile.siblingOrder),
    region: Boolean(profile.birthPlace || profile.birthCity),
  });
  return {
    profileContext: {
      birthPlace: profile.birthPlace,
      birthCity: profile.birthCity,
      siblingOrder: profile.siblingOrder,
      siblingComposition: parseSiblingComposition(profile.siblingOrder),
      interpretation: "Use the exact entered location and sibling counts/order for contextual examples and questions, not as proven personality evidence. Never infer missing siblings, local culture, timezone or precise coordinates from a language or address alone.",
    },
    core: coreLayersPrompt(core),
    crossAnalysis: crossAnalysisHints(core, { bloodType: profile.bloodType, siblingOrder: profile.siblingOrder, birthPlace: profile.birthPlace, ...hintExtras }),
    extended: extendedArtsPrompt(computeExtendedArts(profile.birthDate, profile.birthTime, profile.birthTimeUnknown)),
    principles: artPrinciplesPrompt,
    deeperEssence: deeperEssenceContext(profile, core),
    status,
    sky,
    colors,
    earth,
    nineStars,
    today: {
      day,
      rhythm: biorhythm(profile.birthDate, day),
      directions: nineStars ? assessDirections(nineStars,day) : directionEnergy(profile.birthDate,date),
      directionScales: nineStars ? {daily:assessDirections(nineStars,day,"daily"),travel:assessDirections(nineStars,day,"travel"),relocation:assessDirections(nineStars,day,"relocation")} : null,
      boards: nineStarBoards(day),
    },
    colorNote: colors?.parentInfluence
      ? `バースカラーはご両親（${colors.parentInfluence === "both" ? "父・母" : colors.parentInfluence === "father" ? "父" : "母"}）の生年月日・出生地を掛け合わせて精緻化済み。ファミリーの波動の共鳴として時折自然に言及してよいが、遺伝や科学的測定の主張はしない`
      : null,
    boundaries:
      "All seventeen perspective methods (including Indian, Ziwei, Sanmei, lunar mansion, Maya and the twelve branches) are computed from the birth data and supplied as reference values; weave them naturally as symbolic context. Blood, siblings and birthplace are context only, never personality evidence. Unknown birth time uses JST noon reference for the sky; hour pillar/ASC stay unset. Biorhythm sinusoids, day direction scores, phase and colors are illustrative reflection tools, NOT measured energy, medical evidence, guaranteed luck or predictions. Use traditional Gua directions separately from daily direction scores. Never substitute another method for a missing chart.",
  };
}

/** Personal-strategist answer contract: four kept ### separators (share/bookmark split) with warm paragraph prose. */
export function consultationAnswerFormat(language: Language): string {
  return `PERSONAL STRATEGIST FLOW. Output exactly FOUR markdown ### headings, in this order and verbatim in the requested language; the headings are structural separators only. Under each heading write warm, natural flowing paragraphs that sound good when read aloud: no bullet lists, no numbering such as "1." or "**1.**", no bold, no extra headings or symbols.
${consultationHeadings[language].map((heading, i) => `### ${heading}\n${[
  "EMOTIONAL RECEPTION: 1–2 sentences that quietly receive the hesitation or weight the person feels and loosen the tension, then a compact direct answer to the actual question (around 100 Japanese characters in total). Self-contained as the share-card summary; no names, birth dates, times or places.",
  "THE REAL SOURCE OF THE SNAG: using the [収束シグナル] core strength and [表と内面のギャップ] in crossAnalysis, explain why the heart is wavering in this situation right now, through a concrete everyday scene stated as a direct assertion (e.g. 会議で意見を求められた瞬間、あなたは〜). No divination jargon or lists of method names. Respect [焦点メモ], the goal and the relationship.",
  "TWO REALISTIC OPTIONS: exactly two approaches the person can choose without strain — one that moves (動く案) and one that settles/prepares (整える案) — each in its own short paragraph with when + what and its character or tradeoff stated positively. Never instruct medical treatment or make financial, legal or safety decisions.",
  "THE SMALLEST STEP FOR TOMORROW: one effortless action or one ready-to-say phrase in 「」 that fits a single scene of tomorrow's life, closing warmly. If the user asks about another person and no comparison data exists, ask one concise clarifying question instead of guessing."
][i]}`).join("\n")}
Keep the four sections concise but substantial (roughly 500–800 Japanese characters overall, equivalent depth in other languages). Answer the actual question, not a generic personality report.
ABSOLUTE BANS in the visible answer: meta-commentary or excuse phrasing such as 「〜として描かれます」「〜という象徴で」「参考値に」「参考として」「感じ方は経験や場面で変わります」; 「たとえば」「〜のように」, analogies or hypothetical scenes; disclaimer lines about divination or professional advice (the app UI already shows them). Internally never guarantee outcomes, returns, health or lucky timing, and never threaten or decide fate.`;
}
