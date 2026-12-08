import { pick, shuffle } from '../../../../../core/random.js';
import { choiceQ } from '../../../../../exercises/make/choice.js';
import { clockSvg } from '../../../../../shared/clock-svg.js';
import { horaEs, digital, todasLasHoras } from '../../lib/hora.js';

/** Reloj de agujas → ¿qué hora es? (frase en español). El distractor típico: «y» ↔ «menos». */
export function relojEnPalabras() {
  const t = pick(todasLasHoras());
  const right = horaEs(t.h, t.m);
  const espejo = horaEs(t.h, (60 - t.m) % 60);
  const otros = shuffle(todasLasHoras()).map((o) => horaEs(o.h, o.m));
  const wrong = [...new Set([espejo, ...otros])].filter((w) => w !== right).slice(0, 3);
  return choiceQ('¿Qué hora marca el reloj?', right, wrong, `${digital(t.h, t.m)} → ${right}.`, { visual: clockSvg(t.h, t.m) });
}
