import { pick, shuffle } from '../../../../core/random.js';
import { choiceQ } from '../../../../exercises/make/choice.js';
import { textQ } from '../../../../exercises/make/text.js';

const others = (pairs, pair, key) => shuffle(pairs.filter((p) => p !== pair && p[key] !== pair[key])).slice(0, 3).map((p) => p[key]);

/**
 * Vocabulario del tema: pairs [{ en, es }] → inglés a español, español a inglés y escribir la palabra en inglés
 * (solo las de una palabra). Las palabras de los dos idiomas deben ser distintas entre sí.
 */
export function sciVocabGens(prefix, allPairs, weight = 4) {
  const pairs = allPairs.filter((p) => p.en.toLowerCase() !== p.es.toLowerCase()); // sin palabras que se escriben igual
  const gens = [
    {
      id: `${prefix}-es`, weight,
      generate() { const p = pick(pairs); return choiceQ(`¿Qué significa "${p.en}"?`, p.es, others(pairs, p, 'es'), `${p.en} = ${p.es}`); },
    },
    {
      id: `${prefix}-en`, weight,
      generate() { const p = pick(pairs); return choiceQ(`¿Cómo se dice "${p.es}" en inglés?`, p.en, others(pairs, p, 'en'), `${p.es} = ${p.en}`); },
    },
  ];
  const singles = pairs.filter((p) => !p.en.includes(' '));
  if (singles.length) {
    gens.push({
      id: `${prefix}-write`, weight: Math.max(1, Math.round(weight / 2)),
      generate() { const p = pick(singles); return textQ(`Escribe en inglés: ${p.es}`, [p.en], `${p.es} = ${p.en}`); },
    });
  }
  return gens;
}
