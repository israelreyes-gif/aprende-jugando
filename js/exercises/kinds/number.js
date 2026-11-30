import { toNum } from '../../shared/answer-parse.js';
import { numberLabel } from './number-label.js';
import { textInputRender } from './text-input.js';

// Pregunta numérica: { id, type: 'number', prompt, answer: 56, explain, thousands?: true }
// Acepta "223.348" y "223348" (puntos de miles), "3,5" y "3.5" (decimales) y negativos ("-4"); ver answer-parse.js.
// thousands: true muestra la respuesta con puntos de miles (no usar en años).
export const number = {
  render: textInputRender({
    inputmode: (q) => (q.answer < 0 ? 'text' : 'decimal'), // con respuesta negativa hace falta el teclado normal, que tiene el signo menos
    parse: (raw) => {
      const n = toNum(raw);
      return Number.isNaN(n) ? null : n;
    },
  }),
  check: (q, value) => typeof value === 'number' && Math.abs(value - q.answer) < 1e-9,
  answerText: (q) => numberLabel(q.answer, q.thousands),
  givenText: (q, value) => (value == null ? '' : String(value)),
};
