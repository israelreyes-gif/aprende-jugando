import { fmt } from '../../../../../shared/number-format.js';
import { ordenarMedidas } from '../../lib/ordenar-medidas.js';

// base = gramos. Todos distintos (ninguno equivale a otro).
const POOL = [
  ...[100, 200, 300, 400, 500, 600, 700, 800, 900, 1500, 2500].map((g) => ({ base: g, text: `${fmt(g)} g` })),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ({ base: k * 1000, text: `${k} kg` })),
  { base: 1500000, text: '1.500 kg' },
  { base: 1000000, text: '1 t' },
  { base: 2000000, text: '2 t' },
];

/** Ordenar masas en g, kg y t de menor a mayor. */
export const ordenarMasas = () => ordenarMedidas('Ordena estas masas de menor a mayor', POOL);
