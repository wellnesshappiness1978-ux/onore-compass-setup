import { it,expect } from 'vitest';
import { solarBoundaries } from './solar-calendar';
import { nineStarProfile } from './calendar-traditions';
import { dayNineStar } from './nine-star-day';
import { assessDirections, flyingBoard, nextFavorable, nineStarBoards, boardHazards } from './kyusei-kigaku';
it('uses the actual March jie boundary, not the February rain-water term',()=>{
 expect(nineStarProfile('2024-03-04')?.solarMonth).toBe(1);
 expect(nineStarProfile('2024-03-06')?.solarMonth).toBe(2);
});
it('changes the annual star at the exact Li Chun instant and flags unknown time',()=>{
 const spring=solarBoundaries(2024).find(s=>s.month===2);expect(spring).toBeDefined();if(!spring)throw new Error('Missing spring');
 const before=new Date(spring.date.getTime()+9*3600000-120000),after=new Date(spring.date.getTime()+9*3600000+120000);
 expect(nineStarProfile(before.toISOString().slice(0,10),before.toISOString().slice(11,16),false)?.solarYear).toBe(2023);
 expect(nineStarProfile(after.toISOString().slice(0,10),after.toISOString().slice(11,16),false)?.solarYear).toBe(2024);
 expect(nineStarProfile(after.toISOString().slice(0,10))?.termUncertain).toBe(true);
});
it('matches published Japanese leap switches instead of silently using the unadjusted Chinese cycle',()=>{
 expect(dayNineStar('2008-12-20')).toBe(7);expect(dayNineStar('2020-06-20')).toBe(3);
 expect(dayNineStar('2026-06-19')).toBe(9);expect(dayNineStar('2026-12-16')).toBe(1);
});
it('generates each of the nine palace stars exactly once',()=>{
 expect(flyingBoard(5).map(c=>c.star)).toEqual([4,9,2,3,5,7,8,1,6]);
 for(let center=1;center<=9;center++)expect(new Set(flyingBoard(center).map(c=>c.star)).size).toBe(9);
});
it('detects all seven hazards across the three boards, and no opposite center hazard',()=>{
 const boards=nineStarBoards('2026-11-28');if(!boards)throw new Error('Missing boards');
 const all=Object.values({year:boards.year,month:boards.month,day:boards.day}).flatMap(b=>boardHazards(b,6)).flatMap(d=>d.hazards);
 expect([...new Set(all)]).toEqual(expect.arrayContaining(['fiveYellow','oppositeFive','personal','oppositePersonal','yearBreak','monthBreak','dayBreak']));
 expect(boardHazards({...boards.day,cells:flyingBoard(5)},5).flatMap(d=>d.hazards)).not.toContain('oppositeFive');
});
it('does not apply relocation annual hazards to a daily walk',()=>{
 const natal=nineStarProfile('1985-08-12');if(!natal)throw new Error('Missing natal');
 expect(assessDirections(natal,'2026-11-28','daily').find(d=>d.dir==='W')?.rating).toBe('great');
 expect(assessDirections(natal,'2026-11-28','relocation').find(d=>d.dir==='W')?.rating).toBe('avoid');
 expect(assessDirections(natal,'2026-11-28','travel').every(d=>!d.hazards.includes('yearBreak')&&!d.hazards.includes('dayBreak'))).toBe(true);
});
it('returns the closest favorable travel month and relocation date within its bounded search',()=>{
 const natal=nineStarProfile('1985-08-12');if(!natal)throw new Error('Missing natal');
 expect(nextFavorable(natal,'2026-11-28','travel')).toEqual({day:'2026-12-07',directions:['NE']});
 expect(nextFavorable(natal,'2026-11-28','relocation')).toEqual({day:'2027-02-04',directions:['W']});
 expect(nextFavorable(natal,'2026-11-28','travel',5)).toBeNull();
});