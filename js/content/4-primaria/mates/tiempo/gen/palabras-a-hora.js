import { pick, shuffle } from '../../../../../core/random.js';
import { choiceQ } from '../../../../../exercises/make/choice.js';
import { horaEs, digital, todasLasHoras } from '../../lib/hora.js';

/** «Son las ocho y veinte» → 8:20 */
export function palabrasAHora() {
  const t = pick(todasLasHoras());
  const right = digital(t.h, t.m);
  const wrong = shuffle(todasLasHoras()).map((o) => digital(o.h, o.m)).filter((x) => x !== right).slice(0, 3);
  return choiceQ(`${horaEs(t.h, t.m)}. ¿Cómo se escribe con cifras?`, right, wrong, `${horaEs(t.h, t.m)} → ${right}.`);
}
