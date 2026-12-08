import { rnd } from '../../../../core/random.js';
import { fmt } from '../../../../shared/number-format.js';
import { numberQ } from '../../../../exercises/make/number.js';
import { dec } from './decimal.js';

/**
 * Cambio de unidad con medios (2 500 g = 2,5 kg). `factor` debe ser par.
 * { big: 'kg', small: 'g', factor: 1000 } -> "Completa: 2.500 g = ___ kg" (o al revés).
 */
export function convertirMedios({ big, small, factor, max = 9 }) {
  const n = rnd(1, max);
  const grande = n + 0.5;
  const pequena = n * factor + factor / 2;
  if (Math.random() < 0.5) {
    return numberQ(`Completa: ${fmt(pequena)} ${small} = ___ ${big}`, grande, `${fmt(pequena)} : ${fmt(factor)} = ${dec(grande)}.`);
  }
  return numberQ(`Completa: ${dec(grande)} ${big} = ___ ${small}`, pequena, `${dec(grande)} × ${fmt(factor)} = ${fmt(pequena)}.`, { thousands: true });
}
