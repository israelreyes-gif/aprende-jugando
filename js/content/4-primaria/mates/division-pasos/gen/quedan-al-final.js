import { numberQ } from '../../../../../exercises/make/number.js';
import { repartoPorPartes } from '../../lib/reparto.js';

/** Tras repartir todas las vueltas, ¿cuántas sobran? (el resto) */
export function quedanAlFinal() {
  const { d, n, q, r, pasos } = repartoPorPartes();
  const vueltas = pasos.join(', ');
  return numberQ(
    `Hay ${n} cartas para ${d} amigos. Reparten por vueltas a cada uno ${vueltas} cartas. ¿Cuántas cartas sobran?`,
    r,
    `${d} × ${q} = ${d * q}. ${n} − ${d * q} = ${r}. Sobran ${r}.`,
  );
}
