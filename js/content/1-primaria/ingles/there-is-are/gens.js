import { choiceQ } from '../../../../exercises/make/choice.js';
import { textQ } from '../../../../exercises/make/text.js';
import { wordsQ } from '../../../../exercises/make/words.js';
import { ITEMS } from './items.js';
import { wrongs } from '../lib/wrongs.js';
import { scene, verb, affText, negText, qText, shortYes, shortNo, aff } from './forms.js';

const words = (text) => text.split(' ');

/** There is / There are: elige. */
export function isOrAre() {
  const s = scene();
  const right = verb(s.it) === 'is' ? 'is' : 'are';
  const text = affText(s);
  return choiceQ(text.replace(` ${right} `, ' ___ '), right, [right === 'is' ? 'are' : 'is'], text, { say: text });
}

/** Hay + algo → There is / There are + algo. */
export function hayToEnglish() {
  const s = scene();
  const right = `There ${verb(s.it)} ${aff(s.it)}`;
  const pool = ITEMS.map((i) => `There ${verb(i)} ${aff(i)}`);
  const wrong = [`There ${verb(s.it) === 'is' ? 'are' : 'is'} ${aff(s.it)}`, ...wrongs(pool, right, 2)];
  return choiceQ(`¿Cómo se dice "Hay ${s.it.es}"?`, right, wrong, `Hay ${s.it.es} = ${right}`, { say: right });
}

/** Pasa a negativa (aff → neg). */
export function toNegative() {
  const s = scene();
  return textQ(`Escríbela en negativa: ${affText(s)}`, [negText(s)], `${affText(s)} → ${negText(s)}`, { say: negText(s) });
}

/** Pasa a pregunta. */
export function toQuestion() {
  const s = scene();
  return textQ(`Escríbela como pregunta: ${affText(s)}`, [qText(s)], `${affText(s)} → ${qText(s)}`, { say: qText(s) });
}

/** Forma la pregunta con fichas. */
export function buildQuestion() {
  const s = scene();
  const text = qText(s);
  const toks = words(text);
  const extra = [verb(s.it) === 'is' ? 'Are' : 'Is'];
  return { ...wordsQ('Forma la pregunta', toks, extra, text), say: text };
}

/** Forma la frase negativa con fichas. */
export function buildNegative() {
  const s = scene();
  const text = negText(s);
  const toks = words(text);
  const extra = [verb(s.it) === 'is' ? "aren't" : "isn't"];
  return { ...wordsQ('Forma la frase', toks, extra, text), say: text };
}

/** Respuesta corta: Yes, there is. / No, there aren't. */
export function shortAnswer() {
  const s = scene();
  const yes = Math.random() < 0.5;
  const right = yes ? shortYes(s.it) : shortNo(s.it);
  const other = verb(s.it) === 'is' ? 'are' : 'is';
  const otherNo = other === 'is' ? "isn't" : "aren't";
  const wrong = [yes ? `Yes, there ${other}.` : `No, there ${otherNo}.`, yes ? shortNo(s.it) : shortYes(s.it), yes ? `Yes, there ${verb(s.it)} not.` : `No, there ${verb(s.it)}.`];
  const q = qText(s);
  return choiceQ(`${q} Responde que ${yes ? 'SÍ' : 'NO'}.`, right, wrong.filter((x) => x !== right), `${q} → ${right}`, { say: q });
}

