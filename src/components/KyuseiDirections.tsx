import { useMemo, useState } from 'react';
import { Button } from './ui/button';
import { SacredDisclosure } from './ui/sacred-disclosure';
import { nineStarProfile } from '@/lib/calendar-traditions';
import { assessDirections, boardHazards, nineStarBoards, nextFavorable, type MoveScale } from '@/lib/kyusei-kigaku';
import { kyuseiCopy } from '@/lib/kyusei-copy';
import { localIso } from '@/lib/day-compass';
import { nineStarName, directionLabels } from '@/lib/ui-i18n';
import type { Language } from '@/lib/translations';
type Profile={birthDate:string;birthTime:string;birthTimeUnknown:boolean;gender?:string};
export default function KyuseiDirections({profile,date,language}:{profile:Profile;date:Date;language:Language}) {
 const [scale,setScale]=useState<MoveScale>('daily'); const day=localIso(date),copy=kyuseiCopy[language];
 const natal=useMemo(()=>nineStarProfile(profile.birthDate,profile.birthTime,profile.birthTimeUnknown,profile.gender),[profile.birthDate,profile.birthTime,profile.birthTimeUnknown,profile.gender]);
 const rows=useMemo(()=>natal?assessDirections(natal,day,scale):[],[natal,day,scale]);
 const best=rows.filter(d=>d.rating==='great'||d.rating==='good');
 const next=useMemo(()=>natal&&!best.length?nextFavorable(natal,day,scale):null,[natal,day,scale,best.length]);
 const boards=useMemo(()=>nineStarBoards(day),[day]);
 if(!natal||!boards)return <p className="text-sm text-muted-foreground">{copy.unavailable}</p>;
 return <div className="min-w-0 space-y-4" data-kyusei-scale={scale}>
  <div className="flex flex-wrap gap-1" role="group" aria-label={copy.title}>{(['daily','travel','relocation'] as const).map(s=><Button key={s} size="sm" variant={scale===s?'default':'outline'} aria-pressed={scale===s} onClick={()=>setScale(s)} className="h-auto min-h-11 flex-1 whitespace-normal px-2 py-2 text-xs">{copy.scale[s]}</Button>)}</div>
  <dl className="grid grid-cols-3 gap-2">{[natal.honmei,natal.getsumei,natal.nichimei].map((n,i)=><div key={i} className="min-w-0"><dt className="text-xs text-muted-foreground">{copy.natal[i]}</dt><dd className="mt-1 text-sm text-primary">{nineStarName(language,n)}</dd></div>)}</dl>
  <p className="text-sm font-bold text-primary">{best.length?`${rows.some(d=>d.rating==='great')?copy.best:copy.rating.good}：${best.filter(d=>!rows.some(r=>r.rating==='great')||d.rating==='great').map(d=>directionLabels[language][d.dir]).join(' / ')}`:copy.none}</p>
  {!best.length&&<p className="text-sm text-foreground">{copy.next}：{next?`${next.day} · ${next.directions.map(d=>directionLabels[language][d]).join(' / ')}`:'—'}</p>}
  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{rows.map(d=><div key={d.dir} className={`min-w-0 rounded-md border p-2 text-center ${d.rating==='avoid'?'border-destructive/50 bg-destructive/10':d.rating==='great'?'border-primary bg-primary/15':'border-border bg-muted/20'}`}><p className="font-bold text-primary">{directionLabels[language][d.dir]}</p><p className="text-sm">{copy.rating[d.rating]}</p><p className="mt-1 text-[11px] text-muted-foreground">{d.hazards.map(h=>copy.hazard[h]).join('・')}</p></div>)}</div>
  <SacredDisclosure title={copy.boards.join(' / ')}>{(['year','month','day'] as const).map((key,i)=>{const hazards=boardHazards(boards[key],natal.honmei);return <div key={key} className="mt-4"><h5 className="font-serif text-primary">{copy.boards[i]}</h5><div className="mt-2 grid grid-cols-3 gap-px bg-border">{boards[key].cells.map(c=><div key={c.dir} className="min-w-0 bg-background p-2 text-center"><p className="text-xs text-muted-foreground">{c.dir==='C'?'●':directionLabels[language][c.dir]}</p><p className="font-serif text-lg text-primary">{c.star}</p><p className="text-[10px] text-destructive">{hazards.find(h=>h.dir===c.dir)?.hazards.map(h=>copy.hazard[h]).join('・')}</p></div>)}</div></div>;})}</SacredDisclosure>
  <p className="text-xs leading-6 text-muted-foreground">{copy.note}</p>
 </div>;
}