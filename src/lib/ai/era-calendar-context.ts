import { rokuyo } from "../calendar-traditions";
import { solarCalendar } from "../solar-calendar";

/** Static, deterministic date-level reference for AI prompts. No network, no personal data. Text is internal Japanese reference, never UI copy. */
export type Milestone = { id: string; from: string; to: string; title: string; points: string[]; keywords: string[] };

const LI_CHUN_2027 = "2027-02-04";
const ERA_FROM = "2026-12-01", ERA_TO = "2027-12-31";

/** 2026→2027 era baseline supplied by the owner. */
export const ERA_BASELINE = {
  cycle: "約165年ぶりの3大天体（冥王星・海王星・天王星）総移行を経て迎える新サイクル。魚座（土星・海王星抜けに伴う反転と新サイクル）をはじめ12星座それぞれが転機を迎える時期",
  switchBefore: "東洋暦（干支・九星）は2027-02-04（立春）に「2026年 丙午（ひのえうま）・一白水星」から「2027年 丁未（ひのとひつじ）・九紫火星」へ正式に切り替わる（それまでは丙午の年）",
  switchAfter: "東洋暦（干支・九星）は2027-02-04（立春）に「丙午・一白水星」から「2027年 丁未（ひのとひつじ）・九紫火星」へ切り替わった",
  meaning: "丁未×九紫火星の象意: 火生土、古典『説文解字』の字解・相場格言「未辛抱（ひつじしんぼう）」＝焦らず丁寧に育てて形にする年",
} as const;

/** Nine priority milestones (2026-12-22 → 2027-02-04), owner-supplied reference data. */
export const MILESTONES: readonly Milestone[] = [
  { id: "winter-solstice", from: "2026-12-22", to: "2026-12-22", title: "冬至・一陽来復",
    points: ["約165年ぶり3大天体（冥王星・海王星・天王星）総移行後初の冬至", "5つの暦の一致", "丙午の締めくくり", "大明日"],
    keywords: ["冬至", "一陽来復", "一阳来复", "一陽來復", "winter solstice", "동지", "solsticio", "solstice"] },
  { id: "supermoon", from: "2026-12-24", to: "2026-12-24", title: "クリスマスイブ×今年最大のスーパームーン",
    points: ["蟹座満月（10:28）", "地球最接近（17:31・約35万7,000km）", "大明日・神吉日", "2026年の心の荷物を降ろす節目"],
    keywords: ["スーパームーン", "満月", "クリスマスイブ", "supermoon", "super moon", "full moon", "christmas eve", "超级月亮", "超級月亮", "满月", "滿月", "슈퍼문", "보름달", "superluna", "luna llena", "super lune", "pleine lune"] },
  { id: "bloom-series", from: "2026-12-25", to: "2026-12-26", title: "2027年 開花月・追い風期シリーズ",
    points: ["2027年の開花月・追い風月、整え月", "魚座（土星・海王星抜けに伴う反転と新サイクル）をはじめとする12星座別の転機"],
    keywords: ["開花月", "追い風月", "整え月", "12星座別"] },
  { id: "ichiryu-double", from: "2026-12-27", to: "2026-12-28", title: "今年最後の一粒万倍日2連発×惑星接近",
    points: ["12/27 大安×一粒万倍日", "木星と月の接近（12/27夜）", "火星と月の接近（12/28）", "今年最後の種まき"],
    keywords: ["最後の一粒万倍", "今年最後の種まき", "木星と月", "火星と月"] },
  { id: "new-years-eve", from: "2026-12-31", to: "2026-12-31", title: "大晦日",
    points: ["大明日×天恩日×神吉日", "下弦の月", "「丙午」の激しい火を鎮めて浄化する夜"],
    keywords: ["大晦日", "new year's eve", "new years eve", "除夕", "섣달그믐", "nochevieja", "réveillon", "saint-sylvestre"] },
  { id: "new-year-2027", from: "2027-01-01", to: "2027-01-03", title: "三が日×2027年運勢×地球の近日点",
    points: ["2027年「丁未×九紫火星」", "火生土", "古典『説文解字』・相場格言「未辛抱」（焦らず丁寧に育てて形にする年）", "1/3 地球の近日点通過（太陽最接近）＆月と金星の接近"],
    keywords: ["2027", "来年の運勢", "三が日", "元日", "お正月", "丁未", "九紫火星", "未辛抱", "近日点", "next year", "明年", "내년", "año que viene", "próximo año", "année prochaine"] },
  { id: "work-start", from: "2027-01-04", to: "2027-01-04", title: "仕事始め×流星群＆明けの明星",
    points: ["しぶんぎ座流星群（極大・好条件）", "金星の西方最大離角（明けの明星が最大に輝く朝）"],
    keywords: ["流星群", "しぶんぎ", "明けの明星", "仕事始め", "quadrantid", "meteor", "流星雨", "유성우", "cuadrántidas", "quadrantides", "étoile du matin", "morning star"] },
  { id: "new-moon-relay", from: "2027-01-08", to: "2027-01-09", title: "2027年最初の新月→今年最初の一粒万倍日リレー",
    points: ["1/8 山羊座新月（意図を蒔く日）", "1/9 今年最初の一粒万倍日（万倍に育てる日）"],
    keywords: ["新月", "一粒万倍", "一粒萬倍", "一粒万倍日", "new moon", "신월", "초승달", "luna nueva", "nouvelle lune"] },
  { id: "li-chun", from: LI_CHUN_2027, to: LI_CHUN_2027, title: "立春",
    points: ["東洋暦（干支・九星）における「丙午・一白水星 → 丁未・九紫火星」の正式な切り替わり"],
    keywords: ["立春", "節分", "li chun", "lichun", "start of spring", "입춘", "inicio de la primavera", "début du printemps"] },
];

