import { rnd } from '../../../../../core/random.js';
import { numberQ } from '../../../../../exercises/make/number.js';

/** Con vasos de 250 ml, ¿cuántos se llenan con una botella de N litros? */
export function vasos() {
  const litros = rnd(1, 5);
  return numberQ(
    `En un vaso caben 250 ml. ¿Cuántos vasos se llenan con una botella de ${litros} l?`,
    litros * 4,
    `${litros} l = ${litros * 1000} ml. ${litros * 1000} : 250 = ${litros * 4} vasos.`,
  );
}
