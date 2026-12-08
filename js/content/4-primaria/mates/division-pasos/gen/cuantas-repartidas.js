import { numberQ } from '../../../../../exercises/make/number.js';
import { repartoPorPartes } from '../../lib/reparto.js';

/** ¿Cuántas cartas se reparten en la primera vuelta? (d × primer paso) */
export function cuantasRepartidas() {
  const { d, n, pasos } = repartoPorPartes();
  return numberQ(
    `Hay ${n} cartas para ${d} amigos. Reparten ${pasos[0]} a cada uno. ¿Cuántas cartas han repartido en esta vuelta?`,
    d * pasos[0],
    `${d} × ${pasos[0]} = ${d * pasos[0]} cartas.`,
  );
}
