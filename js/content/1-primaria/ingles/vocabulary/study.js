import { opposites } from '../lib/vocab/adjectives.js';
import { plurals } from '../lib/vocab/plurals.js';
import { studyLines } from '../lib/vocab-gens.js';
import { VOCAB } from './lists.js';

export const study = [
  { h: 'Vocabulary' },
  { p: 'All the words of the course in one place: practise them in English and in Spanish.' },
  ...VOCAB.flatMap(({ title, list }) => [{ h: title }, { list: studyLines(list) }]),
  { h: 'Opposites' },
  { list: opposites.map(([a, b]) => `${a} ↔ ${b}`) },
  { h: 'Plurals' },
  { list: plurals.map((p) => `${p.one} → ${p.many}`) },
];
