import { pick, shuffle } from '../../../../core/random.js';
import { choiceQ } from '../../../../exercises/make/choice.js';
import { textQ } from '../../../../exercises/make/text.js';
import { allTimes, timeEn, timeEs, digital, exactEn } from './clock.js';

const others = (right, make) => [...new Set(shuffle(allTimes()).map(make))].filter((x) => x !== right).slice(0, 3);
const its = (phrase) => `It's ${phrase}`;

/** 3:45 → ¿cómo se dice en inglés? */
export function digitalToEnglish() {
  const t = pick(allTimes());
  const right = its(timeEn(t.h, t.m));
  return choiceQ(`How do we say ${digital(t.h, t.m)}?`, right, others(right, (o) => its(timeEn(o.h, o.m))), `${digital(t.h, t.m)} → ${right}.`, { say: right });
}

/** It's quarter to five → ¿qué hora es? */
export function englishToDigital() {
  const t = pick(allTimes());
  const phrase = its(timeEn(t.h, t.m));
  const right = digital(t.h, t.m);
  return choiceQ(`${phrase}. ¿Qué hora es?`, right, others(right, (o) => digital(o.h, o.m)), `${phrase} → ${right}.`, { say: phrase });
}

/** It's half past eight → Son las ocho y media. */
export function englishToSpanish() {
  const t = pick(allTimes());
  const phrase = its(timeEn(t.h, t.m));
  const right = timeEs(t.h, t.m);
  return choiceQ(`¿Cómo se dice en español "${phrase}"?`, right, others(right, (o) => timeEs(o.h, o.m)), `${phrase} = ${right}.`, { say: phrase });
}

/** Son las tres y cinco → It's five past three. */
export function spanishToEnglish() {
  const t = pick(allTimes());
  const es = timeEs(t.h, t.m);
  const right = its(timeEn(t.h, t.m));
  return choiceQ(`¿Cómo se dice en inglés "${es}"?`, right, others(right, (o) => its(timeEn(o.h, o.m))), `${es} = ${right}.`, { say: right });
}

/** Escribe la hora en inglés a partir de las cifras. */
export function writeTime() {
  const t = pick(allTimes());
  const p = timeEn(t.h, t.m);
  const answers = [its(p), `It is ${p}`, p];
  if (t.m === 15) answers.push(its(`quarter after ${p.replace('quarter past ', '')}`));
  return textQ(`Escribe en inglés (empieza con It's): ${digital(t.h, t.m)}`, answers, `${digital(t.h, t.m)} → ${its(p)}.`, { say: its(p) });
}

/** 12:00 de día y de noche. */
export function midday() {
  const day = Math.random() < 0.5;
  const right = day ? "It's midday." : "It's midnight.";
  const wrong = day ? ["It's midnight.", "It's one o'clock."] : ["It's midday.", "It's one o'clock."];
  return choiceQ(`12:00 ${day ? 'del mediodía' : 'de la noche'}`, right, wrong, `${day ? 'mediodía' : 'medianoche'} = ${right}`, { say: right });
}

/** Minutos exactos: 6:43 → six forty-three. */
export function exactTime() {
  const h = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const m = pick([1, 2, 3, 4, 6, 7, 8, 9, 11, 13, 14, 16, 17, 18, 19, 21, 22, 23, 24, 26, 27, 28, 29, 31, 32, 33, 34, 36, 37, 38, 39, 41, 42, 43, 44, 46, 47, 48, 49, 51, 52, 53, 54, 56, 57, 58, 59]);
  const right = its(exactEn(h, m));
  const wrong = [...new Set([its(exactEn(h, (m + 10) % 60 || 1)), its(exactEn(h % 12 + 1, m)), its(exactEn(h, 60 - m))])].filter((x) => x !== right).slice(0, 3);
  return choiceQ(`How do we say ${digital(h, m)}?`, right, wrong, `${digital(h, m)} → ${right}.`, { say: right });
}
