import { computeCoreLayers, type CoreInput } from "./core-layers";
import { nineStarProfile } from "../calendar-traditions";
import { nineStarBoards } from "../kyusei-kigaku";
import { reduceNumerology } from "../birth-colors";

/** Tailwind (bloom) and settling months of one year for ONE person, ranked from existing calculations only. Symbolic tendency, never a promised outcome. */
export type BloomMonth = { month: number; score: number; reasons: string[] };
export type BloomSummary = { year: number; tailwind: BloomMonth[]; settle: BloomMonth[] };
type Person = Pick<CoreInput, "birthDate" | "birthTime" | "birthTimeUnknown"> & { gender?: string | undefined };

const STEMS = "甲乙丙丁戊己庚辛壬癸";
const pad = (n: number) => String(n).padStart(2, "0");
const digitSum = (s: string) => [...s.replace(/\D/g, "")].reduce((a, c) => a + Number(c), 0);
const single = (n: number) => ((n - 1) % 9) + 1;
const EMPTY: CoreInput = { nameKanji: "", nameRomaji: "", birthDate: "", birthTime: "", birthTimeUnknown: true, bloodType: "" };

/** Person-independent month data (month pillar stem element, monthly board), computed once per year. */
const yearMonths = new Map<number, { stemElement: number | null; center: number | null; breakDirection: string | null; cells: { dir: string; star: number }[] }[]>();
function monthsOf(year: number) {
  const saved = yearMonths.get(year); if (saved) return saved;
  const result = Array.from({ length: 12 }, (_, i) => {
    const mid = `${year}-${pad(i + 1)}-15`;
    const stem = STEMS.indexOf(computeCoreLayers({ ...EMPTY, birthDate: mid })?.shichu.pillars.find(p => p.label === "月柱")?.kanshi.charAt(0) ?? "");
    const board = nineStarBoards(mid)?.month;
    return { stemElement: stem < 0 ? null : Math.floor(stem / 2), center: board?.cells.find(c => c.dir === "C")?.star ?? null, breakDirection: board?.breakDirection ?? null, cells: board?.cells ?? [] };
  });
  if (yearMonths.size >= 4) { const key = yearMonths.keys().next().value; if (key !== undefined) yearMonths.delete(key); }
  yearMonths.set(year, result); return result;
}

/** Numerology tailwind 1/3/5/8, settle 4/7/9; five-element relation of the month stem to the day master (same/output/wealth = tailwind, authority/resource = settle); honmei in the centre or on the month break = settle, elsewhere = tailwind. */
export function bloomMonthSummary(person: Person, year: number): BloomSummary | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(person.birthDate);
  if (!m) return null;
  const core = computeCoreLayers({ ...EMPTY, birthDate: person.birthDate, birthTime: person.birthTime, birthTimeUnknown: person.birthTimeUnknown });
  const dayStem = STEMS.indexOf(core?.shichu.dayMaster.charAt(0) ?? "");
  const honmei = nineStarProfile(person.birthDate, person.birthTime, person.birthTimeUnknown, person.gender ?? "undisclosed")?.honmei ?? null;
  const personalYear = reduceNumerology(digitSum(`${Number(m[2])}${Number(m[3])}${year}`));
  const months = monthsOf(year).map((data, i) => {
    const up: string[] = [], down: string[] = [];
    const pm = single(reduceNumerology(personalYear + i + 1));
    if ([1, 3, 5, 8].includes(pm)) up.push(`数秘${pm}`); else if ([4, 7, 9].includes(pm)) down.push(`数秘${pm}`);
    if (dayStem >= 0 && data.stemElement !== null) {
      const rel = (((data.stemElement - Math.floor(dayStem / 2)) % 5) + 5) % 5;
      // 0 same, 1 the person's output, 2 what the person controls; 3 what controls the person, 4 what supports the person.
      if (rel <= 2) up.push(["五行:同気", "五行:表現", "五行:獲得"][rel]!); else down.push(rel === 3 ? "五行:役割" : "五行:支え");
    }
    if (honmei !== null && data.cells.length) {
      const seat = data.cells.find(c => c.star === honmei)?.dir;
      if (seat === "C") down.push("九星:中宮"); else if (seat && seat === data.breakDirection) down.push("九星:月破"); else if (seat) up.push("九星:動ける座");
    }
    return { month: i + 1, score: up.length - down.length, up, down };
  });
  const top = [...months].sort((a, b) => b.score - a.score || a.month - b.month).slice(0, 3);
  const low = months.filter(x => !top.includes(x)).sort((a, b) => a.score - b.score || a.month - b.month).slice(0, 2);
  return {
    year,
    tailwind: top.map(x => ({ month: x.month, score: x.score, reasons: x.up.length ? x.up : ["整えの重なりなし"] })),
    settle: low.map(x => ({ month: x.month, score: x.score, reasons: x.down.length ? x.down : ["追い風の重なり少"] })),
  };
}

