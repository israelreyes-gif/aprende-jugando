import { pick } from '../../../../core/random.js';
import { choiceQ } from '../../../../exercises/make/choice.js';
import { textQ } from '../../../../exercises/make/text.js';
import { wrongs } from '../lib/wrongs.js';
import { UNCOUNTABLE, COUNTABLE, PRICED, PICTURE } from './items.js';

const much = (n) => ({ en: `How much ${n.en} is there?`, es: `¿Cuánt${n.g === 'm' ? 'o' : 'a'} ${n.es} hay?` });
const many = (n) => ({ en: `How many ${n.en} are there?`, es: `¿Cuánt${n.g === 'm' ? 'os' : 'as'} ${n.es} hay?` });
const price = (n) => ({ en: `How much is the ${n.en}?`, es: `¿Cuánto cuesta ${n.es}?` });
const quantityPair = () => (Math.random() < 0.5 ? much(pick(UNCOUNTABLE)) : many(pick(COUNTABLE)));
const anyPair = () => { const r = Math.random(); return r < 0.4 ? much(pick(UNCOUNTABLE)) : r < 0.8 ? many(pick(COUNTABLE)) : price(pick(PRICED)); };
const clean = (s) => s.replace('?', '');

/** much (incontable) o many (contable en plural). */
export function muchOrMany() {
  const one = Math.random() < 0.5;
  const n = one ? pick(UNCOUNTABLE) : pick(COUNTABLE);
  const right = one ? 'much' : 'many';
  const sentence = one ? much(n).en : many(n).en;
  const prompt = one ? `How ___ ${n.en} is there?` : `How ___ ${n.en} are there?`;
  return choiceQ(prompt, right, [one ? 'many' : 'much'], `${sentence} = ${(one ? much(n) : many(n)).es}`, { say: sentence });
}

/** ¿Pregunta el precio o la cantidad? */
export function priceOrAmount() {
  const isPrice = Math.random() < 0.5;
  const pair = isPrice ? price(pick(PRICED)) : quantityPair();
  const right = isPrice ? 'El precio' : 'La cantidad';
  return choiceQ(`"${pair.en}" pregunta…`, right, [isPrice ? 'La cantidad' : 'El precio'], `${pair.en} = ${pair.es}`, { say: pair.en });
}

/** Qué significa la pregunta en español. */
export function questionMeaning() {
  const pair = anyPair();
  const pool = [...UNCOUNTABLE.map((n) => much(n).es), ...COUNTABLE.map((n) => many(n).es), ...PRICED.map((n) => price(n).es)];
  return choiceQ(`¿Qué significa "${pair.en}"?`, pair.es, wrongs(pool, pair.es), `${pair.en} = ${pair.es}`, { say: pair.en });
}

/** Escribe la pregunta en inglés. */
export function writeQuestion() {
  const pair = anyPair();
  return textQ(`Escribe en inglés: ${pair.es}`, [clean(pair.en)], `${pair.es} = ${pair.en}`, { say: pair.en });
}

/** Responde con there is / there are (ejercicio 8 de la página 29). */
export function answerQuantity() {
  const p = pick(PICTURE);
  return textQ(`${p.q} (${p.hint}). Responde en inglés.`, p.a, `${p.q} → ${p.a[0]}`, { say: p.a[0] });
}
