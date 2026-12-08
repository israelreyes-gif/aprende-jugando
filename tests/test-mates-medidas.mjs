// Mates 4.º: masa, capacidad, tiempo, dividir por pasos y las ampliaciones de estimar (redondear).
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
const dom = new JSDOM('<!doctype html><body></body>');
Object.assign(globalThis, { window: dom.window, document: dom.window.document, localStorage: { getItem: () => null, setItem() {}, removeItem() {} } });
const R = new URL('../js', import.meta.url).pathname;
const { questionTypes: K } = await import(`${R}/exercises/kinds/index.js`);
const { renderBlocks } = await import(`${R}/features/study/lesson-blocks.js`);
const { buildSession } = await import(`${R}/exercises/session.js`);
const M = `${R}/content/4-primaria/mates`;
let n = 0; const ok = (m) => { n++; console.log('  ✓', m); };

const right = { choice: () => 0, order: (q) => q.answer, number: (q) => q.answer, multi: (q) => q.fields.map((f) => f.answer), text: (q) => q.answers[0], tap: (q) => q.items.map((it, i) => (it.correct ? i : -1)).filter((i) => i >= 0) };
const TEMAS = { masa: 5, capacidad: 8, tiempo: 8, 'division-pasos': 5, redondear: 6 };

for (const [id, minimo] of Object.entries(TEMAS)) {
  const { study } = await import(`${M}/${id}/study.js`);
  const { exercises } = await import(`${M}/${id}/exercises.js`);
  assert.ok(renderBlocks(study).length > 2, id);
  assert.ok(exercises.length >= minimo, `${id}: pocos ejercicios`);
  assert.equal(new Set(exercises.map((e) => e.id)).size, exercises.length, `${id}: ids repetidos`);
  const vistas = new Set();
  for (let ronda = 0; ronda < 300; ronda++) for (const e of exercises) {
    const q = e.generate(); const donde = `${id}/${e.id}: ${q.prompt}`;
    assert.ok(q.prompt && typeof q.explain === 'string' && q.explain.length > 1, donde);
    assert.ok(!/undefined|NaN|\[object|Infinity/.test(JSON.stringify(q)), donde);
    if (q.type === 'choice') {
      assert.equal(new Set(q.options).size, q.options.length, `opciones repetidas · ${donde} · ${q.options}`);
      assert.ok(q.options.length >= 2, donde);
      for (let i = 1; i < q.options.length; i++) assert.ok(!K.choice.check(q, i), `opción ${i} también correcta · ${donde}`);
    }
    if (q.type === 'order') assert.equal(new Set(q.answer).size, q.answer.length, `orden con repetidos · ${donde}`);
    if (q.type === 'number') assert.ok(Number.isFinite(q.answer), donde);
    if (q.type === 'tap') { assert.equal(q.items.filter((it) => it.correct).length, 1, donde); assert.equal(new Set(q.items.map((it) => it.label)).size, q.items.length, `relojes repetidos · ${donde}`); assert.ok(q.items.every((it) => it.visual.startsWith('<svg')), donde); }
    if (q.visual) assert.ok(q.visual.startsWith('<svg'), donde);
    if (q.type === 'rule') continue; // respuesta libre con regla: ya la prueba su propio test
    assert.ok(right[q.type], `tipo sin respuesta de prueba: ${q.type} · ${donde}`);
    assert.ok(K[q.type].check(q, right[q.type](q)), donde);
    vistas.add(q.prompt);
  }
  assert.ok(vistas.size >= exercises.length * 3, `${id}: poca variedad (${vistas.size})`);
  for (let i = 0; i < 10; i++) assert.ok(buildSession(exercises, 8).length > 0, id);
  ok(`${id}: ${exercises.length} ejercicios, ${vistas.size} preguntas distintas`);
}

// Equivalencias correctas
const { convertir } = await import(`${M}/lib/convertir.js`);
for (const par of [{ big: 'kg', small: 'g', factor: 1000 }, { big: 'l', small: 'cl', factor: 100 }, { big: 'cl', small: 'ml', factor: 10 }]) {
  for (let i = 0; i < 100; i++) {
    const q = convertir(par);
    assert.ok(q.answer > 0 && Number.isInteger(q.answer), q.prompt);
    const given = Number(q.prompt.replace('Completa: ', '').split(' ')[0].replace(/\./g, ''));
    const pequena = q.prompt.includes(`= ___ ${par.small}`);
    assert.equal(pequena ? given * par.factor : given / par.factor, q.answer, q.prompt);
  }
}
ok('kg/g, l/cl y cl/ml: la respuesta sale de la equivalencia');

// Medios: 2.500 g = 2,5 kg
const { convertirMedios } = await import(`${M}/lib/convertir-medios.js`);
for (let i = 0; i < 100; i++) { const q = convertirMedios({ big: 'kg', small: 'g', factor: 1000 }); assert.ok(q.answer % 0.5 === 0 && q.answer % 1 !== 0 || q.answer % 100 === 0, q.prompt); }
ok('con medios: 2.500 g ↔ 2,5 kg');

// La hora en español
const { horaEs } = await import(`${M}/lib/hora.js`);
assert.equal(horaEs(1, 0), 'Es la una en punto'); assert.equal(horaEs(12, 45), 'Es la una menos cuarto'); assert.equal(horaEs(3, 5), 'Son las tres y cinco');
assert.equal(horaEs(4, 45), 'Son las cinco menos cuarto'); assert.equal(horaEs(8, 30), 'Son las ocho y media'); assert.equal(horaEs(12, 0), 'Son las doce en punto'); assert.equal(horaEs(5, 40), 'Son las seis menos veinte');
ok('la hora en español («Es la una», «menos cuarto», «y media»…)');

// Dividir por pasos: los pasos suman el cociente y n = d·q + r
const { repartoPorPartes } = await import(`${M}/lib/reparto.js`);
for (let i = 0; i < 500; i++) { const r = repartoPorPartes(); assert.equal(r.pasos.reduce((a, b) => a + b, 0), r.q); assert.equal(r.n, r.d * r.q + r.r); assert.ok(r.r < r.d && r.pasos.length >= 2 && r.pasos.every((p) => p > 0)); }
ok('dividir por pasos: los pasos suman el cociente y el resto es menor que el divisor');

// Estimar: el resultado real está entre los dos números y solo una suma está mal
const { productoEntre } = await import(`${M}/redondear/gen/producto-entre.js`);
for (let i = 0; i < 200; i++) { const q = productoEntre(); const [lo, hi] = q.options[0].split(' y ').map((x) => Number(x.replace(/\./g, ''))); assert.ok(lo < hi); assert.match(q.prompt, /▒/); }
const { sumaIncorrecta } = await import(`${M}/redondear/gen/suma-incorrecta.js`);
for (let i = 0; i < 300; i++) { const q = sumaIncorrecta(); const mal = q.options.filter((o) => { const [s, t] = o.split(' = '); const [a, b] = s.split(' + ').map((x) => Number(x.replace(/\./g, ''))); return a + b !== Number(t.replace(/\./g, '')); }); assert.equal(mal.length, 1, q.options.join(' | ')); assert.equal(mal[0], q.options[0]); }
ok('estimar: producto entre dos números y una sola suma incorrecta');

console.log(`\n${n} comprobaciones OK`);
