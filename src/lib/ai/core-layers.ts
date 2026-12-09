// Five core divination layers + deterministic cross analysis. Pure: same input -> same output.
// Geocentric positions do not depend on birthplace; the local ascendant does.
import * as A from "astronomy-engine";
import { reduceNumerology } from "@/lib/birth-colors";
import { resolveBirthplace } from "@/lib/birthplace";
import { branchInfo, signInfo } from "@/lib/zodiac-signs";
import { getFiveElements, animalCharacter } from "./five-elements";
import { solarCalendar } from "../solar-calendar";
import { pillarDetail } from "../pillar-details";
import { animalAxes } from "../animal-reference";

export type CoreInput = { nameKanji: string; nameRomaji: string; birthDate: string; birthTime: string; birthTimeUnknown: boolean; bloodType: string; birthPlace?: string; birthCity?: string };

const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const EL = ["木", "火", "土", "金", "水"] as const;
const BRANCH_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
const SIGNS = ["牡羊座", "牡牛座", "双子座", "蟹座", "獅子座", "乙女座", "天秤座", "蠍座", "射手座", "山羊座", "水瓶座", "魚座"];
const SIGN_EL = ["火", "地", "風", "水"];
const STAGES = ["長生", "沐浴", "冠帯", "建禄", "帝旺", "衰", "病", "死", "墓", "絶", "胎", "養"];
const CHOSEI = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];
const TSUHEN = [["比肩", "劫財"], ["食神", "傷官"], ["偏財", "正財"], ["偏官", "正官"], ["偏印", "印綬"]];
const PLANETS: [string, A.Body][] = [["水星", A.Body.Mercury], ["金星", A.Body.Venus], ["火星", A.Body.Mars], ["木星", A.Body.Jupiter], ["土星", A.Body.Saturn], ["天王星", A.Body.Uranus], ["海王星", A.Body.Neptune], ["冥王星", A.Body.Pluto]];

const mod = (n: number, m: number) => ((n % m) + m) % m;
const sign = (lon: number) => SIGNS[Math.floor(mod(lon, 360) / 30)]!;
const tsuhen = (day: number, other: number) => TSUHEN[mod(Math.floor(other / 2) - Math.floor(day / 2), 5)]![day % 2 === other % 2 ? 0 : 1]!;
const stage = (day: number, branch: number) => STAGES[mod(day % 2 === 0 ? branch - CHOSEI[day]! : CHOSEI[day]! - branch, 12)]!;
const letter = (c: string) => ((c.charCodeAt(0) - 65) % 9) + 1;

