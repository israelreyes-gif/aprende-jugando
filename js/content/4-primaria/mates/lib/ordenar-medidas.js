import { shuffle } from '../../../../core/random.js';
import { orderQ } from '../../../../exercises/make/order.js';

/**
 * Ordenar de menor a mayor medidas escritas en distintas unidades.
 * `pool`: [{ base, text }], con `base` = valor en la unidad más pequeña (todos distintos).
 */
export function ordenarMedidas(prompt, pool, n = 4) {
  const elegidas = shuffle(pool).slice(0, n).sort((a, b) => a.base - b.base);
  const textos = elegidas.map((m) => m.text);
  return orderQ(prompt, textos, `${textos.join(' < ')}.`);
}
