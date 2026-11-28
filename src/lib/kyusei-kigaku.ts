import { nineStarProfile, type NineStarProfile } from './calendar-traditions';
import { cycleDay, cycleMod, solarCalendar } from './solar-calendar';
import { dayNineStar, nineDayConvention } from './nine-star-day';
import type { Direction } from './day-compass';
import type { Element } from './team-analysis';
export type MoveScale = 'daily' | 'travel' | 'relocation';
export type Hazard = 'fiveYellow' | 'oppositeFive' | 'personal' | 'oppositePersonal' | 'yearBreak' | 'monthBreak' | 'dayBreak';
export const starElement = (star: number): Element => star===1 ? 'water' : [3,4].includes(star) ? 'wood' : [6,7].includes(star) ? 'metal' : star===9 ? 'fire' : 'earth';
const layout: {dir: Direction | 'C';base:number}[] = [{dir:'SE',base:4},{dir:'S',base:9},{dir:'SW',base:2},{dir:'E',base:3},{dir:'C',base:5},{dir:'W',base:7},{dir:'NE',base:8},{dir:'N',base:1},{dir:'NW',base:6}];
const opposite:Record<Direction,Direction> = {N:'S',NE:'SW',E:'W',SE:'NW',S:'N',SW:'NE',W:'E',NW:'SE'};
const branchDirection:Direction[] = ['N','NE','NE','E','SE','SE','S','SW','SW','W','NW','NW'];
const mod9 = (n:number)=>cycleMod(n-1,9)+1;
export function flyingBoard(center: number) {return layout.map(p=>({...p,star:mod9(center+p.base-5)}));}
export function nineStarBoards(day:string) {
  const c=solarCalendar(day); const p=nineStarProfile(day); const daily=dayNineStar(day);
  if (!c || !p || daily===null) return null;
  const monthBranch=cycleMod(c.solarMonth+1,12);
  return {year:{cells:flyingBoard(p.honmei),breakDirection:opposite[branchDirection[cycleMod(c.solarYear-4,12)] ?? 'N'],breakKind:'yearBreak' as const},
    month:{cells:flyingBoard(p.getsumei),breakDirection:opposite[branchDirection[monthBranch] ?? 'N'],breakKind:'monthBreak' as const},
    day:{cells:flyingBoard(daily),breakDirection:opposite[branchDirection[cycleDay(day)%12] ?? 'N'],breakKind:'dayBreak' as const},convention:nineDayConvention,termUncertain:c.termUncertain,referenceInstant:c.instant.toISOString()};
}
export function boardHazards(board:NonNullable<ReturnType<typeof nineStarBoards>>['year'|'month'|'day'],honmei:number) {
  const five=board.cells.find(c=>c.star===5)?.dir, own=board.cells.find(c=>c.star===honmei)?.dir;
  return board.cells.filter((c):c is typeof c & {dir:Direction}=>c.dir!=='C').map(c=>{
    const hazards:Hazard[]=[];
    if(c.dir===five) hazards.push('fiveYellow');
    if(five && five!=='C' && c.dir===opposite[five]) hazards.push('oppositeFive');
    if(c.dir===own) hazards.push('personal');
    if(own && own!=='C' && c.dir===opposite[own]) hazards.push('oppositePersonal');
    if(c.dir===board.breakDirection) hazards.push(board.breakKind);
    return {...c,hazards};
  });
}
const cycle:Element[]=['wood','fire','earth','metal','water'];
const friendly=(star:number,person:number)=>{const a=cycle.indexOf(starElement(star)),b=cycle.indexOf(starElement(person));return a===b || cycleMod(a-b,5)===1 || cycleMod(b-a,5)===1;};
export function assessDirections(natal:Pick<NineStarProfile,'honmei'|'getsumei'>,day:string,scale:MoveScale='daily') {
  const boards=nineStarBoards(day); if(!boards) return [];
  const selected=scale==='daily' ? [boards.day] : scale==='travel' ? [boards.month] : [boards.year,boards.month];
  const rows=selected.map(b=>boardHazards(b,natal.honmei));
  return (rows[0]??[]).map(c=>{
    const matched=rows.flatMap(r=>r.filter(x=>x.dir===c.dir));
    const hazards=[...new Set(matched.flatMap(x=>x.hazards))];
    const best=matched.every(x=>friendly(x.star,natal.honmei)&&friendly(x.star,natal.getsumei));
    const good=matched.every(x=>friendly(x.star,natal.honmei));
    const rating:'avoid'|'great'|'good'|'neutral'=hazards.length ? 'avoid' : best ? 'great' : good ? 'good' : 'neutral';
    return {dir:c.dir,element:starElement(c.star),stars:matched.map(x=>x.star),hazards,rating,score:rating==='great'?90:rating==='good'?70:rating==='neutral'?50:20};
  });
}
export function nextFavorable(natal:Pick<NineStarProfile,'honmei'|'getsumei'>,day:string,scale:MoveScale,limit=370) {
  for(let i=1;i<=limit;i++) {const iso=new Date(Date.parse(`${day}T00:00:00Z`)+i*86400000).toISOString().slice(0,10);const dirs=assessDirections(natal,iso,scale).filter(d=>d.rating==='great'||d.rating==='good');if(dirs.length)return {day:iso,directions:dirs.map(d=>d.dir)};}
  return null;
}