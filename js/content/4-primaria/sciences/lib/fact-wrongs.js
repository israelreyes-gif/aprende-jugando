import { shuffle } from '../../../../core/random.js';

/**
 * Palabras falsas para un dato: del mismo grupo y del mismo número (singular/plural), para que la frase
 * suene igual de bien con todas y no se acierte por la gramática. Se descartan las que ya aparecen en la frase.
 */
export function factWrongs(facts, fact, count = 3) {
  const others = [...new Set(facts.filter((f) => f.group === fact.group && f.who !== fact.who).map((f) => f.who))];
  const sameNumber = others.filter((who) => Boolean(facts.find((f) => f.who === who).plural) === Boolean(fact.plural) && !fact.clue.toLowerCase().includes(who.toLowerCase())); // una palabra que ya sale en la frase daría la pista
  return shuffle(sameNumber).slice(0, count);
}