const part = (list: BloomMonth[]) => list.map(x => `${x.month}月（${x.reasons.join("・") || "重なりなし"}）`).join("、");
export const bloomLine = (s: BloomSummary) => `追い風月 ${part(s.tailwind)} / 整え月 ${part(s.settle)}`;

const NOTE = "Reason keys: 数秘N = numerology personal month N (1/3/5/8 start, expression, change, results; 4/7/9 foundations, reflection, completion); 五行 = the month's element toward the person's day master (同気 own strength, 表現 output, 獲得 results in hand, 役割 duties arrive, 支え learning and support arrive); 九星 = the person's star on the monthly board (動ける座 free to move, 中宮 steady the footing, 月破 keep changes small). Months are calendar months; numerology switches on Jan 1, the month pillar and Nine Star month at each solar-term start (the eastern year at Li Chun, Feb 4). Symbolic tendency only: answer bloom-month / when-to-move questions from these months and their reasons, never guess other months, never promise results, income, health or dates.";
const MAX_INDIVIDUAL = 12;

/** Consultation block. Every line is computed from that person's own birth data; the owner's values are never used for a member. */
export function bloomBlock(input: { year: number; subject?: { label: string; person: Person } | undefined; group?: { name: string; birthDate: string; birthTime?: string | undefined; birthTimeUnknown?: boolean | undefined; gender?: string | undefined }[] | undefined; latestQuestion?: string | undefined }): string {
  const head = `[${input.year}年 開花月サマリー] ${NOTE}`;
  const personOf = (g: NonNullable<typeof input.group>[number]): Person => ({ birthDate: g.birthDate, birthTime: g.birthTime ?? "", birthTimeUnknown: g.birthTimeUnknown ?? true, gender: g.gender });
  if (input.group?.length) {
    const all = input.group.map(g => ({ name: g.name, summary: bloomMonthSummary(personOf(g), input.year) })).filter((x): x is { name: string; summary: BloomSummary } => x.summary !== null);
    if (!all.length) return "";
    if (all.length <= MAX_INDIVIDUAL) return `${head}\n${all.map(x => `- ${x.name}: ${bloomLine(x.summary)}`).join("\n")}`;
    const tally = (key: "tailwind" | "settle", take: number) => Array.from({ length: 12 }, (_, i) => ({ month: i + 1, count: all.filter(x => x.summary[key].some(b => b.month === i + 1)).length })).sort((a, b) => b.count - a.count || a.month - b.month).slice(0, take).map(x => `${x.month}月（${x.count}人）`).join("、");
    const question = input.latestQuestion ?? "";
    const named = all.filter(x => x.name.length >= 2 && question.includes(x.name)).slice(0, MAX_INDIVIDUAL);
    return `${head}\n- グループ集計（各メンバー本人の算出結果を${all.length}人分集計）: 追い風月が重なる月 ${tally("tailwind", 3)} / 整え月が重なる月 ${tally("settle", 2)}${named.map(x => `\n- ${x.name}: ${bloomLine(x.summary)}`).join("")}`;
  }
  if (!input.subject) return "";
  const summary = bloomMonthSummary(input.subject.person, input.year);
  return summary ? `${head}\n- ${input.subject.label}: ${bloomLine(summary)}` : "";
}