export function computeCoreLayers(p: CoreInput, now = new Date()) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(p.birthDate);
  const calendar = solarCalendar(p.birthDate,p.birthTime,p.birthTimeUnknown);
  if (!m || !calendar) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const hasTime = calendar.hasTime;
  const [hh, mm] = hasTime ? p.birthTime.split(":").map(Number) as [number, number] : [12, 0];
  const when = new Date(Date.UTC(y, mo - 1, d, hh - 9, mm)); // JST
  const time = A.MakeTime(when);
  const birthplace = resolveBirthplace(p.birthPlace ?? "", p.birthCity ?? "");

  // Western astrology
  const sunLon = A.SunPosition(time).elon;
  const moonLon = A.EclipticGeoMoon(time).lon;
  const planets = PLANETS.map(([n, b]) => ({ name: n, sign: sign(A.Ecliptic(A.GeoVector(b, time, true)).elon) }));
  let ascendant: string | null = null;
  if (hasTime && birthplace) {
    const ramc = (mod(A.SiderealTime(time) + birthplace.lon / 15, 24) * 15 * Math.PI) / 180;
    const e = (23.4367 * Math.PI) / 180, f = (birthplace.lat * Math.PI) / 180;
    const asc = (Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(e) + Math.tan(f) * Math.sin(e))) * 180) / Math.PI;
    ascendant = sign(asc);
  }
  const moonSignNoon = sign(A.EclipticGeoMoon(A.MakeTime(new Date(Date.UTC(y, mo - 1, d, 3)))).lon);
  const western = { sun: sign(sunLon), moon: sign(moonLon), moonUncertain: !hasTime && sign(moonLon) !== sign(A.EclipticGeoMoon(A.MakeTime(new Date(Date.UTC(y, mo - 1, d, 14, 59)))).lon), planets, ascendant, sunElement: SIGN_EL[Math.floor(sunLon / 30) % 4]!, moonElement: SIGN_EL[Math.floor(mod(moonLon, 360) / 30) % 4]! };
  void moonSignNoon;

  // Four pillars (year by 立春 = 315°, month by 節入り every 30°)
  const pillarYear = calendar.solarYear;
  const yearIdx = mod(pillarYear - 4, 60);
  const monthOrd = calendar.solarMonth - 1; // 0 = 寅月
  const monthBranch = mod(monthOrd + 2, 12);
  const monthStem = mod((yearIdx % 5) * 2 + 2 + monthOrd, 10);
  const dayIdx = mod(Math.floor((Date.UTC(y, mo - 1, d) - Date.UTC(1900, 0, 1)) / 86400000) + 10, 60);
  const dayStem = dayIdx % 10, dayBranch = dayIdx % 12;
  const hourBranch = hasTime ? mod(Math.floor((hh + 1) / 2), 12) : null;
  const hourStem = hourBranch === null ? null : mod((dayStem % 5) * 2 + hourBranch, 10);
  const pillars = [
    { label: "年柱", stem: yearIdx % 10, branch: yearIdx % 12 },
    { label: "月柱", stem: monthStem, branch: monthBranch },
    { label: "日柱", stem: dayStem, branch: dayBranch },
    ...(hourBranch !== null && hourStem !== null ? [{ label: "時柱", stem: hourStem, branch: hourBranch }] : []),
  ];
  const balance = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 } as Record<(typeof EL)[number], number>;
  for (const pl of pillars) { balance[EL[Math.floor(pl.stem / 2)]!]++; balance[EL[BRANCH_EL[pl.branch]!]!]++; }
  const detail = pillarDetail(pillars,dayIdx);
  const shichu = {
    interactions: detail.interactions, voidBranches: detail.voidBranches, strength: detail.strength, convention: detail.convention, termUncertain: calendar.termUncertain,
    pillars: pillars.map((pl,i) => ({ label: pl.label, hiddenStems: detail.details[i]?.hiddenStems ?? [], kanshi: STEMS[pl.stem]! + BRANCHES[pl.branch]!, tsuhen: pl.label === "日柱" ? "日干（本人）" : tsuhen(dayStem, pl.stem), stage: stage(dayStem, pl.branch) })),
    dayMaster: `${STEMS[dayStem]}（${EL[Math.floor(dayStem / 2)]}の${dayStem % 2 ? "陰" : "陽"}）`,
    dayElement: EL[Math.floor(dayStem / 2)]!,
    balance, missing: EL.filter(k => balance[k] === 0), dominant: EL.reduce((a, k) => (balance[k] > balance[a] ? k : a), "木" as (typeof EL)[number]),
    yearBoundary: Math.abs(sunLon - 315) < 1, monthBoundary: mod(sunLon - 315, 30) < 0.5 || mod(sunLon - 315, 30) > 29.5,
  };

  // Numerology (Pythagorean)
  const digitSum = (s: string) => [...s.replace(/\D/g, "")].reduce((a, c) => a + Number(c), 0);
  const lifePath = reduceNumerology(reduceNumerology(digitSum(m[1]!)) + reduceNumerology(mo) + reduceNumerology(d));
  const romaji = p.nameRomaji.toUpperCase().replace(/[^A-Z]/g, "");
  const sumOf = (s: string) => (s ? reduceNumerology([...s].reduce((a, c) => a + letter(c), 0)) : null);
  const personalYear = reduceNumerology(digitSum(`${mo}${d}${now.getUTCFullYear()}`));
  const firstEnd = 36 - (lifePath > 9 ? reduceNumerology(digitSum(String(lifePath))) : lifePath);
  const age = now.getUTCFullYear() - y;
  const turning = [firstEnd, firstEnd + 9, firstEnd + 18].find(a => a >= age) ?? null;
  const numerology = { lifePath, destiny: sumOf(romaji), soul: sumOf(romaji.replace(/[^AEIOUY]/g, "")), personality: sumOf(romaji.replace(/[AEIOUY]/g, "")), personalYear, cyclePhase: `9年周期の${((personalYear - 1) % 9) + 1}年目`, turningAge: turning, turningYear: turning === null ? null : y + turning };

  // Name grid + animal (existing tables)
  const five = getFiveElements(p);
  const animalName = five.animalFamily;
  // Birth-pillar projections requested for this app, not licensed four-animal psychology.
  const referenceAnimals = {
    surface: animalCharacter(mod(monthStem + 10 * mod((monthBranch-monthStem)/2,6),60)+1),
    hope: animalCharacter(yearIdx+1),
    hidden: hourStem !== null && hourBranch !== null ? animalCharacter(mod(hourStem+10*mod((hourBranch-hourStem)/2,6),60)+1) : null,
  };
  const axes = animalName ? animalAxes(animalName) : null;
  const animal = { core: five.animal, axes, characterNumber: five.animalNumber, group: axes ? `${axes.group}${axes.moonSubgroup ? `（${axes.moonSubgroup}分類・出生月相ではない）` : ''}・${axes.behaviorAxis}・${axes.timeAxis}` : null, referenceAnimals,
    layerModel: "本質=日柱、表面=月柱、希望=年柱、隠れ=時柱の60分類投影（アプリ独自モデル）。出生時刻不明なら隠れは未算出。公式個性心理學の4層分類ではない" };
  const personEl = five.name ? EL[Math.floor(mod(five.name.person - 1, 10) / 2)]! : null;

  // Cross analysis (rules defined by this app)
  const yangEastern = (e: string) => (e === "木" || e === "火" ? "外向" : e === "土" ? "中庸" : "内向");
  const yangWestern = (e: string) => (e === "火" || e === "風" ? "外向" : "内向");
  const cross = [
    { pair: "四柱推命の日干 × 太陽星座", a: shichu.dayMaster, b: `${western.sun}（${western.sunElement}）`, verdict: yangEastern(shichu.dayElement) === yangWestern(western.sunElement) ? "同じ向きで重なる" : "向きが対照的（ギャップ）" },
    ...(five.name && numerology.soul ? [{ pair: "姓名の人格 × ソウル数", a: `人格${five.name.person}画（${personEl}・${five.name.person % 2 ? "陽" : "陰"}）`, b: `ソウル数${numerology.soul}（${numerology.soul % 2 ? "陽" : "陰"}）`, verdict: five.name.person % 2 === numerology.soul % 2 ? "外の顔と魂の欲求が一致" : "外の顔と魂の欲求がずれる（ギャップ）" }] : []),
    ...(animal.group ? [{ pair: "動物占い × 月星座", a: `${animalName}（${animal.group}）`, b: `月${western.moon}（${western.moonElement}）`, verdict: (animal.group.startsWith("EARTH") ? "外向" : animal.group.startsWith("SUN") ? "外向" : "内向") === yangWestern(western.moonElement) ? "素の自分と感情が同調" : "素の自分と感情が対照的（ギャップ）" }] : []),
  ];
  const surface = [five.name ? `人格${five.name.person}画` : null, `太陽${western.sun}`, `月柱通変星${shichu.pillars[1]!.tsuhen}`].filter(Boolean) as string[];
  const inner = [numerology.soul ? `ソウル数${numerology.soul}` : null, `月${western.moon}`, `日柱十二運${shichu.pillars[2]!.stage}`].filter(Boolean) as string[];

  // Eastern zodiac (十二支): the year branch from the same 立春-based year as Four Pillars.
  const branchIdx = yearIdx % 12;
  const eastern = { yearBranch: BRANCHES[branchIdx]!, branchIndex: branchIdx, element: EL[BRANCH_EL[branchIdx]!]!, yinYang: yearIdx % 2 === 0 ? "陽" : "陰" };

  return { western, shichu, eastern, numerology, name: five.name, animal, cross, surface, inner, hasTime, birthplace };
}

