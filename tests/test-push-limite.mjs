// Límite de avisos a los padres: 20 por hora y perfil.
import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import { toBase64Url } from '../worker/push-base64url.js';
import worker from '../worker/worker.js';
import { makeD1 } from './d1-shim.js';
import { createSession } from '../worker/auth-sessions.js';
import { assertPushRate, MAX_PARENT_PUSH_PER_HOUR } from '../worker/push-rate-limit.js';
let n = 0; const ok = (m) => { n++; console.log('  ✓', m); };

const db = makeD1(new URL('../worker/schema.sql', import.meta.url).pathname);
const rows = () => db.sqlite.prepare("SELECT tag, skipped FROM alert_cooldown WHERE tag LIKE 'push:%' ORDER BY tag").all();
const tryOne = async (owner, target = 'parents', now) => { try { await assertPushRate(db, { owner }, target, now); return 200; } catch (e) { return e.status; } };
const T = Date.UTC(2026, 11, 1, 10, 30);

for (let i = 0; i < MAX_PARENT_PUSH_PER_HOUR; i++) assert.equal(await tryOne('ana', 'parents', T + i), 200);
assert.equal(await tryOne('ana', 'parents', T + 100), 429); assert.equal(await tryOne('ana', 'parents', T + 200), 429); ok('el aviso 21 en la misma hora se rechaza (429)');
assert.equal(await tryOne('luis', 'parents', T), 200); ok('el límite es por perfil');
assert.equal(await tryOne('parent', 'parents', T), 200); for (let i = 0; i < 40; i++) assert.equal(await tryOne('parent', 'parents', T), 200); ok('los padres no tienen límite');
for (let i = 0; i < 40; i++) assert.equal(await tryOne('ana', { profile_id: 'ana' }, T), 200); ok('los avisos al propio móvil del perfil no cuentan');
assert.equal(await tryOne('ana', 'parents', T + 60 * 60 * 1000), 200); ok('a la hora siguiente se puede de nuevo');
assert.ok(rows().length <= 4); assert.equal(await tryOne('ana', 'parents', T + 4 * 60 * 60 * 1000), 200); assert.ok(!rows().some((r) => r.tag.startsWith(`push:ana:${Math.floor(T / 3600000)}`)), 'las horas viejas se limpian'); ok('las filas de horas pasadas se limpian solas');
db.sqlite.exec('DROP TABLE alert_cooldown'); assert.equal(await tryOne('ana', 'parents', T), 200); ok('sin la tabla, no hay límite pero tampoco error');

// A través del Worker
const kp = await webcrypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const vapid = { VAPID_PUBLIC_KEY: toBase64Url(new Uint8Array(await webcrypto.subtle.exportKey('raw', kp.publicKey))), VAPID_PRIVATE_KEY: (await webcrypto.subtle.exportKey('jwk', kp.privateKey)).d, VAPID_SUBJECT: 'https://yo.github.io/app/' };
const db2 = makeD1(new URL('../worker/schema.sql', import.meta.url).pathname);
db2.sqlite.exec(`INSERT INTO profiles (id,name,avatar_color) VALUES ('ana','Ana','#fff')`);
const env = { DB: db2, API_KEY: 'k', ...vapid }; const child = await createSession(db2, 'ana'); const parent = await createSession(db2, 'parent');
const send = (token) => worker.fetch(new Request('http://w/push/send', { method: 'POST', headers: { 'X-Api-Key': 'k', 'X-Session': token, 'Content-Type': 'application/json' }, body: JSON.stringify({ target: 'parents', title: 't', body: 'b' }) }), env, {});
for (let i = 0; i < MAX_PARENT_PUSH_PER_HOUR; i++) assert.equal((await send(child)).status, 200);
const blocked = await send(child); assert.equal(blocked.status, 429); assert.match((await blocked.json()).error, /Demasiados avisos/);
assert.equal((await send(parent)).status, 200); ok('Worker: el perfil recibe 429 tras 20 avisos y los padres siguen pudiendo enviar');
console.log(`\n${n} comprobaciones OK`);
