import { h } from '../../core/dom.js';

/** Campo de texto común a las preguntas de respuesta escrita (número y texto). */
/** inputmode: texto fijo o función de la pregunta (el teclado numérico del iPhone no tiene el signo menos). */
export function textInputRender({ inputmode, parse }) {
  return (q, { t, onChange, onSubmit }) => {
    const input = h('input', {
      class: 'input', type: 'text', inputmode: typeof inputmode === 'function' ? inputmode(q) : inputmode, autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false',
      placeholder: t.yourAnswer, 'aria-label': q.prompt,
      onInput: () => onChange(parse(input.value)),
      onKeydown: (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          if (!event.repeat) onSubmit(); // Enter mantenido: no repite la acción
        }
      },
    });
    return {
      el: input,
      focus: () => input.focus(),
      lock: () => (input.disabled = true),
      reveal: (isCorrect) => input.classList.add(isCorrect ? 'input--correct' : 'input--wrong'),
    };
  };
}
