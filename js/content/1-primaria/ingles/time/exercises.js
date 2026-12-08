import { clockToWords, phraseToClock } from './clock-gens.js';
import { digitalToEnglish, englishToDigital, englishToSpanish, spanishToEnglish, writeTime, midday, exactTime } from './gens.js';

export const exercises = [
  { id: 'clock-to-words', generate: clockToWords, weight: 3 },
  { id: 'phrase-to-clock', generate: phraseToClock, weight: 2 },
  { id: 'digital-to-english', generate: digitalToEnglish, weight: 2 },
  { id: 'english-to-digital', generate: englishToDigital, weight: 2 },
  { id: 'english-to-spanish', generate: englishToSpanish },
  { id: 'spanish-to-english', generate: spanishToEnglish },
  { id: 'write-time', generate: writeTime },
  { id: 'midday', generate: midday },
  { id: 'exact-time', generate: exactTime },
];
