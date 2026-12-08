import { h } from '../../core/dom.js';
import { visualNode } from '../../exercises/visual.js';
import { playFeedback } from '../../sounds/play-feedback.js';
import { feedbackBox } from './feedback-box.js';
import { progressMeter } from './progress-meter.js';
import { questionTypes } from './question-types.js';
import { whiteboard } from './whiteboard/whiteboard.js';

/**
 * Una pregunta: enunciado, campo de respuesta, corrección y botón Comprobar/Siguiente.
 * onChecked(resultado) se llama al comprobar; onContinue() al pulsar Siguiente.
 * board: si es true, añade debajo una pizarra nueva (desplegada) para hacer cuentas.
 * Devuelve { nodes, focus }.
 */
export function questionView({ q, index, total, t, onChecked, onContinue, board = false }) {
  const type = questionTypes[q.type];
  let value = null;
  let checked = false;

  const action = h('button', { class: 'btn btn--primary btn--block', type: 'button', disabled: true }, t.check);
  // Enter mantenido: el foco pasa al botón al comprobar y las repeticiones lo pulsarían, saltándose la corrección.
  action.addEventListener('keydown', (event) => { if (event.repeat) event.preventDefault(); });
  const feedback = h('div', { 'aria-live': 'polite' });

  const widget = type.render(q, {
    t,
    onChange: (next) => {
      if (checked) return;
      value = next;
      action.disabled = next == null;
    },
    onSubmit: () => {
      if (!action.disabled) action.click();
    },
  });

  action.addEventListener('click', () => {
    if (checked) return onContinue();
    checked = true;
    const ok = type.check(q, value);
    playFeedback(ok);
    onChecked({ questionId: q.id, correct: ok, given: type.givenText(q, value), prompt: q.prompt, answerText: type.answerText(q) });
    widget.lock();
    widget.reveal(ok, value);
    feedback.replaceChildren(feedbackBox(ok, q, type, t, value));
    action.textContent = index + 1 === total ? t.finish : t.next;
    action.focus();
  });

  const nodes = [
    progressMeter({ index, total, t }),
    h('div', { class: 'stack', style: { '--gap': '16px' } }, h('p', { class: 'question__prompt' }, q.prompt), q.visual ? visualNode(q.visual) : null, widget.el),
    feedback,
    action,
    board ? whiteboard() : null,
  ].filter(Boolean);
  return { nodes, focus: widget.focus };
}
