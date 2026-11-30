// Red de seguridad del navegador: qué se avisa, ruta /client-error del Worker, envío desde la app y manejador global.
import assert from 'node:assert/strict';
import { createDecipheriv, createECDH, hkdfSync, webcrypto } from 'node:crypto';
import { JSDOM } from 'jsdom';
import { toBase64Url } from '../worker/push-base64url.js';
import worker from '../worker/worker.js';
import { makeD1 } from './d1-shim.js';
import { createSession } from '../worker/auth-sessions.js';
let n = 0; const ok = (m) => { n++; console.log('  ✓', m); };
function decrypt(body, uaPrivB64, uaPubB64, authB64) {
  const salt = body.subarray(0, 16); const idlen = body[20]; const asPub = body.subarray(21, 21 + idlen); const cipher = body.subarray(21 + idlen);
  const ecdh = createECDH('prime256v1'); ecdh.setPrivateKey(Buffer.from(uaPrivB64, 'base64url')); const shared = ecdh.computeSecret(asPub);
  const ikm = hkdfSync('sha256', shared, Buffer.from(authB64, 'base64url'), Buffer.concat([Buffer.from('WebPush: info\0'), Buffer.from(uaPubB64, 'base64url'), asPub]), 32);
  const cek = hkdfSync('sha256', Buffer.from(ikm), salt, Buffer.from('Content-Encoding: aes128gcm\0'), 16);
  const nonce = hkdfSync('sha256', Buffer.from(ikm), salt, Buffer.from('Content-Encoding: nonce\0'), 12);
  const d = createDecipheriv('aes-128-gcm', Buffer.from(cek), Buffer.from(nonce)); d.setAuthTag(cipher.subarray(-16));
  const plain = Buffer.concat([d.update(cipher.subarray(0, -16)), d.final()]); return plain.subarray(0, plain.lastIndexOf(2)).toString();
}
const kp = await webcrypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const vPub = toBase64Url(new Uint8Array(await webcrypto.subtle.exportKey('raw', kp.publicKey))); const vPriv = (await webcrypto.subtle.exportKey('jwk', kp.privateKey)).d;
const vapid = { VAPID_PUBLIC_KEY: vPub, VAPID_PRIVATE_KEY: vPriv, PUSH_ALLOWED_HOSTS: 'push.example,w.example,localhost', VAPID_SUBJECT: 'https://yo.github.io/app/' };
const db = makeD1(new URL('../worker/schema.sql', import.meta.url).pathname);
db.sqlite.exec(`INSERT INTO profiles (id,name,avatar_color) VALUES ('p1','Alex','#fff')`);
const keys = {}; const ins = db.sqlite.prepare('INSERT INTO push_devices (id,kind,profile_id,endpoint,p256dh,auth) VALUES (?,?,?,?,?,?)');
for (const [id, kind, pid] of [['c1', 'child', 'p1'], ['m1', 'parent', null]]) { const e = createECDH('prime256v1'); e.generateKeys(); keys[id] = { priv: e.getPrivateKey().toString('base64url'), pub: e.getPublicKey().toString('base64url'), auth: 'BTBZMqHH6r4Tts7J_aSIgg' }; ins.run(id, kind, pid, `https://push.example/${id}`, keys[id].pub, keys[id].auth); }
const token = await createSession(db, 'p1'); const env = { DB: db, API_KEY: 'k', ...vapid };

// --- Qué se avisa y cómo se nombra la pantalla ---
const { screenOf } = await import('../js/core/error-report/screen-of.js'); const { shouldReport } = await import('../js/core/error-report/should-report.js');
assert.equal(screenOf('#/p/ana-lopez/c/4-primaria/reto'), '/p/:id/c/:id/reto'); assert.equal(screenOf('#/parents/ana-lopez/stats/4-primaria/mates'), '/parents/:id/stats/:id/:id'); assert.equal(screenOf(''), '/'); assert.equal(screenOf('#/'), '/');
assert.ok(!screenOf('#/p/ana-lopez/edit').includes('ana')); ok('la pantalla se manda sin ids de personas');
assert.equal(shouldReport(new TypeError("Cannot read properties of undefined (reading 'x')")), true); assert.equal(shouldReport('algo raro'), true);
assert.equal(shouldReport(Object.assign(new Error('x'), { status: 500 })), false); assert.equal(shouldReport(Object.assign(new Error('x'), { code: 'auth' })), false);
assert.equal(shouldReport(new TypeError('Load failed')), false); assert.equal(shouldReport(new TypeError('Failed to fetch')), false); assert.equal(shouldReport('ResizeObserver loop completed'), false); assert.equal(shouldReport(null), false); ok('no se avisa de errores del servidor, de la sesión, de red ni del ruido conocido');

