import { adjectives } from '../lib/vocab/adjectives.js';
import { countries } from '../lib/vocab/countries.js';
import { drinksMeals } from '../lib/vocab/drinks-meals.js';
import { family } from '../lib/vocab/family.js';
import { food } from '../lib/vocab/food.js';
import { jobs } from '../lib/vocab/jobs.js';
import { numbers0to20, tens } from '../lib/vocab/numbers.js';
import { quietSafe } from '../lib/vocab/quiet-safe.js';
import { ITEMS } from '../there-is-are/items.js';

const numberWords = [...numbers0to20, ...tens].filter((w, i, all) => all.findIndex((x) => x.en === w.en) === i).map((w) => ({ en: w.en, es: String(w.n) }));

/** Todas las listas de palabras de 1.º, reunidas: id, título (en inglés, como los temas) y palabras { en, es }. */
export const VOCAB = [
  { id: 'family', title: 'Family', list: family },
  { id: 'food', title: 'Food', list: food },
  { id: 'drinks', title: 'Drinks and meals', list: drinksMeals },
  { id: 'adjectives', title: 'Adjectives', list: adjectives },
  { id: 'jobs', title: 'Jobs', list: jobs },
  { id: 'countries', title: 'Countries', list: countries.map((c) => ({ en: c.country, es: c.es })) },
  { id: 'numbers', title: 'Numbers', list: numberWords },
  { id: 'quiet', title: 'More words (How much / How many)', list: quietSafe },
  { id: 'things', title: 'Things in a place', list: ITEMS.map((i) => ({ en: i.det ? `${i.det} ${i.noun}` : i.noun, es: i.es })) },
];
