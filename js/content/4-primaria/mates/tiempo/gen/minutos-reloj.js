import { rnd } from '../../../../../core/random.js';
import { numberQ } from '../../../../../exercises/make/number.js';

/** La aguja larga: cada número del reloj son 5 minutos (1 → 5, 2 → 10 … 11 → 55). */
export function minutosReloj() {
  const numero = rnd(1, 11);
  if (Math.random() < 0.5) {
    return numberQ(`La aguja larga del reloj señala el ${numero}. ¿Cuántos minutos han pasado desde la hora en punto?`, numero * 5, `${numero} × 5 = ${numero * 5} minutos.`);
  }
  return numberQ(`Han pasado ${numero * 5} minutos desde la hora en punto. ¿En qué número del reloj está la aguja larga?`, numero, `${numero * 5} : 5 = ${numero}.`);
}
