import { rnd } from '../../../../core/random.js';
import { fmt } from '../../../../shared/number-format.js';
import { numberQ } from '../../../../exercises/make/number.js';

/**
 * Cambio de unidad entero, hacia la pequeña o hacia la grande.
 * { big: 'kg', small: 'g', factor: 1000, min?: 1, max?: 12 } -> "Completa: 5 kg = ___ g" (o al revés).
 */
export function convertir({ big, small, factor, min = 1, max = 12 }) {
  const n = rnd(min, max);
  const grande = n;
  const pequena = n * factor;
  if (Math.random() < 0.5) {
    return numberQ(`Completa: ${grande} ${big} = ___ ${small}`, pequena, `1 ${big} = ${fmt(factor)} ${small}. ${grande} × ${fmt(factor)} = ${fmt(pequena)}.`, { thousands: true });
  }
  return numberQ(`Completa: ${fmt(pequena)} ${small} = ___ ${big}`, grande, `${fmt(pequena)} : ${fmt(factor)} = ${grande}.`);
}
