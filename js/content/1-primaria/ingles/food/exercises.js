import { vocabGens } from '../lib/vocab-gens.js';
import { food } from '../lib/vocab/food.js';
import { drinksMeals } from '../lib/vocab/drinks-meals.js';

export const exercises = [...vocabGens(food, 'food'), ...vocabGens(drinksMeals, 'drinks')];
