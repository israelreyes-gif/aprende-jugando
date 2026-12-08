import { rnd } from '../../../../core/random.js';

/**
 * Un reparto por partes: { d, n, q, r, pasos }.
 * n personas/grupos = d; se reparten n cartas; q = lo que toca a cada uno; pasos = lo que se reparte en cada vuelta (suman q).
 */
export function repartoPorPartes() {
  const d = rnd(3, 9);
  const q = rnd(12, 49);
  const r = rnd(0, d - 1);
  const decenas = Math.floor(q / 10) * 10;
  const pasos = [decenas > 10 ? decenas - 10 : 0, 10, q % 10].filter((x) => x > 0);
  return { d, q, r, n: d * q + r, pasos };
}
