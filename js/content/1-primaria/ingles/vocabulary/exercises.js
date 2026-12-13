import { vocabGens } from '../lib/vocab-gens.js';
import { pairGens } from './pair-gens.js';
import { VOCAB } from './lists.js';

export const exercises = [...VOCAB.flatMap(({ id, list }) => vocabGens(list, `voc-${id}`)), ...pairGens];