export type CoreLayers = NonNullable<ReturnType<typeof computeCoreLayers>>;

export function coreLayersPrompt(c: CoreLayers | null): string {
  if (!c) return "[5大コア] 生年月日が無効のため算出不可";
  const n = c.name;
  return [
    `[姓名判断] ${n ? `天格${n.sky}(${n.luck.sky}) 人格${n.person}(${n.luck.person}) 地格${n.earth}(${n.luck.earth}) 外格${n.outer}(${n.luck.outer}) 総格${n.total}(${n.luck.total})` : "未算出（空白区切りの漢字氏名が必要）"}`,
    `[数秘術] ライフパス${c.numerology.lifePath} / ディスティニー${c.numerology.destiny ?? "未算出"} / ソウル${c.numerology.soul ?? "未算出"} / パーソナリティ${c.numerology.personality ?? "未算出"} / ${c.numerology.cyclePhase} / 次の転機 ${c.numerology.turningAge ? `${c.numerology.turningAge}歳（${c.numerology.turningYear}年・ピナクル切替）` : "—"}`,
    `[西洋占星術] 太陽${c.western.sun}（${signInfo(c.western.sun, "ja")?.element}・${signInfo(c.western.sun, "ja")?.quality}・${signInfo(c.western.sun, "ja")?.traits}） 月${c.western.moon}（${signInfo(c.western.moon, "ja")?.element}・${signInfo(c.western.moon, "ja")?.quality}）${c.western.moonUncertain ? "（出生時間不明のため月星座は確定できない）" : ""} ${c.western.planets.map(p => `${p.name}${p.sign}`).join(" ")} / ASC ${c.western.ascendant ? `${c.western.ascendant}（${c.birthplace?.label}の代表座標を使用）` : "出生時刻・日本国内の出生地が揃うと表示"}。星座の象徴（エレメント・宮・シンボルの特性）は、伝統的なたとえとして時折表現に自然に織り込んでよい`,
    `[四柱推命] ${c.shichu.pillars.map(p => `${p.label}${p.kanshi}(通変星:${p.tsuhen}/十二運:${p.stage}/蔵干:${p.hiddenStems.map(h=>`${h.stem}:${h.tsuhen}`).join("・")})`).join(" ")}${c.hasTime ? "" : " 時柱:未算出"} / 日干${c.shichu.dayMaster} / 五行 ${Object.entries(c.shichu.balance).map(([k, v]) => `${k}${v}`).join(" ")} 最多${c.shichu.dominant} 欠如${c.shichu.missing.join("・") || "なし"}${c.shichu.yearBoundary || c.shichu.monthBoundary ? " ※節入り境界付近" : ""}`,
    `[命式相互作用] ${JSON.stringify({interactions:c.shichu.interactions,void:c.shichu.voidBranches,strength:c.shichu.strength,convention:c.shichu.convention,termUncertain:c.shichu.termUncertain})}。相互作用は象徴的な対比であり、心理・健康の因果や災難を断定しない`,
    `[東洋占星術・干支] 年生まれの十二支${c.eastern.yearBranch}（${branchInfo(c.eastern.branchIndex, "ja").animal}・${c.eastern.element}・${c.eastern.yinYang}）。特性「${branchInfo(c.eastern.branchIndex, "ja").traits}」。十二支の特性・相性・12年周期の巡りは伝統的な参考として、日々の食や行動の助言に時折自然に活かしてよい（断定や科学的根拠の主張はしない）`,
    `[動物占い] 本質 ${c.animal.core ?? "未算出"} / ${c.animal.group ?? "—"} / 表面 ${c.animal.referenceAnimals.surface} / 希望 ${c.animal.referenceAnimals.hope} / 隠れ ${c.animal.referenceAnimals.hidden ?? "時刻不明・未算出"}。${c.animal.layerModel}。公式の心理判定や私的本音の証明ではなく、柱間の象徴的な対比として使用する`,
    `[クロス解析] ${c.cross.map(x => `${x.pair}: ${x.a} × ${x.b} → ${x.verdict}`).join(" | ")}`,
    `[表の顔] ${c.surface.join("・")} ／ [本音・潜在] ${c.inner.join("・")}`,
  ].join("\n");
}

