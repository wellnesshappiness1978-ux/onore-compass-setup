import { cycleMod } from './solar-calendar';
export const pillarStems = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
export const pillarBranches = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
export const pillarElements = ['木','火','土','金','水'] as const;
const hidden = [[9],[5,9,7],[0,2,4],[1],[4,1,9],[2,4,6],[3,5],[5,3,1],[6,8,4],[7],[4,7,3],[8,0]];
const gods = [['比肩','劫財'],['食神','傷官'],['偏財','正財'],['偏官','正官'],['偏印','印綬']];
export function stemGod(day: number, other: number) { return gods[cycleMod(Math.floor(other / 2) - Math.floor(day / 2),5)]?.[day % 2 === other % 2 ? 0 : 1] ?? ''; }
export function pillarDetail(pillars: {label: string; stem: number; branch: number}[], dayIndex: number) {
  const day = dayIndex % 10;
  const details = pillars.map(p => ({...p, hiddenStems: (hidden[p.branch] ?? []).map(stem => ({stem: pillarStems[stem] ?? '', element: pillarElements[Math.floor(stem / 2)] ?? '土', tsuhen: stemGod(day,stem)}))}));
  // Transparent structural heuristic, not a school-independent determination of 身旺/身弱.
  const same = Math.floor(day / 2), resource = cycleMod(same - 1,5);
  let support = 0, total = 0;
  for (const p of pillars) {
    if (p.label !== '日柱') { const e = Math.floor(p.stem / 2); support += Number(e === same || e === resource); total++; }
    (hidden[p.branch] ?? []).forEach((stem,i) => { const weight = (i === 0 ? 1 : .35) * (p.label === '月柱' ? 2 : 1); total += weight; const e = Math.floor(stem / 2); if (e === same || e === resource) support += weight; });
  }
  const ratio = total ? support / total : 0;
  const pairs: {kind: string; pillars: string[]; symbols: string; transformed: false}[] = [];
  const add = (kind: string, a: typeof pillars[number], b: typeof pillars[number], symbols: string) => pairs.push({kind,pillars:[a.label,b.label],symbols,transformed:false});
  const match = (a: number,b: number,list: number[][]) => list.some(p => p.includes(a) && p.includes(b) && a !== b);
  for (let i=0;i<pillars.length;i++) for (let j=i+1;j<pillars.length;j++) {
    const a=pillars[i],b=pillars[j]; if (!a || !b) continue;
    if (cycleMod(a.stem-b.stem,10) === 5) add('干合',a,b,`${pillarStems[a.stem]}${pillarStems[b.stem]}`);
    const s = `${pillarBranches[a.branch]}${pillarBranches[b.branch]}`;
    if (match(a.branch,b.branch,[[0,1],[2,11],[3,10],[4,9],[5,8],[6,7]])) add('支合',a,b,s);
    if (cycleMod(a.branch-b.branch,12) === 6) add('冲',a,b,s);
    if (match(a.branch,b.branch,[[0,7],[1,6],[2,5],[3,4],[8,11],[9,10]])) add('害',a,b,s);
    if (match(a.branch,b.branch,[[0,3],[2,5],[5,8],[8,2],[1,10],[10,7],[7,1]]) || (a.branch === b.branch && [4,6,9,11].includes(a.branch))) add('刑',a,b,s);
  }
  const start = cycleMod(dayIndex % 12 - dayIndex % 10,12);
  return {details,interactions:pairs,voidBranches:[pillarBranches[cycleMod(start+10,12)] ?? '',pillarBranches[cycleMod(start+11,12)] ?? ''],
    strength:{tendency:ratio > .55 ? '身旺傾向' : ratio < .45 ? '身弱傾向' : '中間',supportRatio:Math.round(ratio*100)/100,model:'月支本気を重くした同類・印星の支持比率による参考評価。格局・調候・合化を含む流派横断の確定判定ではない'},
    convention:'JST civil clock; day changes at 00:00; unknown time omits hour. Hidden stems listed main qi first, not a birth-day-specific hidden-stem ruler. 合 does not imply 合化; 刑 pair components do not establish a complete three-branch pattern.'};
}