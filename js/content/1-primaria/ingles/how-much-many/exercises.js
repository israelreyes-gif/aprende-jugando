import { vocabGens } from '../lib/vocab-gens.js';
import { quietSafe } from '../lib/vocab/quiet-safe.js';
import { muchOrMany, priceOrAmount, questionMeaning, writeQuestion, answerQuantity } from './gens.js';

export const exercises = [
  { id: 'much-or-many', generate: muchOrMany, weight: 3 },
  { id: 'price-or-amount', generate: priceOrAmount },
  { id: 'question-meaning', generate: questionMeaning, weight: 2 },
  { id: 'write-question', generate: writeQuestion, weight: 2 },
  { id: 'answer-quantity', generate: answerQuantity },
  ...vocabGens(quietSafe, 'quiet'),
];
