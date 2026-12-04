import { isOrAre, hayToEnglish, toNegative, toQuestion, buildQuestion, buildNegative, shortAnswer } from './gens.js';

export const exercises = [
  { id: 'is-or-are', generate: isOrAre, weight: 2 },
  { id: 'hay-to-english', generate: hayToEnglish },
  { id: 'to-negative', generate: toNegative, weight: 2 },
  { id: 'to-question', generate: toQuestion, weight: 2 },
  { id: 'build-question', generate: buildQuestion, weight: 2 },
  { id: 'build-negative', generate: buildNegative },
  { id: 'short-answer', generate: shortAnswer, weight: 2 },
];
