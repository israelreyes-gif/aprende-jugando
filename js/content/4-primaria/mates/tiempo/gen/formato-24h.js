import { rnd, pick } from '../../../../../core/random.js';
import { choiceQ } from '../../../../../exercises/make/choice.js';
import { digital } from '../../lib/hora.js';

/** De la tarde (12 h) a 24 horas y al revés: se suman o se restan 12 horas. */
export function formato24h() {
  const h = rnd(1, 11);
  const m = pick([0, 5, 10, 15, 20, 30, 35, 40, 45, 50]);
  if (Math.random() < 0.5) {
    const right = digital(h + 12, m);
    return choiceQ(`Son las ${digital(h, m)} de la tarde. ¿Cómo se escribe de 0 a 24 horas?`, right, [digital(h, m), digital((h + 10) % 24, m), digital(h + 11, m)], `${digital(h, m)} de la tarde: ${h} + 12 = ${h + 12}, es decir, ${right}.`);
  }
  const right = digital(h, m);
  return choiceQ(`Un reloj digital marca las ${digital(h + 12, m)}. ¿Qué hora es de la tarde?`, right, [digital(h + 2, m), digital(h + 1, m), digital(h + 10, m)], `${digital(h + 12, m)} − 12 horas = ${right} de la tarde.`);
}
