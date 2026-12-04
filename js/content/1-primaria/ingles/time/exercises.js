import { digitalToEnglish, englishToDigital, englishToSpanish, spanishToEnglish, writeTime, midday, exactTime } from './gens.js';

export const exercises = [
  { id: 'digital-to-english', generate: digitalToEnglish, weight: 2 },
  { id: 'english-to-digital', generate: englishToDigital, weight: 2 },
  { id: 'english-to-spanish', generate: englishToSpanish },
  { id: 'spanish-to-english', generate: spanishToEnglish },
  { id: 'write-time', generate: writeTime },
  { id: 'midday', generate: midday },
  { id: 'exact-time', generate: exactTime },
];
