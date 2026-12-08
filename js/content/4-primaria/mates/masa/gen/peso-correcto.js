import { pick } from '../../../../../core/random.js';
import { choiceQ } from '../../../../../exercises/make/choice.js';

// Los cuatro primeros son de su libro (ficha «5 – Peso»); los otros tres son sencillos y los añade Claude.
const OBJETOS = [
  { obj: 'un plátano', ok: '120 g', mal: '120 kg' },
  { obj: 'un saco de harina', ok: '1 kg', mal: '1 t' },
  { obj: 'un bote de mermelada', ok: '500 g', mal: '500 kg' },
  { obj: 'una camioneta', ok: '2 t', mal: '2 kg' },
  { obj: 'un lápiz', ok: '10 g', mal: '10 kg' },
  { obj: 'una persona adulta', ok: '70 kg', mal: '70 g' },
  { obj: 'un elefante', ok: '5 t', mal: '5 kg' },
];

/** ¿Cuál es el peso correcto? */
export function pesoCorrecto() {
  const o = pick(OBJETOS);
  return choiceQ(`¿Cuál es el peso correcto de ${o.obj}?`, o.ok, [o.mal], `${o.obj[0].toUpperCase()}${o.obj.slice(1)} pesa ${o.ok}.`);
}
