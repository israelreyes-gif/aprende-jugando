import { pick, shuffle } from '../../../../../core/random.js';
import { choiceQ } from '../../../../../exercises/make/choice.js';
import { clockSvg } from '../../../../../shared/clock-svg.js';
import { horaEs, digital, todasLasHoras } from '../../lib/hora.js';

/** Reloj de agujas → la hora con cifras (de 12 horas). */
export function relojACifras() {
  const t = pick(todasLasHoras());
  const right = digital(t.h, t.m);
  const espejo = digital(t.h, (60 - t.m) % 60);
  const otros = shuffle(todasLasHoras()).map((o) => digital(o.h, o.m));
  const wrong = [...new Set([espejo, ...otros])].filter((w) => w !== right).slice(0, 3);
  return choiceQ('¿Qué hora marca el reloj? Escríbela con cifras.', right, wrong, `${horaEs(t.h, t.m)} → ${right}.`, { visual: clockSvg(t.h, t.m) });
}
