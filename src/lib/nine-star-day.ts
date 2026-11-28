import * as A from 'astronomy-engine';
import { cycleDay, cycleMod } from './solar-calendar';
const DAY = 86400000;
/** Closest-solstice 甲子, 240-day gap→210-day 甲午 leap; matches 吉日和 2000–2039 switch table.
 * Schools differ; this versioned convention is not a universal Japanese almanac. */
export const nineDayConvention = 'closest-jiazi-210-leap-v1';
const switches = new Map<number,{day: number; start: number; direction: number}[]>();
export function dayNineStar(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const parsed=new Date(`${date}T00:00:00Z`);
  if(Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0,10)!==date) return null;
  const year = Number(date.slice(0,4));
  let entries = switches.get(year);
  if (!entries) {
    const raw = [year-2,year-1,year,year+1].flatMap(y => [
      {date:A.Seasons(y).jun_solstice.date,direction:-1,start:9},
      {date:A.Seasons(y).dec_solstice.date,direction:1,start:1},
    ]).map(s => {
      const iso = new Date(s.date.getTime()+9*3600000).toISOString().slice(0,10);
      const k = cycleDay(iso), ordinal = Math.floor(Date.parse(`${iso}T00:00:00Z`)/DAY);
      return {day:ordinal + (k>29 ? 60-k : -k),direction:s.direction,start:s.start};
    }).sort((a,b)=>a.day-b.day);
    entries = raw.map((s,i) => raw[i-1] && s.day-(raw[i-1]?.day ?? s.day) === 240 ? {...s,day:s.day-30,start:s.direction===1 ? 7 : 3} : s);
    if (switches.size>=128) {const key=switches.keys().next().value;if(key!==undefined) switches.delete(key);}
    switches.set(year,entries);
  }
  const ordinal = Math.floor(Date.parse(`${date}T00:00:00Z`)/DAY);
  const latest = entries.filter(s=>s.day<=ordinal).at(-1);
  return latest ? cycleMod(latest.start-1+latest.direction*(ordinal-latest.day),9)+1 : null;
}