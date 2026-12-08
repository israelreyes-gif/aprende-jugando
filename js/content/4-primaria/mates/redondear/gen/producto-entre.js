import { rnd } from '../../../../../core/random.js';
import { fmt } from '../../../../../shared/number-format.js';
import { choiceQ } from '../../../../../exercises/make/choice.js';

/**
 * Multiplicación con cifras tapadas por una mancha: entre qué números está el resultado.
 * 5▒ × 6 está entre 50 × 6 = 300 y 60 × 6 = 360 · 2▒▒ × 3 está entre 200 × 3 = 600 y 300 × 3 = 900.
 */
export function productoEntre() {
  const m = rnd(3, 9);
  const dos = Math.random() < 0.5;
  const t = rnd(2, 8);
  const paso = dos ? 10 : 100;
  const num = dos ? `${t}▒` : `${t}▒▒`;
  const baja = t * paso;
  const alta = (t + 1) * paso;
  const par = (a, b) => `${fmt(a * m)} y ${fmt(b * m)}`;
  const right = par(baja, alta);
  const wrong = [par(baja - paso, baja), par(alta, alta + paso), par(baja - paso, alta)];
  return choiceQ(
    `Una mancha tapa ${dos ? 'la última cifra' : 'las dos últimas cifras'}: ${num} × ${m}. ¿Entre qué dos números está el resultado?`,
    right,
    wrong,
    `${num} está entre ${baja} y ${alta}. ${baja} × ${m} = ${fmt(baja * m)} y ${alta} × ${m} = ${fmt(alta * m)}.`,
  );
}
