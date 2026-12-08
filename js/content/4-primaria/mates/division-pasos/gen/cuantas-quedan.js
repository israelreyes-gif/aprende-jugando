import { numberQ } from '../../../../../exercises/make/number.js';
import { repartoPorPartes } from '../../lib/reparto.js';

/** ¿Cuántas cartas quedan por repartir tras la primera vuelta? */
export function cuantasQuedan() {
  const { d, n, pasos } = repartoPorPartes();
  const repartidas = d * pasos[0];
  return numberQ(
    `Hay ${n} cartas para ${d} amigos. Reparten ${pasos[0]} a cada uno. ¿Cuántas cartas les quedan por repartir?`,
    n - repartidas,
    `${n} − ${repartidas} = ${n - repartidas} cartas.`,
  );
}
