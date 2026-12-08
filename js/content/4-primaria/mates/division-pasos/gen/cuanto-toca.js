import { numberQ } from '../../../../../exercises/make/number.js';
import { repartoPorPartes } from '../../lib/reparto.js';

/** Se suman las vueltas: ¿cuánto toca a cada uno en total? */
export function cuantoToca() {
  const { d, n, q, pasos } = repartoPorPartes();
  const vueltas = pasos.map((p, i) => `${i === 0 ? '' : i === pasos.length - 1 ? ' y luego ' : ', luego '}${p}`).join('');
  return numberQ(
    `Reparten ${n} cartas entre ${d} amigos. Dan ${vueltas} a cada uno. ¿Cuántas cartas tiene cada amigo en total?`,
    q,
    `${pasos.join(' + ')} = ${q} cartas para cada uno.`,
  );
}
