import { pick, shuffle } from '../../../../../core/random.js';
import { tapQ } from '../../../../../exercises/make/tap.js';
import { clockSvg } from '../../../../../shared/clock-svg.js';
import { horaEs, digital, todasLasHoras } from '../../lib/hora.js';

/** Frase en español → toca el reloj que marca esa hora. */
export function tocaElReloj() {
  const right = pick(todasLasHoras());
  const frase = horaEs(right.h, right.m);
  const espejo = { h: right.h, m: (60 - right.m) % 60 };
  const wrong = espejo.m !== right.m ? [espejo] : [];
  for (const o of shuffle(todasLasHoras())) {
    if (wrong.length === 2) break;
    if (horaEs(o.h, o.m) !== frase && !wrong.some((w) => w.h === o.h && w.m === o.m)) wrong.push(o);
  }
  const items = shuffle([{ ...right, correct: true }, ...wrong.map((w) => ({ ...w, correct: false }))])
    .map((t) => ({ visual: clockSvg(t.h, t.m), label: horaEs(t.h, t.m), correct: t.correct }));
  return tapQ(`Toca el reloj que marca: «${frase}»`, items, `${frase} = ${digital(right.h, right.m)}.`);
}
