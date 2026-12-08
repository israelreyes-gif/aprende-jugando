import { pick, shuffle } from '../../../../../core/random.js';
import { choiceQ } from '../../../../../exercises/make/choice.js';
import { horaEs, digital, todasLasHoras } from '../../lib/hora.js';

/** 3:45 → «Son las cuatro menos cuarto» */
export function horaEnPalabras() {
  const t = pick(todasLasHoras());
  const right = horaEs(t.h, t.m);
  const wrong = shuffle(todasLasHoras()).map((o) => horaEs(o.h, o.m)).filter((x) => x !== right).slice(0, 3);
  return choiceQ(`Un reloj marca las ${digital(t.h, t.m)}. ¿Qué hora es?`, right, [...new Set(wrong)], `${digital(t.h, t.m)} → ${right}.`);
}