// ---- Cross-analysis hints for prompts: reads computed values only, never recalculates. ----
const EASTERN_TRAIT: Record<string, string> = { 木: "成長", 火: "表現", 土: "堅実", 金: "決断", 水: "探究" };
const WESTERN_TRAIT: Record<string, string> = { 火: "表現", 地: "堅実", 風: "調和", 水: "共感" };
const lifePathTrait = (n: number) => n === 11 || n === 22 || n === 33 ? "直感" : ({ 1: "決断", 8: "決断", 3: "表現", 5: "表現", 2: "調和", 6: "調和", 4: "堅実", 7: "探究", 9: "共感" } as Record<number, string>)[n] ?? null;
const animalTrait = (group: string | null) => !group ? null : group.startsWith("EARTH") ? "堅実" : group.startsWith("MOON") ? "調和" : group.startsWith("SUN") ? "表現" : null;
const FOCUS: Record<string, string> = {
  work: "仕事：提案・判断・協力の場面に焦点を当てる",
  love: "恋愛：近づき方・伝え方・距離の取り方に焦点を当てる",
  family: "ファミリー：メンバー同士の支え合いと日々の会話に焦点を当てる",
  health: "健康：生活のリズムと休み方に焦点を当てる（医療の判断はしない）",
  money: "お金：お金の使い方の習慣と判断の時機に焦点を当てる（投資の保証はしない）",
  growth: "自己成長：伸ばす強みと次の一歩に焦点を当てる",
};
export type HintExtras = { goalThemes?: string[]; subject?: { label: string; isSelf: boolean }; bloodType?: string; siblingOrder?: string; birthPlace?: string };

