// Face ID: pedir desafíos para entrar (ruta pública) tiene límite por IP y un abuso no expulsa los desafíos de otros.
import assert from 'node:assert/strict';
import worker from '../worker/worker.js';
import { makeD1 } from './d1-shim.js';
import { assertChallengeRate, MAX_CHALLENGES_PER_MINUTE } from '../worker/challenge-rate-limit.js';
import { useChallenge } from '../worker/passkey-store.js';
let n = 0; const ok = (m) => { n++; console.log('  ✓', m); };

const db = makeD1(new URL('../worker/schema.sql', import.meta.url).pathname); const env = { DB: db, API_KEY: 'k', ALLOWED_ORIGIN: 'https://yo.github.io' };
const challenge = async (ip) => worker.fetch(new Request('http://w/auth/passkey-challenge', { method: 'POST', headers: { 'X-Api-Key': 'k', 'Content-Type': 'application/json', ...(ip ? { 'CF-Connecting-IP': ip } : {}) }, body: JSON.stringify({ kind: 'login' }) }), env, { waitUntil() {} });
const tried = async (ip, now) => { try { await assertChallengeRate(db, new Request('http://w/', { headers: ip ? { 'CF-Connecting-IP': ip } : {} }), now); return 200; } catch (e) { return e.status; } };
const T = Date.UTC(2026, 11, 1, 20, 0);

for (let i = 0; i < MAX_CHALLENGES_PER_MINUTE; i++) assert.equal(await tried('1.1.1.1', T + i), 200);
assert.equal(await tried('1.1.1.1', T + 50), 429); assert.equal(await tried('2.2.2.2', T), 200); ok('una IP puede pedir 10 por minuto; otra IP no se ve afectada');
assert.equal(await tried('1.1.1.1', T + 60_000), 200); ok('al minuto siguiente puede volver a pedir');
for (let i = 0; i < 50; i++) assert.equal(await tried(null, T), 200); ok('sin cabecera de IP (pruebas locales) no limita');
const stored = db.sqlite.prepare("SELECT tag FROM alert_cooldown WHERE tag LIKE 'pkc:%'").all().map((r) => r.tag).join(' '); assert.ok(!stored.includes('1.1.1.1') && !stored.includes('2.2.2.2')); ok('no se guarda la IP, solo un resumen');
await tried('1.1.1.1', T + 30 * 60_000); assert.ok(db.sqlite.prepare("SELECT COUNT(*) c FROM alert_cooldown WHERE tag LIKE 'pkc:%'").get().c <= 2); ok('las filas viejas se limpian solas');

// Con el Worker: un abuso desde una IP no expulsa el desafío de otra persona
db.sqlite.exec('DELETE FROM alert_cooldown');
const mine = await (await challenge('9.9.9.9')).json(); assert.ok(mine.challenge);
let blocked = 0; for (let i = 0; i < 300; i++) { const r = await challenge('6.6.6.6'); if (r.status === 429) blocked++; }
assert.equal(blocked, 300 - MAX_CHALLENGES_PER_MINUTE);
assert.equal(await useChallenge(db, mine.challenge, 'login'), true); ok('Worker: 300 peticiones seguidas de una IP solo crean 10 desafíos y el de otra persona sigue valiendo');
console.log(`\n${n} comprobaciones OK`);
