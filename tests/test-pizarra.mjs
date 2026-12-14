import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><body></body>', { url: 'https://x.github.io/a/', pretendToBeVisual: true });
Object.assign(globalThis, { window: dom.window, document: dom.window.document });
dom.window.HTMLCanvasElement.prototype.getContext = () => null;
const { texts } = await import('../js/shared/i18n.js');
const { createDrawing, PENS } = await import('../js/features/practice/whiteboard/draw-engine.js');
const { whiteboard } = await import('../js/features/practice/whiteboard/whiteboard.js');
const { questionView } = await import('../js/features/practice/question-view.js');
let n = 0; const ok = (m) => { n++; console.log('  ✓', m); };

// Motor: lápiz, goma y borrar con un contexto de mentira
const calls = [];
const ctx = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (...a) => calls.push([k, ...a])), set: (t, k, v) => { t[k] = v; return true; } });
const d = createDrawing(ctx);
d.move(5, 5); assert.equal(calls.filter((c) => c[0] === 'stroke').length, 0); ok('motor: mover sin pulsar no dibuja');
d.start(1, 1); assert.ok(d.isDrawing()); d.move(10, 10); assert.equal(calls.filter((c) => c[0] === 'stroke').length, 1);
assert.equal(ctx.strokeStyle, PENS[0].color); assert.equal(ctx.globalCompositeOperation, 'source-over');
d.end(); assert.ok(!d.isDrawing()); ok('motor: trazo con el lápiz negro');
d.setPen(PENS[2].color); d.start(0, 0); d.move(3, 3); assert.equal(ctx.strokeStyle, PENS[2].color); d.end(); ok('motor: cambia de color');
d.setEraser(); d.start(0, 0); assert.equal(ctx.globalCompositeOperation, 'destination-out'); assert.ok(d.isErasing());
d.end(); d.setPen(PENS[1].color); assert.ok(!d.isErasing()); ok('motor: goma y vuelta al lápiz');
d.clear(100, 50); assert.ok(calls.some((c) => c[0] === 'clearRect' && c[3] === 100 && c[4] === 50)); ok('motor: borrar todo');

// Tamaño
const S = await import('../js/features/practice/whiteboard/board-size.js');
assert.equal(S.heightAfterTouch(180, 100), 180); assert.equal(S.heightAfterTouch(180, 160), 330); ok('tamaño: crece solo al escribir cerca del borde de abajo');
assert.equal(S.grownHeight(800), 900); assert.equal(S.grownHeight(900), 900); assert.equal(S.heightAfterTouch(900, 899), 900); assert.ok(!S.canGrow(900)); assert.ok(S.canGrow(750)); ok('tamaño: nunca pasa del máximo');

// Panel
const b = whiteboard(); document.body.replaceChildren(b);
const area = b.querySelector('.board__area'); const toggle = b.querySelector('.board__toggle');
assert.ok(!area.hidden && toggle.getAttribute('aria-expanded') === 'true'); ok('panel: empieza desplegado');
const canvas = b.querySelector('canvas'); const more = b.querySelector('.board__more');
more.click(); assert.equal(canvas.style.height, '330px'); more.click(); more.click(); more.click(); more.click(); more.click(); more.click(); assert.equal(canvas.style.height, '900px'); assert.ok(more.hidden);
b.querySelector('[aria-label="Borrar todo"]').click(); assert.equal(canvas.style.height, '180px'); assert.ok(!more.hidden); ok('panel: «Más espacio» agranda hasta el máximo y «Borrar todo» vuelve al tamaño inicial');
toggle.click(); assert.ok(area.hidden && toggle.textContent === 'Mostrar'); toggle.click(); assert.ok(!area.hidden && toggle.textContent === 'Ocultar'); ok('panel: se oculta y se muestra');
const tools = [...b.querySelectorAll('.board__tool')]; assert.equal(tools.length, 5);
tools[1].click(); assert.equal(tools[1].getAttribute('aria-pressed'), 'true'); assert.equal(tools[0].getAttribute('aria-pressed'), 'false'); ok('panel: el lápiz elegido queda marcado');
assert.equal(whiteboard().querySelector('.board__tool[aria-pressed="true"]').getAttribute('aria-label'), 'Lápiz negro'); ok('panel: cada pregunta nueva empieza con el lápiz negro (no recuerda nada)');

// Pregunta con y sin pizarra
const q = { id: 'x', type: 'number', prompt: '2+2', answer: 4 };
const t = texts('es');
const common = { q, index: 0, total: 1, t, onChecked() {}, onContinue() {} };
let v = questionView({ ...common, board: true }); document.body.replaceChildren(...v.nodes);
assert.equal(document.querySelectorAll('.board').length, 1); assert.ok(!document.body.textContent.includes('null'));
assert.ok(document.body.lastElementChild.classList.contains('board')); ok('pregunta con board: pizarra al final, debajo de Comprobar');
v = questionView(common); document.body.replaceChildren(...v.nodes);
assert.equal(document.querySelectorAll('.board').length, 0); ok('pregunta sin board: igual que antes');
const { hasBoard } = await import('../js/features/practice/whiteboard/has-board.js');
for (const id of ['mates', 'lengua', 'sciences', 'sociales']) assert.equal(hasBoard(id), true, id);
assert.equal(hasBoard('ingles'), false); assert.equal(hasBoard('no-existe'), false); ok('pizarra por asignatura: sí en mates, lengua, sciences y sociales; no en inglés');
console.log(`\n${n} comprobaciones de la pizarra correctas`);
