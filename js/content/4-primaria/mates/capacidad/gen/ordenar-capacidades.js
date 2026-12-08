import { ordenarMedidas } from '../../lib/ordenar-medidas.js';

// base = ml. Todos distintos.
const POOL = [
  ...[150, 250, 330, 450, 750, 900].map((ml) => ({ base: ml, text: `${ml} ml` })),
  ...[20, 40, 60, 80].map((cl) => ({ base: cl * 10, text: `${cl} cl` })),
  ...[1, 2, 3].map((l) => ({ base: l * 1000, text: `${l} l` })),
  { base: 1500, text: '1,5 l' },
  { base: 2500, text: '2,5 l' },
];

/** Ordenar capacidades en ml, cl y l de menor a mayor. */
export const ordenarCapacidades = () => ordenarMedidas('Ordena estas capacidades de menor a mayor', POOL);
