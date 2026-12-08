import { pick } from '../../../../../core/random.js';
import { numberQ } from '../../../../../exercises/make/number.js';
import { convertir } from '../../lib/convertir.js';

const PARES = [
  { big: 'h', small: 'min', factor: 60, max: 6 },
  { big: 'min', small: 's', factor: 60, max: 6 },
  { big: 'días', small: 'h', factor: 24, min: 2, max: 5 },
  { big: 'semanas', small: 'días', factor: 7, min: 2, max: 8 },
];
const FIJAS = [
  () => numberQ('Completa: 1 h = ___ s', 3600, '1 h = 60 min y 1 min = 60 s. 60 × 60 = 3.600 s.', { thousands: true }),
  () => numberQ('Completa: 1 día = ___ min', 1440, '1 día = 24 h y 1 h = 60 min. 24 × 60 = 1.440 min.', { thousands: true }),
];

/** Equivalencias entre unidades de tiempo. */
export function equivalencias() {
  if (Math.random() < 0.15) return pick(FIJAS)();
  return convertir(pick(PARES));
}