// --- Worker ---
const sent = []; globalThis.fetch = async (url, init) => { sent.push({ url, body: Buffer.from(init.body) }); return new Response('', { status: 201 }); };
const post = async (body, headers = {}, e = env) => { const pending = []; const res = await worker.fetch(new Request('https://w.example/client-error', { method: 'POST', headers: { 'X-Api-Key': 'k', 'X-Session': token, 'Content-Type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) }), e, { waitUntil: (p) => pending.push(p) }); await Promise.all(pending); return res; };
let res = await post({ screen: '/p/:id/c/:id/reto', message: "TypeError: Cannot read properties of undefined (reading 'x')" });
assert.equal(res.status, 200); assert.deepEqual(sent.map((s) => s.url), ['https://push.example/m1']);
const msg = JSON.parse(decrypt(sent[0].body, keys.m1.priv, keys.m1.pub, keys.m1.auth)); assert.equal(msg.title, 'Error en la app'); assert.equal(msg.body, "Navegador · /p/:id/c/:id/reto · TypeError: Cannot read properties of undefined (reading 'x')");
assert.ok(!JSON.stringify(msg).includes(vPriv)); ok('un fallo del navegador avisa a los padres (y no al móvil del niño)');
sent.length = 0; await post({ screen: '/otra', message: 'otro distinto' }); await post({ screen: '/otra', message: 'y otro' }); assert.equal(sent.length, 0); ok('enfriamiento: otros fallos en los 15 minutos siguientes no vuelven a avisar');
db.sqlite.exec('DELETE FROM alert_cooldown'); sent.length = 0;
await post({ screen: 'x'.repeat(500), message: 'y'.repeat(900) }); const long = JSON.parse(decrypt(sent[0].body, keys.m1.priv, keys.m1.pub, keys.m1.auth)); assert.ok(long.body.length <= 300); ok('los textos largos se recortan');
assert.equal((await post({ screen: 'a', message: 'b' }, { 'X-Session': 'mala' })).status, 401); assert.equal((await post({}, { 'X-Api-Key': 'mala' })).status, 401); assert.equal((await post('{no json')).status, 400);
res = await worker.fetch(new Request('https://w.example/client-error', { headers: { 'X-Api-Key': 'k', 'X-Session': token } }), env, {}); assert.equal(res.status, 405); ok('sin sesión válida o clave: 401; cuerpo roto: 400; otro método: 405');
db.sqlite.exec('DELETE FROM alert_cooldown'); sent.length = 0; assert.equal((await post({ screen: 'a', message: 'b' }, {}, { DB: db, API_KEY: 'k' })).status, 200); assert.equal(sent.length, 0); ok('sin claves de avisos, el Worker responde igual');

// --- Envío desde la app ---
const { window } = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', { url: 'https://yo.github.io/aprende/#/p/ana-lopez/c/4-primaria/reto', pretendToBeVisual: true });
Object.assign(globalThis, { window, document: window.document, location: window.location, localStorage: window.localStorage, sessionStorage: window.sessionStorage });
const calls = []; globalThis.fetch = async (url, init) => { calls.push({ url, init }); return new Response('{}', { status: 200 }); };
const { setConnection } = await import('../js/core/api.js'); const { setSession } = await import('../js/core/api/session-store.js');
const { reportClientError } = await import('../js/core/error-report/send-report.js');
setConnection('https://w.example', 'k'); reportClientError(new Error('sin sesión')); assert.equal(calls.length, 0, 'sin sesión no manda nada');
setSession('ana-lopez', 'tok123'); reportClientError(new TypeError('falla 1'));
assert.equal(calls.length, 1); assert.equal(calls[0].url, 'https://w.example/client-error'); assert.equal(calls[0].init.headers['X-Session'], 'tok123');
const sentBody = JSON.parse(calls[0].init.body); assert.deepEqual(sentBody, { screen: '/p/:id/c/:id/reto', message: 'TypeError: falla 1' }); assert.ok(!calls[0].init.body.includes('ana-lopez'));
reportClientError(new TypeError('falla 1')); assert.equal(calls.length, 1, 'el mismo fallo no se repite');
reportClientError(Object.assign(new Error('http'), { status: 500 })); assert.equal(calls.length, 1, 'errores del servidor no');
reportClientError(new TypeError('falla 2')); reportClientError(new TypeError('falla 3')); reportClientError(new TypeError('falla 4')); assert.equal(calls.length, 3, 'máximo 3 por visita'); ok('app: manda el fallo con la pantalla sin ids, sin repetir y con tope de 3');
globalThis.fetch = async () => { throw new TypeError('sin red'); }; assert.doesNotThrow(() => reportClientError(new Error('x'))); ok('app: si el aviso no sale, no pasa nada');

// --- Manejador global ---
const { installErrorHandler } = await import('../js/core/error-report/install-error-handler.js'); const { route, start } = await import('../js/core/router.js');
window.scrollTo = () => {}; location.hash = '#/'; route('/', async () => document.createElement('div')); await start(document.getElementById('app'));
installErrorHandler(); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rejection = (reason) => { const e = new window.Event('unhandledrejection'); e.reason = reason; window.dispatchEvent(e); };
rejection(Object.assign(new Error('http'), { status: 500 })); await sleep(50); assert.equal(document.querySelector('.modal'), null, 'un error de servidor no abre la ventana');
rejection(new TypeError('boom')); await sleep(50);
assert.match(document.querySelector('.modal').textContent, /Algo ha fallado/); assert.match(document.querySelector('.modal').textContent, /Ir al inicio/);
rejection(new TypeError('boom 2')); await sleep(50); assert.equal(document.querySelectorAll('.modal').length, 1, 'no se apilan ventanas');
[...document.querySelectorAll('.modal .btn')][0].click(); await sleep(50); assert.equal(document.querySelector('.modal'), null); assert.equal(location.hash, '#/'); ok('manejador global: ventana amable, sin apilarse, y vuelve al inicio');
window.dispatchEvent(Object.assign(new window.Event('error'), { error: new Error('desde un evento') })); await sleep(50); assert.ok(document.querySelector('.modal')); ok('manejador global: también captura errores normales (window.onerror)');
console.log(`\n${n} comprobaciones OK`);
