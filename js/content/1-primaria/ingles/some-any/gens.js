import { pick } from '../../../../core/random.js';
import { choiceQ } from '../../../../exercises/make/choice.js';
import { textQ } from '../../../../exercises/make/text.js';
import { wrongs } from '../lib/wrongs.js';
import { SINGULAR, PLURAL, UNCOUNTABLE, PHRASES, DIALOGUE, FRAMES, TRANSLATE } from './nouns.js';

const KIND = { aff: 'afirmativa', neg: 'negativa', int: 'interrogativa' };
const fill = (t, w) => t.replace('___', w);

/** ¿Contable o incontable? */
export function countable() {
  const one = Math.random() < 0.5;
  const word = one ? pick(SINGULAR).n : pick(UNCOUNTABLE);
  const right = one ? 'contable' : 'incontable';
  return choiceQ(`"${word}" es un nombre…`, right, [one ? 'incontable' : 'contable'], `${word}: ${right}`, { say: word });
}

/** a / an / some delante de un nombre. */
export function article() {
  const r = Math.random();
  const [word, right] = r < 0.4 ? (() => { const s = pick(SINGULAR); return [s.n, s.a]; })()
    : r < 0.7 ? [pick(PLURAL), 'some'] : [pick(UNCOUNTABLE), 'some'];
  const wrong = ['a', 'an', 'some'].filter((x) => x !== right);
  const sentence = `${right} ${word}`;
  return choiceQ(`___ ${word}`, right, wrong, sentence, { say: sentence });
}

/** some (afirmativa) o any (negativa e interrogativa). */
export function someAny() {
  const f = pick(FRAMES);
  const right = f.n;
  const sentence = fill(f.t, right);
  return choiceQ(`${f.t} (oración ${KIND[f.kind]})`, right, [right === 'some' ? 'any' : 'some'], sentence, { say: sentence });
}

/** Completa con some o any (diálogo del ejercicio 12). */
export function dialogue() {
  const d = pick(DIALOGUE);
  const sentence = fill(d.q, d.a);
  return choiceQ(d.q, d.a, [d.a === 'some' ? 'any' : 'some'], sentence, { say: sentence });
}

/** a / an / some + nombre → significado en español. */
export function phraseMeaning() {
  const p = pick(PHRASES);
  const others = wrongs(PHRASES.map((x) => x.es), p.es);
  return choiceQ(`¿Qué significa "${p.en}"?`, p.es, others, `${p.en} = ${p.es}`, { say: p.en });
}

/** Escribe la traducción. */
export function translate() {
  const t = pick(TRANSLATE);
  return textQ(`Escribe en inglés: ${t.es}`, t.en, `${t.es} = ${t.en[0]}`, { say: t.en[0] });
}

