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

const STEMS = "甲乙丙丁戊己庚辛壬癸", BRANCHES = "子丑寅卯辰巳午未申酉戌亥", ELEMENTS = "木火土金水";
const ELEMENT_RELATION = ["同じ気が重なる年（自分らしさ・自立が前に出る）", "自分の気を外へ出す年（表現・発信・育成）", "自分が働きかけて手にする年（成果・お金・現実の調整）", "役割や責任が向こうから来る年（評価・規律・試される場面）", "支えと学びが入ってくる年（吸収・準備・後ろ盾）"] as const;

/** Year-level reference for "this year / next year" questions. Formats existing calculations only (numerology personal year, Li Chun year pillar, annual Nine Star board). */
export function consultationYearOutlook(profile: CoreInput, day: string, honmei: number | null) {
  const calendarYear = Number(day.slice(0, 4));
  const dayStem = STEMS.indexOf(computeCoreLayers(profile, new Date(`${day}T12:00:00Z`))?.shichu.dayMaster.charAt(0) ?? "");
  const year = (y: number) => {
    const core = computeCoreLayers(profile, new Date(Date.UTC(y, 6, 1)));
    const idx = (((y - 4) % 60) + 60) % 60, stem = idx % 10;
    const board = nineStarBoards(`${y}-07-01`)?.year;
    const seat = honmei === null ? undefined : board?.cells.find(c => c.star === honmei)?.dir;
    return {
      year: y,
      numerologyPersonalYear: core?.numerology.personalYear ?? null,
      nineYearCycle: core?.numerology.cyclePhase ?? null,
      yearPillar: `${STEMS[stem]}${BRANCHES[idx % 12]}（${ELEMENTS[Math.floor(stem / 2)]}）`,
      pillarToDayMaster: dayStem < 0 ? null : ELEMENT_RELATION[(((Math.floor(stem / 2) - Math.floor(dayStem / 2)) % 5) + 5) % 5] ?? null,
      nineStarCenter: board?.cells.find(c => c.dir === "C")?.star ?? null,
      honmeiSeat: seat ?? null,
      honmeiSeatNote: seat === undefined ? null : seat === "C" ? "中宮（八方ふさがりと呼ばれる、足元を固める年回り）" : seat === board?.breakDirection ? "歳破の方位に重なる（大きな移動・変更は慎重に進める年回り）" : `${seat}に回座`,
    };
  };
  return {
    thisYear: year(calendarYear),
    nextYear: year(calendarYear + 1),
    note: "数秘は1月1日、年柱と九星は立春（2月4日頃）で切り替わる。「来年」はnextYear、「今年」はthisYearを使う。象徴的な年回りであり、結果・収入・健康・時期を保証しない。",
  };
}

/** Centre star and break direction per scale; the full nine-cell grids are not needed for conversation. */
const compactBoards = (b: ReturnType<typeof nineStarBoards>) => b && Object.fromEntries((["year", "month", "day"] as const).map(k => [k, { center: b[k].cells.find(c => c.dir === "C")?.star ?? null, breakDirection: b[k].breakDirection }]));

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
    yearOutlook: consultationYearOutlook(profile, day, nineStars?.honmei ?? null),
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
      boards: compactBoards(nineStarBoards(day)),
    },
    colorNote: colors?.parentInfluence
      ? `バースカラーはご両親（${colors.parentInfluence === "both" ? "父・母" : colors.parentInfluence === "father" ? "父" : "母"}）の生年月日・出生地を掛け合わせて精緻化済み。ファミリーの波動の共鳴として時折自然に言及してよいが、遺伝や科学的測定の主張はしない`
      : null,
    boundaries:
      "All seventeen perspective methods (including Indian, Ziwei, Sanmei, lunar mansion, Maya and the twelve branches) are computed from the birth data and supplied as reference values; weave them naturally as symbolic context. Blood, siblings and birthplace are context only, never personality evidence. Unknown birth time uses JST noon reference for the sky; hour pillar/ASC stay unset. Biorhythm sinusoids, day direction scores, phase and colors are illustrative reflection tools, NOT measured energy, medical evidence, guaranteed luck or predictions. Use traditional Gua directions separately from daily direction scores. Never substitute another method for a missing chart.",
  };
}

