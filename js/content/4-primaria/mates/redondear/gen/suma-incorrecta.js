import { rnd, shuffle } from '../../../../../core/random.js';
import { fmt } from '../../../../../shared/number-format.js';
import { choiceQ } from '../../../../../exercises/make/choice.js';

const suma = (a, b, total) => `${fmt(a)} + ${fmt(b)} = ${fmt(total)}`;

/** Sin hacer la cuenta exacta, encontrar la suma incorrecta (se estima redondeando). */
export function sumaIncorrecta() {
  const sumas = [0, 1, 2].map(() => {
    const a = rnd(120, 890);
    const b = rnd(120, 890);
    return { a, b, total: a + b };
  });
  const mal = rnd(0, 2);
  const error = rnd(3, 4) * 100;
  const signo = (total) => (total - error < 100 || Math.random() < 0.5 ? 1 : -1);
  const texto = sumas.map((s, i) => suma(s.a, s.b, i === mal ? s.total + signo(s.total) * error : s.total));
  const right = texto[mal];
  const bien = sumas[mal];
  return choiceQ(
    'Sin hacer la cuenta exacta, ¿cuál de estas sumas está mal?',
    right,
    shuffle(texto.filter((_, i) => i !== mal)),
    `Redondea: ${Math.round(bien.a / 100) * 100} + ${Math.round(bien.b / 100) * 100} = ${Math.round(bien.a / 100) * 100 + Math.round(bien.b / 100) * 100}. El resultado correcto es ${fmt(bien.total)}, que se parece a esa estimación, no ${right.split('= ')[1]}.`,
  );
}
