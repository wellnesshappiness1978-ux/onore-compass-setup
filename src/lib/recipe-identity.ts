import { COURSE_ORDER, luckyRecipes, recipeCourse, recipeDetails } from './lucky-recipes';
import type { Language } from './translations';

/** Unknown or repeated identities fail closed, never borrow a photo from another recipe; slots follow the course order. */
export function validateRecipeIdentities<T extends { recipeId?: string | undefined; name: string }>(foods: T[], language: Language, selectedIds?: readonly string[]): T[] {
  if (foods.length !== 5 || new Set(foods.map(f => f.recipeId)).size !== 5) throw new Error('Five distinct recipe identities required');
  if (selectedIds && foods.some(f => !f.recipeId || !selectedIds.includes(f.recipeId))) throw new Error('Daily selected recipe identities required');
  return COURSE_ORDER.map(course => {
    const food = foods.find(f => recipeCourse(f.recipeId) === course);
    if (!food) throw new Error('One recipe per course required');
    const recipe = luckyRecipes.find(r => r.id === food.recipeId);
    if (!recipe) throw new Error('Unknown recipe identity');
    return { ...food, name: recipe.names[language] };
  });
}

/** AI owns personalized rationale, never changes the photographed recipe or serving quantities. */
export function canonicalRecipeDetails<T extends {recipeId?:string|undefined;name:string;why:string;ingredients:{item:string;amount:string}[];seasonings:{item:string;amount:string}[];steps:{text:string;tip:string}[]}>(foods:T[],language:Language):T[] {
 return foods.map(food=>{
  const recipe=luckyRecipes.find(r=>r.id===food.recipeId);if(!recipe)throw new Error('Unknown recipe identity');
  const details=recipeDetails(recipe,language);
  const ingredients=details.ingredients.map(line=>{const [item='',amount='']=line.split(' · ');return {item,amount};});
  const tip=food.steps.at(-1)?.tip ?? '';
  return {...food,name:details.name,ingredients,seasonings:[],
   why:food.why.includes(details.quickChoice)?food.why:`${food.why}\n\n${details.quickChoice}`,
   steps:details.steps.map((text,i)=>({text,tip:i===2?tip:''}))};
 });
}
