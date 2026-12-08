import { pick, shuffle } from '../../../../core/random.js';
import { choiceQ } from '../../../../exercises/make/choice.js';
import { tapQ } from '../../../../exercises/make/tap.js';
import { clockSvg } from '../../../../shared/clock-svg.js';
import { allTimes, timeEn, digital } from './clock.js';

const its = (phrase) => `It's ${phrase}`;

/** Reloj de agujas → ¿qué hora es? (elige la frase en inglés). El distractor típico: past ↔ to. */
export function clockToWords() {
  const t = pick(allTimes());
  const right = its(timeEn(t.h, t.m));
  const espejo = its(timeEn(t.h, (60 - t.m) % 60));
  const otros = shuffle(allTimes()).map((o) => its(timeEn(o.h, o.m)));
  const wrong = [...new Set([espejo, ...otros])].filter((w) => w !== right).slice(0, 3);
  return choiceQ('What time is it?', right, wrong, `${digital(t.h, t.m)} → ${right}.`, { visual: clockSvg(t.h, t.m), say: right });
}

/** Frase en inglés → toca el reloj que marca esa hora. */
export function phraseToClock() {
  const right = pick(allTimes());
  const frase = its(timeEn(right.h, right.m));
  const espejo = { h: right.h, m: (60 - right.m) % 60 };
  const wrong = espejo.m !== right.m ? [espejo] : [];
  for (const o of shuffle(allTimes())) {
    if (wrong.length === 2) break;
    if (timeEn(o.h, o.m) !== timeEn(right.h, right.m) && !wrong.some((w) => w.h === o.h && w.m === o.m)) wrong.push(o);
  }
  const items = shuffle([{ ...right, correct: true }, ...wrong.map((w) => ({ ...w, correct: false }))])
    .map((t) => ({ visual: clockSvg(t.h, t.m), label: its(timeEn(t.h, t.m)), correct: t.correct }));
  return tapQ(`Tap the clock: "${frase}"`, items, `${frase} = ${digital(right.h, right.m)}.`);
}
