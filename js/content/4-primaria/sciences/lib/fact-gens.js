import { pick } from '../../../../core/random.js';
import { choiceQ } from '../../../../exercises/make/choice.js';
import { textQ } from '../../../../exercises/make/text.js';
import { blankOut, fillBlank } from './fact-text.js';
import { factWrongs } from './fact-wrongs.js';

/**
 * Generadores de preguntas a partir de datos sacados del texto de estudio de un tema.
 * facts: [{ who, clue: 'The ___ pump the blood.', group, plural?, single?: true (who es una sola palabra) }]
 *   - completar la frase (elegir): la palabra correcta y otras del mismo grupo;
 *   - verdadero o falso: la frase tal cual o con otra palabra del mismo grupo;
 *   - escribir la palabra (solo los datos con `single`).
 * Cada tema puede lanzar cientos de preguntas distintas con pocos datos. weight: cuánto pesan frente a las fijas.
 */
export function factGens(prefix, facts, weight = 10) {
  const withWrongs = facts.filter((f) => factWrongs(facts, f, 2).length >= 2);
  const singles = facts.filter((f) => f.single);
  const gens = [];

  if (withWrongs.length) {
    gens.push({
      id: `${prefix}-fill`, weight,
      generate() {
        const f = pick(withWrongs);
        return choiceQ(`Choose the right word: ${blankOut(f.clue)}`, f.who, factWrongs(facts, f), fillBlank(f.clue, f.who));
      },
    });
    gens.push({
      id: `${prefix}-tf`, weight,
      generate() {
        const f = pick(withWrongs);
        if (Math.random() < 0.5) return choiceQ(`True or false? ${fillBlank(f.clue, f.who)}`, 'True', ['False'], `True: ${fillBlank(f.clue, f.who)}`);
        const [other] = factWrongs(facts, f, 1);
        return choiceQ(`True or false? ${fillBlank(f.clue, other)}`, 'False', ['True'], `False: ${fillBlank(f.clue, f.who)}`);
      },
    });
  }
  if (singles.length) {
    gens.push({
      id: `${prefix}-write`, weight: Math.max(1, Math.round(weight / 2)),
      generate() {
        const f = pick(singles);
        return textQ(`Write the word: ${blankOut(f.clue)}`, [f.who], fillBlank(f.clue, f.who));
      },
    });
  }
  return gens;
}
