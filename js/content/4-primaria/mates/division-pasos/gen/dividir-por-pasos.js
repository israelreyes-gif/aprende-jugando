import { multiQ } from '../../../../../exercises/make/multi.js';
import { repartoPorPartes } from '../../lib/reparto.js';

/** Dividir por partes y dar cociente y resto. */
export function dividirPorPasos() {
  const { d, n, q, r, pasos } = repartoPorPartes();
  let resto = n;
  const lineas = pasos.map((p) => {
    const antes = resto;
    resto -= d * p;
    return `${antes} − ${d} × ${p} = ${resto}`;
  });
  return multiQ(
    `Divide ${n} : ${d} repartiendo por partes (a cada uno ${pasos.join(', ')}).`,
    [
      { label: 'Cociente', answer: q },
      { label: 'Resto', answer: r },
    ],
    `${lineas.join('. ')}. Cociente: ${pasos.join(' + ')} = ${q}. Resto: ${r}.`,
  );
}
