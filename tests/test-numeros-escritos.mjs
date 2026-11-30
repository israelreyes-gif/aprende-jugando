// Números escritos por el niño: miles con punto, decimales con coma o punto, negativos.
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { toNum } from '../js/shared/answer-parse.js';
import { number } from '../js/exercises/kinds/number.js';
const { window } = new JSDOM('<!doctype html><body></body>'); Object.assign(globalThis, { window, document: window.document });
let n = 0; const ok = (m) => { n++; console.log('  ✓', m); };

for (const [raw, want] of [['223.348', 223348], ['223348', 223348], ['1.234.567', 1234567], ['12.500', 12500], ['1.500', 1500], ['2.000', 2000], ['1 000', 1000], ['1.234,5', 1234.5]]) assert.equal(toNum(raw), want, raw);
ok('miles con punto: "223.348", "1.234.567", "12.500", con espacios y con decimales a la coma');
for (const [raw, want] of [['3,5', 3.5], ['3.5', 3.5], ['0.5', 0.5], ['0,5', 0.5], ['12.50', 12.5], ['10.25', 10.25], ['.5', 0.5], ['0.500', 0.5]]) assert.equal(toNum(raw), want, raw);
ok('decimales: "3,5", "3.5", "0.5", "12.50" (un punto sin 3 cifras detrás es decimal)');
for (const [raw, want] of [['-4', -4], ['−4', -4], ['- 4', -4], ['-3,5', -3.5], ['-1.200', -1200]]) assert.equal(toNum(raw), want, raw);
ok('negativos: "-4", "−4" (signo tipográfico), "-3,5", "-1.200"');
for (const raw of ['', '   ', '-', 'abc', '1.2.3', '3,5,2', '1,2.3', null, undefined]) assert.ok(Number.isNaN(toNum(raw)), String(raw)); ok('vacío o sin sentido: NaN');

const q = (answer) => ({ type: 'number', prompt: 'p', answer });
assert.equal(number.check(q(3.5), toNum('3.5')), true); assert.equal(number.check(q(35), toNum('3.5')), false, '3.5 ya no vale por 35'); assert.equal(number.check(q(-4), toNum('-4')), true); assert.equal(number.check(q(4), toNum('-4')), false); ok('corrección: 3.5 no es 35 y -4 no es 4');
const input = (answer) => number.render(q(answer), { t: { yourAnswer: 'x' }, onChange() {}, onSubmit() {} }).el;
assert.equal(input(7).getAttribute('inputmode'), 'decimal'); assert.equal(input(-7).getAttribute('inputmode'), 'text'); ok('respuesta negativa: teclado normal (el numérico del iPhone no tiene el signo menos)');
console.log(`\n${n} comprobaciones OK`);
