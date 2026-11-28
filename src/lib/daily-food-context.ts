import { computeCoreLayers } from './ai/core-layers';
import { nineStarProfile } from './calendar-traditions';
import { dayElement, type Element } from './team-analysis';
import { seasonOf } from './seasonal-recipes';
import { nineStarBoards, starElement } from './kyusei-kigaku';
import { cycleDay } from './solar-calendar';
import * as A from 'astronomy-engine';

const births = new Map<string, ReturnType<typeof birthContext>>();
function birthContext(birthDate: string) {
  const core = computeCoreLayers({birthDate,birthTime:'',birthTimeUnknown:true,nameKanji:'',nameRomaji:'',bloodType:''},new Date(`${birthDate}T03:00:00Z`));
  return {birthDate,honmei:nineStarProfile(birthDate)?.honmei ?? null,sunSign:core?.western.sun ?? null,lifePath:core?.numerology.lifePath ?? null,natalBalance:core?.shichu.balance ?? null};
}
export function dailyFoodContext(dates: readonly string[], day: string) {
  const members = [...dates].filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d))).sort().map(date=>{
    const saved=births.get(date); if(saved) return saved;
    const value=birthContext(date); if(births.size>=128) {const key=births.keys().next().value;if(key) births.delete(key);} births.set(date,value); return value;
  });
  const seasonElement: Element = ({spring:'wood',summer:'fire',autumn:'metal',winter:'water'} as const)[seasonOf(day)];
  const todayElement=dayElement(day);
  const boards=nineStarBoards(day);
  const todayStar=boards?.day.cells.find(c=>c.dir==='C')?.star ?? null;
  const starEl=todayStar ? starElement(todayStar) : null;
  const longitude=A.SunPosition(new Date(`${day}T03:00:00Z`)).elon;
  const solarTermIndex=Math.floor(((longitude+45)%360)/15);
  // This is an explicit two-signal seasonal/day reference, not a complete natal chart or measurement.
  const dailyBalance = Object.fromEntries((['wood','fire','earth','metal','water'] as const).map(e=>[e,Number(e===todayElement)+Number(e===seasonElement)+Number(e===starEl)]));
  return {members,day,dayCycle:cycleDay(day),todayElement,todayStar,starElement:starEl,seasonElement,solarTermIndex,dailyBalance,missingElements:Object.keys(dailyBalance).filter(e=>dailyBalance[e]===0),tasteCorrespondence:{wood:'酸',fire:'苦',earth:'甘',metal:'辛',water:'鹹'},balanceModel:'day stem + daily Nine Star + Japanese seasonal element; symbolic meal planning, not measured health or energy. Taste correspondences are traditional symbols; never advise increasing salt/sugar to correct a measured deficiency'};
}