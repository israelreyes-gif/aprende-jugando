import { pick } from '../../../../../core/random.js';
import { choiceQ } from '../../../../../exercises/make/choice.js';

// Las cuatro primeras frases son de su libro (ficha «6 – Capacidad»); las demás salen de las mismas equivalencias.
const FRASES = [
  { t: 'En un vaso caben 250 ml.', ok: true },
  { t: 'En una botella de 2 l caben 8 vasos de agua de 250 ml.', ok: true },
  { t: '1 l equivale a 10 ml.', ok: false, why: '1 l equivale a 1.000 ml.' },
  { t: '100 cl equivalen a 1 l.', ok: true },
  { t: '1 l equivale a 1.000 ml.', ok: true },
  { t: '1 cl equivale a 10 ml.', ok: true },
  { t: '1 l equivale a 10 cl.', ok: false, why: '1 l equivale a 100 cl.' },
  { t: '1 cl equivale a 100 ml.', ok: false, why: '1 cl equivale a 10 ml.' },
];

/** Cierto o falso. */
export function ciertoFalso() {
  const f = pick(FRASES);
  const right = f.ok ? 'Cierto' : 'Falso';
  return choiceQ(f.t, right, [f.ok ? 'Falso' : 'Cierto'], f.ok ? `Es cierto: ${f.t}` : `Es falso. ${f.why}`);
}