/** Question-first adaptive answer contract: direct answers by default; the four ### separators appear only for hesitation/action consultations. */
export function consultationAnswerFormat(language: Language): string {
  const headings = consultationHeadings[language];
  return `ADAPTIVE ANSWER CONTRACT (overrides every other structure habit, including the shape of earlier answers in this conversation).
1. QUESTION FIRST: the very first sentence answers the latest question head-on. Never open with a personality portrait, a recap of the person's traits or a greeting.
2. THE USER'S INSTRUCTIONS WIN: when the user has asked at any point in this conversation for brevity or no extras (「簡潔に」「短く」「一言で」「余分な情報は要りません」 or equivalents in any language), obey it for the rest of the conversation: 2–4 sentences, no headings, no options, no phrase in 「」, no next step, nothing they did not ask for.
3. CHOOSE THE SHAPE BY THE KIND OF QUESTION:
- FORTUNE, OUTLOOK, TIMING, COMPATIBILITY OR FACT QUESTIONS (e.g. 来年の運勢, 今年の仕事運, いつ動くとよいか, 相性): no headings. Plain warm paragraphs centered on exactly the theme asked. For a year question, first state what kind of year it is as a whole using yearOutlook for that exact year, then cover only the areas asked; when the user asked only for the fortune in general, give the year's overall position followed by work or study, relationships and money in one or two sentences each. No two-option block, no lucky phrase, no step for tomorrow. Roughly 200–450 Japanese characters (equivalent depth in other languages).
- HESITATION, DECISION OR "WHAT SHOULD I DO" CONSULTATIONS ONLY: receive the feeling in one sentence with the direct answer; then, without adding length, make every sentence carry one of these three: (a) ROOT CAUSE — the one unconscious habit behind this snag, taken from a single [表と内面のギャップ] item (the outer face versus the inner wish) and stated as one direct assertion inside a concrete everyday scene; (b) MOVE OR SETTLE — whether now is a time to move or to settle, grounded in the one or two best-fitting items among today's calendar and milestone, yearOutlook and the bloom-month summary; (c) TWO OPTIONS AND A FIRST STEP — two realistic options (one that moves, one that settles) with when + what, set in the adult life area the question is about (work, family, relationships, money or a later-life turning point), closing with the smallest step or one ready-to-say phrase in 「」. No general comfort and no abstract encouragement. For this kind only you may separate the parts with these four markdown ### headings, verbatim and in this order: ${headings.map(h => `### ${h}`).join(" / ")}. At most about 700 Japanese characters.
- FOLLOW-UPS AND CLARIFICATIONS: answer only the new point in one to three short paragraphs.
4. PERSONALITY DATA IS EVIDENCE, NOT CONTENT: use at most ONE point from crossAnalysis ([収束シグナル] or [表と内面のギャップ]), in a single clause, and only when it supports the answer to the question. Never retell the person's character, and never repeat a trait already explained in this conversation.
5. YEAR QUESTIONS: ground the answer in yearOutlook (numerology personal year, the year pillar's relation to the person, the annual Nine Star seat) translated into everyday terms for the asked year. When today is before the Li Chun switch, say plainly which period the answer covers. Describe the tendency of the year; never guarantee events, income, health or dates. For money questions describe the year's tendency and everyday handling of money only; never tell the person to make, avoid or time an investment, loan or purchase.
6. BLOOM MONTHS AND WHEN TO MOVE: when asked which months of the coming year to move, bloom or prepare (「開花月はいつ」「来年はいつ動くべき」), answer in the first sentence with the tailwind months from the bloom-month summary of the person asked about, give the reason in everyday words, then the settling months and what to prepare in them. Use only the months supplied for that person (for a group, each member's own line); never estimate months yourself and never borrow another person's months.
7. CALENDAR AND ERA: the date-level calendar block may support the timing in one clause. Name at most one calendar term, never list terms, and never promise luck from a date.
Write flowing paragraphs that sound natural when read aloud: no bullet lists, no numbering such as "1." or ①, no bold, no symbols, and no headings other than the four permitted above. If the user asks about another person and no comparison data exists, ask one concise clarifying question instead of guessing. Never instruct medical treatment or make financial, legal or safety decisions.
ABSOLUTE BANS in the visible answer: meta-commentary or excuse phrasing such as 「〜として描かれます」「〜という象徴で」「参考値に」「参考として」「感じ方は経験や場面で変わります」; 「たとえば」「〜のように」, analogies or hypothetical scenes; disclaimer lines about divination or professional advice (the app UI already shows them). Internally never guarantee outcomes, returns, health or lucky timing, and never threaten or decide fate.`;
}
