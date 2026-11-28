import * as A from 'astronomy-engine';

export const cycleMod = (n: number, m: number) => ((n % m) + m) % m;
export const cycleDay = (date: string) => cycleMod(Math.floor((Date.parse(`${date}T00:00:00Z`) - Date.UTC(1900, 0, 1)) / 86400000) + 10, 60);
const terms = new Map<number, {month: number; date: Date}[]>();
/** Exact astronomical jie boundaries in JST; input clocks retain the app's existing JST convention. */
export function solarBoundaries(year: number) {
  const saved = terms.get(year); if (saved) return saved;
  const result = Array.from({length: 12}, (_, i) => {
    const month = i + 1;
    const longitude = cycleMod(285 + i * 30, 360); // 小寒285°, 立春315°, 啓蟄345°
    const found = A.SearchSunLongitude(longitude, new Date(Date.UTC(year, i, 1)), 12);
    return found ? [{month, date: found.date}] : [];
  }).flat();
  if (terms.size >= 24) { const key = terms.keys().next().value; if (key !== undefined) terms.delete(key); }
  terms.set(year, result); return result;
}
export function solarCalendar(dateText: string, timeText = '', timeUnknown = true) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) return null;
  const [y = 0, m = 0, d = 0] = dateText.split('-').map(Number);
  const check = new Date(Date.UTC(y, m - 1, d));
  if (y < 1900 || y > 2100 || Number.isNaN(check.getTime()) || check.toISOString().slice(0, 10) !== dateText) return null;
  const hasTime = !timeUnknown && /^([01]\d|2[0-3]):[0-5]\d$/.test(timeText);
  const hour = hasTime ? Number(timeText.slice(0, 2)) : 12, minute = hasTime ? Number(timeText.slice(3, 5)) : 0;
  const instant = new Date(Date.UTC(y, m - 1, d, hour - 9, minute));
  const starts = [...solarBoundaries(y - 1), ...solarBoundaries(y), ...solarBoundaries(y + 1)];
  const boundary = starts.filter(t => t.date <= instant).at(-1);
  const spring = solarBoundaries(y).find(t => t.month === 2);
  if (!boundary || !spring) return null;
  return {instant, hasTime, hour, minute, solarYear: instant < spring.date ? y - 1 : y,
    solarMonth: boundary.month === 1 ? 12 : boundary.month - 1,
    nearBoundary: starts.some(t => Math.abs(t.date.getTime() - instant.getTime()) < 86400000),
    termUncertain: !hasTime && starts.some(t => new Date(t.date.getTime() + 9 * 3600000).toISOString().slice(0, 10) === dateText)};
}