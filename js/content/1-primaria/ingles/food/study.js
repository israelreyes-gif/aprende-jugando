import { studyLines } from '../lib/vocab-gens.js';
import { food } from '../lib/vocab/food.js';
import { drinksMeals } from '../lib/vocab/drinks-meals.js';

export const study = [
  { h: 'Food' },
  { list: studyLines(food) },
  { h: 'Drinks and meals' },
  { list: studyLines(drinksMeals) },
  { tip: 'chips = patatas fritas · crisps = patatas de bolsa', label: 'Remember' },
];