const JIE = ["", "小寒", "立春", "啓蟄", "清明", "立夏", "芒種", "小暑", "立秋", "白露", "寒露", "立冬", "大雪"] as const;
const dayNumber = (day: string) => Math.round(Date.parse(`${day}T00:00:00Z`) / 86400000);
const validDay = (day: string) => /^\d{4}-\d{2}-\d{2}$/.test(day) && !Number.isNaN(Date.parse(`${day}T00:00:00Z`));

/** Mean lunar age at JST noon (same mean-synodic formula the app already uses) with its plain phase band. */
export function moonPhaseOf(day: string) {
  const age = ((((Date.parse(`${day}T03:00:00Z`) - Date.UTC(2000, 0, 6, 18, 14)) / 86400000) % 29.530588) + 29.530588) % 29.530588;
  const phase = age < 1.8 || age > 27.7 ? "新月の頃" : age < 6.4 ? "三日月から上弦へ満ちていく頃" : age < 8.4 ? "上弦の頃" : age < 13.8 ? "満月へ満ちていく頃" : age < 15.8 ? "満月の頃" : age < 21.1 ? "満月から欠けていく頃" : age < 23.1 ? "下弦の頃" : "新月へ向かって欠けていく頃";
  return { age: Math.round(age * 10) / 10, phase };
}

/** One line: rokuyo, the current solar-term month and the moon phase, all from existing calculations. */
export function calendarBasics(day: string): string {
  if (!validDay(day)) return "";
  const six = rokuyo(new Date(`${day}T03:00:00Z`))?.name;
  const solarMonth = solarCalendar(day)?.solarMonth;
  // solarMonth 1 is the month opened by Li Chun, so it maps to the February boundary.
  const term = solarMonth ? JIE[(solarMonth % 12) + 1] : "";
  return [`${day}の暦`, six ? `六曜 ${six}` : "", term ? `節気 ${term}から始まる節の期間` : "", `月相 ${moonPhaseOf(day).phase}`].filter(Boolean).join(" / ");
}

const milestoneLine = (m: Milestone, prefix: string) => `${prefix}${m.from === m.to ? m.from : `${m.from}〜${m.to}`} ${m.title}: ${m.points.join("、")}`;

/** The milestone covering the day, else the nearest one within two days (with its relative distance). */
export function milestoneFor(day: string): { milestone: Milestone; offset: number } | null {
  if (!validDay(day)) return null;
  const n = dayNumber(day);
  let best: { milestone: Milestone; offset: number } | null = null;
  for (const milestone of MILESTONES) {
    const from = dayNumber(milestone.from), to = dayNumber(milestone.to);
    const offset = n < from ? from - n : n > to ? to - n : 0;
    if (Math.abs(offset) > 2) continue;
    // Prefer an exact hit, then the closest, then an upcoming one over a past one.
    if (!best || Math.abs(offset) < Math.abs(best.offset) || (Math.abs(offset) === Math.abs(best.offset) && offset > best.offset)) best = { milestone, offset };
  }
  return best;
}

/** A milestone the question names directly, so a topic can be answered on any day. */
export function milestoneForQuestion(question: string): Milestone | null {
  const text = question.toLowerCase();
  if (!text.trim()) return null;
  let best: { milestone: Milestone; length: number } | null = null;
  for (const milestone of MILESTONES) for (const k of milestone.keywords) if (text.includes(k.toLowerCase()) && (!best || k.length > best.length)) best = { milestone, length: k.length };
  return best?.milestone ?? null;
}

/** At most five short lines: today's calendar, the matching or nearby milestone, an asked-about milestone, and the era baseline. */
export function eraContextFor(day: string, latestQuestion = ""): string[] {
  if (!validDay(day)) return [];
  const lines = [calendarBasics(day)];
  const hit = milestoneFor(day);
  if (hit) lines.push(milestoneLine(hit.milestone, hit.offset === 0 ? "本日の節目 " : hit.offset > 0 ? `${hit.offset}日後の節目 ` : `${-hit.offset}日前の節目 `));
  const asked = milestoneForQuestion(latestQuestion);
  if (asked && asked.id !== hit?.milestone.id) lines.push(milestoneLine(asked, "質問で触れられた節目 "));
  if (day >= ERA_FROM && day <= ERA_TO) {
    lines.push(`時代基調: ${ERA_BASELINE.cycle}`);
    lines.push(`${day < LI_CHUN_2027 ? ERA_BASELINE.switchBefore : ERA_BASELINE.switchAfter}。${ERA_BASELINE.meaning}`);
  }
  return lines.filter(Boolean).slice(0, 5);
}

/** Prompt block shared by consultation and Today. */
export function eraCalendarBlock(day: string, latestQuestion = ""): string {
  const lines = eraContextFor(day, latestQuestion);
  return lines.length ? `[今日の暦・時代背景] Date-level reference shared by everyone on ${day} (never personal evidence). Weave at most one or two points in plain everyday words, name at most one calendar term, never list terms, and never promise luck, results or timing from it.\n${lines.map(l => `- ${l}`).join("\n")}` : "";
}
