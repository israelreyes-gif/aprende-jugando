import { h } from '../../../core/dom.js';
import { icon } from '../../../shared/icons.js';
import { INITIAL_HEIGHT, canGrow, grownHeight, heightAfterTouch } from './board-size.js';
import { PENS, createDrawing } from './draw-engine.js';

/**
 * Pizarra para hacer cuentas a mano (dedo o lápiz). Empieza desplegada y no guarda nada:
 * cada pregunta crea una nueva. Devuelve el elemento a insertar en la pantalla.
 */
export function whiteboard() {
  const canvas = h('canvas', { class: 'board__canvas', role: 'img', 'aria-label': 'Pizarra para escribir y hacer cuentas' });
  // El contexto se pide al primer toque, no al crear la pizarra (así una pregunta que no se dibuja no gasta nada).
  let ctx = null;
  let engine = null;
  let pen = PENS[0].color;
  let eraserOn = false;
  const drawing = () => {
    if (!engine) {
      ctx = canvas.getContext('2d');
      engine = createDrawing(ctx);
      if (eraserOn) engine.setEraser(); else engine.setPen(pen);
    }
    return engine;
  };
  const hint = h('p', { class: 'board__hint', 'aria-hidden': 'true' }, 'Escribe aquí tus cuentas');
  const paper = h('div', { class: 'board__paper' }, canvas, hint);
  const more = h('button', { class: 'board__more', type: 'button' }, 'Más espacio');
  const area = h('div', { class: 'board__area' }, paper, more);
  let height = INITIAL_HEIGHT;
  const tools = [];

  const select = (btn, apply) => {
    for (const other of tools) other.setAttribute('aria-pressed', String(other === btn));
    apply();
  };
  const penButtons = PENS.map((option) => {
    const btn = h('button', { class: 'board__tool', type: 'button', 'aria-pressed': String(option === PENS[0]), 'aria-label': option.label },
      h('span', { class: 'board__dot', style: { background: option.color } }));
    btn.addEventListener('click', () => select(btn, () => { pen = option.color; eraserOn = false; engine?.setPen(option.color); }));
    return btn;
  });
  const eraser = h('button', { class: 'board__tool', type: 'button', 'aria-pressed': 'false', 'aria-label': 'Goma' }, icon('eraser', 20));
  eraser.addEventListener('click', () => select(eraser, () => { eraserOn = true; engine?.setEraser(); }));
  tools.push(...penButtons, eraser);

  const clearAll = h('button', { class: 'board__tool', type: 'button', 'aria-label': 'Borrar todo' }, icon('trash', 20));
  const toggle = h('button', { class: 'board__toggle', type: 'button', 'aria-expanded': 'true' }, 'Ocultar');
  const bar = h('div', { class: 'board__bar' }, h('span', { class: 'board__title' }, icon('edit', 18), 'Pizarra'), ...tools, clearAll, toggle);
  const root = h('section', { class: 'board', lang: 'es', 'aria-label': 'Pizarra' }, bar, area);

  let ratio = 1;
  function setHeight(next) {
    if (next === height) return;
    height = next;
    canvas.style.height = `${height}px`;
    more.hidden = !canGrow(height);
    fit();
  }
  function fit() {
    const box = canvas.getBoundingClientRect();
    if (!ctx || !box.width) return;
    const w = Math.round(box.width * (window.devicePixelRatio || 1));
    const hgt = Math.round(box.height * (window.devicePixelRatio || 1));
    if (canvas.width === w && canvas.height === hgt) return;
    const copy = canvas.width && canvas.height ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
    canvas.width = w;
    canvas.height = hgt;
    ratio = w / box.width;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (copy) ctx.putImageData(copy, 0, 0);
  }
  const point = (event) => {
    const box = canvas.getBoundingClientRect();
    return [event.clientX - box.left, event.clientY - box.top];
  };

  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    const d = drawing();
    fit();
    canvas.setPointerCapture?.(event.pointerId);
    hint.hidden = true;
    const [x, y] = point(event);
    setHeight(heightAfterTouch(height, y));
    d.start(x, y);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!engine?.isDrawing()) return;
    const [x, y] = point(event);
    setHeight(heightAfterTouch(height, y));
    engine.move(x, y);
  });
  for (const name of ['pointerup', 'pointercancel']) canvas.addEventListener(name, () => engine?.end());

  clearAll.addEventListener('click', () => {
    engine?.clear(canvas.width, canvas.height);
    hint.hidden = false;
    setHeight(INITIAL_HEIGHT);
  });
  more.addEventListener('click', () => setHeight(grownHeight(height)));
  toggle.addEventListener('click', () => {
    const open = area.hidden;
    area.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Ocultar' : 'Mostrar';
  });
  return root;
}
