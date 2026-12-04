import { countable, article, someAny, dialogue, phraseMeaning, translate } from './gens.js';

export const exercises = [
  { id: 'countable', generate: countable },
  { id: 'article', generate: article, weight: 2 },
  { id: 'some-any', generate: someAny, weight: 3 },
  { id: 'dialogue', generate: dialogue, weight: 2 },
  { id: 'phrase-meaning', generate: phraseMeaning },
  { id: 'translate', generate: translate },
];
