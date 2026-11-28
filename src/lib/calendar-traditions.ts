import { solarCalendar } from "./solar-calendar";
import { dayNineStar } from "./nine-star-day";

export const ROKUYO = ["大安", "赤口", "先勝", "友引", "先負", "仏滅"] as const;

const validDate = (date: Date) => !Number.isNaN(date.getTime());

export function rokuyo(date: Date) {
  if (!validDate(date)) return null;
  const parts = new Intl.DateTimeFormat("en-u-ca-chinese", { month: "numeric", day: "numeric", timeZone: "Asia/Tokyo" }).formatToParts(date);
  const month = Number(parts.find((part) => part.type === "month")?.value.match(/\d+/)?.[0]);
  const day = Number(parts.find((part) => part.type === "day")?.value);
  if (!month || !day) return null;
  return { name: ROKUYO[(month + day) % 6], lunarMonth: month, lunarDay: day };
}

const wrapNine = (value: number) => ((value - 1 + 900) % 9) + 1;
const digitRoot = (value: number): number => value < 10 ? value : digitRoot(String(value).split("").reduce((sum, digit) => sum + Number(digit), 0));
export type NineStarProfile = {
  solarYear: number;
  solarMonth: number;
  honmei: number;
  getsumei: number;
  keisha: number;
  nichimei: number;
  termUncertain: boolean;
  nearBoundary: boolean;
  palaces: { direction: "SE" | "S" | "SW" | "E" | "C" | "W" | "NE" | "N" | "NW"; trigram: "son" | "ri" | "kon" | "shin" | "center" | "da" | "gon" | "kan" | "ken"; palace: number; star: number }[];
};

const palaceLayout = [
  ["SE", "son", 4], ["S", "ri", 9], ["SW", "kon", 2], ["E", "shin", 3], ["C", "center", 5],
  ["W", "da", 7], ["NE", "gon", 8], ["N", "kan", 1], ["NW", "ken", 6],
] as const;

export function nineStarProfile(dateText: string, timeText = "", timeUnknown = true, gender = "undisclosed"): NineStarProfile | null {
  const calendar = solarCalendar(dateText,timeText,timeUnknown);
  if (!calendar) return null;
  const {solarYear,solarMonth} = calendar;
  const honmei = wrapNine(11 - digitRoot(solarYear));
  const februaryCenter = [1,4,7].includes(honmei) ? 8 : [2,5,8].includes(honmei) ? 2 : 5;
  const getsumei = wrapNine(februaryCenter-(solarMonth-1));
  const nichimei = dayNineStar(dateText);
  if (nichimei === null) return null;
  const palaces = palaceLayout.map(([direction, trigram, palace]) => {
    const star = wrapNine(getsumei + palace - 5);
    return { direction, trigram, palace, star };
  });
  const located = palaces.find((palace) => palace.star === honmei);
  const mirror: Record<number, number> = { 1: 9, 2: 6, 3: 4, 4: 3, 6: 2, 7: 8, 8: 7, 9: 1 };
  const centerFive = gender === "female" ? 6 : 7;
  const keisha = located?.palace === 5 ? (honmei === 5 ? centerFive : mirror[honmei] ?? 5) : located?.palace ?? 5;
  return {solarYear,solarMonth,honmei,getsumei,keisha,nichimei,termUncertain:calendar.termUncertain,nearBoundary:calendar.nearBoundary,palaces};
}