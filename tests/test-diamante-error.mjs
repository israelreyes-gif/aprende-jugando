import assert from 'node:assert/strict';
import { shieldErrorText } from '../js/features/reto/diamonds/shield-error-text.js';

const e = (status, message, extra = {}) => Object.assign(new Error(message), { status, ...extra });
assert.match(shieldErrorText(new TypeError('Failed to fetch')), /conexión/);
assert.match(shieldErrorText(e(0, 'x')), /conexión/);
assert.match(shieldErrorText(e(401, 'Sesión no válida', { code: 'auth' })), /sesión ha caducado/);
assert.match(shieldErrorText(e(409, 'Conflicto')), /ya tiene un diamante.*409/);
assert.match(shieldErrorText(e(429, 'x')), /Demasiados intentos.*429/);
assert.match(shieldErrorText(e(500, 'Error interno')), /servidor.*500/);
assert.equal(shieldErrorText(e(400, 'Un diamante solo salva el día de ayer')), 'Un diamante solo salva el día de ayer. (error 400)');
assert.equal(shieldErrorText(e(400, '')), 'No se ha podido guardar. (error 400)');
console.log('✓ aviso del diamante: dice la causa (conexión, sesión, conflicto, límite, servidor y reglas del Worker)');
