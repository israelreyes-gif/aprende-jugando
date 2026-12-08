import { pick } from '../../../../../core/random.js';
import { numberQ } from '../../../../../exercises/make/number.js';

// Recipientes de su libro: vaso 250 ml, lata 330 ml, tupper 900 ml.
const CASOS = [
  { txt: '1 tupper de 900 ml', ml: 900 }, { txt: '1 vaso de 250 ml', ml: 250 }, { txt: '2 vasos de 250 ml', ml: 500 },
  { txt: '3 vasos de 250 ml', ml: 750 }, { txt: '1 lata de 330 ml', ml: 330 }, { txt: '2 latas de 330 ml', ml: 660 },
  { txt: '3 latas de 330 ml', ml: 990 },
];

/** ¿Cuántos ml faltan para llegar a 1 litro? */
export function faltaLitro() {
  const c = pick(CASOS);
  return numberQ(`Has echado ${c.txt} en una jarra. ¿Cuántos ml faltan para llegar a 1 l?`, 1000 - c.ml, `1 l = 1.000 ml. 1.000 − ${c.ml} = ${1000 - c.ml} ml.`);
}
