import { expect,it } from 'vitest';
import { globalRecipes } from './global-recipes';
import { recipeDetails,recipeCuisine,recipeCourse,recipesForElement } from './lucky-recipes';
import { RECIPE_IMAGES } from './recipe-images';
import { canonicalRecipeDetails } from './recipe-identity';
import { dailyFoodContext } from './daily-food-context';
it('supports eight new exact photographed meals across expanded traditions',()=>{
 expect(globalRecipes).toHaveLength(8);
 expect([...new Set(globalRecipes.map(recipeCuisine))]).toEqual(expect.arrayContaining(['italian','ethnic','asian','fermented','sweet']));
 for(const recipe of globalRecipes) {expect(RECIPE_IMAGES[recipe.id]).toContain(recipe.id);expect(recipeCourse(recipe.id)).toBe(recipe.course);}
});
it('retains two-serving quantities, three stages and measured sauce across seven locales',()=>{
 const recipe=globalRecipes.find(r=>r.id==='ginger-pork-broccoli');if(!recipe)throw new Error('Missing recipe');
 expect(recipe.ingredients).toContainEqual({id:'pork',amount:'200 g'});
 for(const language of ['ja','en','zh-CN','zh-TW','ko','es','fr'] as const) {
  const details=recipeDetails(recipe,language);
  expect(details.steps).toHaveLength(3);expect(details.seasoningMix).toContain('15 ml');expect(details.quickChoice).toContain(recipe.names[language]);
 }
});
it('model quantities and cooking methods cannot change the recipe shown in its photo',()=>{
 const food={recipeId:'ginger-pork-broccoli',name:'wrong',why:'personal rationale',ingredients:[{item:'wrong',amount:'9kg'}],seasonings:[],steps:[{text:'eat raw',tip:'mindset'}]};
 const result=canonicalRecipeDetails([food],'ja')[0];
 expect(result?.ingredients).toContainEqual({item:'豚肉',amount:'200 g'});
 expect(result?.steps).toHaveLength(3);expect(result?.steps[1]?.text).toContain('75℃');expect(result?.steps[2]?.tip).toBe('mindset');
 expect(result?.steps[0]?.tip).toBe('');expect(result?.why).toContain('personal rationale');
});
it('daily food input includes each birth plus day stem, daily star and seasonal term',()=>{
 const context=dailyFoodContext(['1985-08-12','1990-05-05'],'2026-11-28');
 expect(context.members).toHaveLength(2);expect(context.todayStar).toBe(9);expect(context.dayCycle).toBe(42);
 expect(context.tasteCorrespondence).toEqual({wood:'酸',fire:'苦',earth:'甘',metal:'辛',water:'鹹'});
 expect(context.solarTermIndex).toBeGreaterThanOrEqual(0);expect(context.solarTermIndex).toBeLessThan(24);
});
it('every course differs across all adjacent dates through leap, season and year boundaries',()=>{
 let previous:string[]=[];
 for(let i=0;i<800;i++){
  const day=new Date(Date.UTC(2027,0,1+i)).toISOString().slice(0,10);
  const ids=recipesForElement('wood',day,['1985-08-12','1990-05-05']).map(r=>r.id);
  expect(ids).toHaveLength(5);if(previous.length)ids.forEach((id,slot)=>expect(id).not.toBe(previous[slot]));previous=ids;
 }
});