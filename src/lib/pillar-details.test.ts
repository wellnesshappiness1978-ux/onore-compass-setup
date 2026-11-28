import { describe,it,expect } from 'vitest';
import { computeCoreLayers } from './ai/core-layers';
import { pillarDetail, stemGod } from './pillar-details';
import { animalTitles, animalCharacter, animalAxes } from './animal-reference';
const profile={birthDate:'1985-08-12',birthTime:'10:30',birthTimeUnknown:false,nameKanji:'',nameRomaji:'',bloodType:''};
describe('Four Pillars precision',()=>{
 it('matches a cross-checked four-pillar, hidden-stem and void vector',()=>{
  const chart=computeCoreLayers(profile)?.shichu;
  // Cross-checked with lunar-javascript EightChar 1.7.8; this vector is away from solar boundaries.
  expect(chart?.pillars.map(p=>p.kanshi)).toEqual(['乙丑','甲申','癸未','丁巳']);
  expect(chart?.pillars[1]?.hiddenStems.map(h=>h.stem)).toEqual(['庚','壬','戊']);
  expect(chart?.pillars[1]?.tsuhen).toBe('傷官');
  expect(chart?.pillars[2]?.stage).toBe('墓');
  expect(chart?.voidBranches).toEqual(['申','酉']);
 });
 it('unknown time has exactly three pillars and no invented hidden animal',()=>{
  const core=computeCoreLayers({...profile,birthTimeUnknown:true});
  expect(core?.shichu.pillars).toHaveLength(3);expect(core?.animal.referenceAnimals.hidden).toBeNull();
 });
 it('distinguishes all ten stem relationships',()=>{
  expect(Array.from({length:10},(_,i)=>stemGod(0,i))).toEqual(['比肩','劫財','食神','傷官','偏財','正財','偏官','正官','偏印','印綬']);
 });
 it('detects each requested interaction without claiming automatic transformation',()=>{
  const chart=pillarDetail([{label:'a',stem:0,branch:0},{label:'b',stem:5,branch:1},{label:'c',stem:2,branch:6},{label:'d',stem:7,branch:3}],0);
  expect(chart.interactions.map(x=>x.kind)).toEqual(expect.arrayContaining(['干合','支合','冲','刑','害']));
  expect(chart.interactions.every(x=>x.transformed===false)).toBe(true);
 });
 it('rejects impossible birth dates instead of rolling to another date',()=>{
  expect(computeCoreLayers({...profile,birthDate:'2025-02-29'})).toBeNull();
 });
});
describe('60 character birth-pillar references',()=>{
 it('retains all 60 exact identities including the requested endpoints',()=>{
  expect(animalTitles).toHaveLength(60);expect(new Set(animalTitles).size).toBe(60);
  expect(animalCharacter(1)).toBe('長距離ランナーのチータ');expect(animalCharacter(60)).toBe('慈悲深い虎');
  expect(animalCharacter(53)).toBe('感情豊かな黒ひょう');
 });
 it('projects month, year and hour pillars, not successive birth dates',()=>{
  const core=computeCoreLayers(profile);
  expect(core?.animal.referenceAnimals).toEqual({surface:'大器晩成のたぬき',hope:'社交家のたぬき',hidden:'協調性のないひつじ'});
 });
 it('keeps behavior and time orientation separate from the three groups',()=>{
  expect(animalAxes('黒ひょう')).toMatchObject({group:'MOON',behaviorAxis:'目標指向型',timeAxis:'未来展望型'});
  expect(animalAxes('ライオン')).toMatchObject({group:'SUN',behaviorAxis:'状況対応型',timeAxis:'過去回想型'});
  expect(animalAxes('虎')).toMatchObject({group:'EARTH',behaviorAxis:'目標指向型',timeAxis:'過去回想型'});
 });
});