export function convergenceSignals(c: CoreLayers) {
  const votes: [string, string | null][] = [
    ["西洋占星術・太陽", WESTERN_TRAIT[c.western.sunElement] ?? null],
    ["西洋占星術・月", c.western.moonUncertain ? null : WESTERN_TRAIT[c.western.moonElement] ?? null],
    ["四柱推命・日干", EASTERN_TRAIT[c.shichu.dayElement] ?? null],
    ["干支", EASTERN_TRAIT[c.eastern.element] ?? null],
    ["数秘術", lifePathTrait(c.numerology.lifePath)],
    ["動物占い", animalTrait(c.animal.group)],
  ];
  const map = new Map<string, string[]>();
  for (const [system, trait] of votes) if (trait) map.set(trait, [...(map.get(trait) ?? []), system]);
  return [...map.entries()].filter(([, s]) => s.length >= 2).sort((a, b) => b[1].length - a[1].length).slice(0, 3).map(([trait, systems]) => ({ trait, systems }));
}

export function innerOuterContrasts(c: CoreLayers) {
  return c.cross.filter(x => x.verdict.includes("ギャップ")).slice(0, 2).map(x => ({ pair: x.pair, outward: x.a, inner: x.b }));
}

export function focusMemo(extras: HintExtras) {
  const themes = (extras.goalThemes ?? []).filter(t => t in FOCUS);
  const who = !extras.subject || extras.subject.isSelf ? "本人（あなた）に語りかける" : `メンバー「${extras.subject.label}」について語る`;
  const background = [extras.bloodType && `血液型${extras.bloodType}`, extras.siblingOrder && `兄弟構成${extras.siblingOrder}`, extras.birthPlace && `出生地${extras.birthPlace}`].filter(Boolean);
  return { who, focus: themes.length ? themes.map(t => FOCUS[t]!) : ["フリー：生き方全体の判断軸に焦点を当てる"], background };
}

export function crossAnalysisHints(c: CoreLayers | null, extras: HintExtras = {}): string {
  const memo = focusMemo(extras);
  const conv = c ? convergenceSignals(c) : [];
  const gaps = c ? innerOuterContrasts(c) : [];
  return [
    `[収束シグナル] ${conv.length ? conv.map(v => `${v.trait}（${v.systems.join("・")}）`).join(" / ") : "2つ以上の占術で重なる資質なし（各占術の個性を並べて扱う）"}`,
    `[表と内面のギャップ] ${gaps.length ? gaps.map(g => `${g.pair}：社会の顔=${g.outward} ／ 内面=${g.inner}`).join(" | ") : "目立つギャップなし（表と内面が同じ向きで重なる）"}`,
    `[焦点メモ] ${memo.who}。${memo.focus.join("／")}${memo.background.length ? `。象徴的な背景（性格の根拠にしない）：${memo.background.join("・")}` : ""}`,
  ].join("\n");
}
