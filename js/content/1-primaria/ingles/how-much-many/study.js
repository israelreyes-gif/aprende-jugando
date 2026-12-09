import { studyLines } from '../lib/vocab-gens.js';
import { quietSafe } from '../lib/vocab/quiet-safe.js';

export const study = [
  { h: 'How much / How many' },
  { p: 'We use them to ask about the quantity of something: ¿cuánto/a? ¿cuántos/as?' },
  { h: 'How much' },
  { p: 'How much (¿cuánto / cuánta?) goes before uncountable nouns.' },
  { list: ['How much orange juice is there? → ¿Cuánto zumo de naranja hay?'] },
  { p: 'When How much is followed by the verb to be, it asks for the price of something.' },
  { list: ['How much is the salad? → ¿Cuánto cuesta la ensalada?'] },
  { h: 'How many' },
  { p: 'How many (¿cuántos / cuántas?) goes before countable nouns in the plural.' },
  { list: ['How many sandwiches have you got? → ¿Cuántos sándwiches tienes?'] },
  { tip: 'Uncountable = How much · Countable plural = How many · How much is…? = el precio', label: 'Remember' },
  { h: 'Vocabulary' },
  { list: studyLines(quietSafe) },
];
