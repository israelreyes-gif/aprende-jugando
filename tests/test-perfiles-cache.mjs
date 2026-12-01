// GET /auth/profiles: caché de unos segundos que se borra con cualquier escritura.
import assert from 'node:assert/strict';
import worker from '../worker/worker.js';
import { makeD1 } from './d1-shim.js';
import { createSession } from '../worker/auth-sessions.js';
import { readProfilesCache, storeProfilesCache, invalidateProfilesCache } from '../worker/profiles-cache.js';
let n = 0; const ok = (m) => { n++; console.log('  ✓', m); };

// Caducidad
const A = {}, B = {}; invalidateProfilesCache();
storeProfilesCache(A, [1], 1000); assert.deepEqual(readProfilesCache(A, 1000 + 29_999), [1]); assert.equal(readProfilesCache(A, 1000 + 30_000), null); assert.equal(readProfilesCache(B, 1000), null, 'otra base de datos no la comparte');
invalidateProfilesCache(); assert.equal(readProfilesCache(A, 1000), null); ok('dura 30 segundos, no se comparte entre bases de datos y se puede borrar');

// Con el Worker
const real = makeD1(new URL('../worker/schema.sql', import.meta.url).pathname); let queries = 0;
const db = { prepare: (sql) => { queries++; return real.prepare(sql); }, batch: (...a) => real.batch(...a) };
real.sqlite.exec(`INSERT INTO profiles (id,name,avatar_color) VALUES ('p1','Alex','#fff')`);
const env = { DB: db, API_KEY: 'k' }; const token = await createSession(real, 'parent'); // los padres pasan las comprobaciones de plausibilidad del perfil
const list = async () => (await (await worker.fetch(new Request('http://w/auth/profiles', { headers: { 'X-Api-Key': 'k' } }), env, {})).json());
const post = (path, body) => worker.fetch(new Request(`http://w${path}`, { method: 'POST', headers: { 'X-Api-Key': 'k', 'X-Session': token, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), env, {});
invalidateProfilesCache();
let first = await list(); const afterFirst = queries; assert.ok(afterFirst >= 6, 'la primera lectura consulta las tablas'); assert.equal(first[0].points_total, 0);
assert.deepEqual(await list(), first); assert.equal(queries, afterFirst, 'la segunda lectura sale de la caché y no toca la base de datos'); ok('segunda lectura seguida: sin consultas');

const r1 = await post('/api/study_progress', { id: 's1', profile_id: 'p1', course_id: '4-primaria', subject_id: 'mates', topic_id: 't', completed_at: new Date().toISOString() }); assert.equal(r1.status, 201);
const after = await list(); assert.ok(after[0].points_total > 0, 'tras guardar, los puntos ya cuentan'); assert.ok(queries > afterFirst); ok('al guardar algo (POST) la caché se borra y los puntos nuevos se ven al momento');
const q2 = queries; await list(); assert.equal(queries, q2);
const parent = token;
const patch = await worker.fetch(new Request('http://w/api/profiles?id=eq.p1', { method: 'PATCH', headers: { 'X-Api-Key': 'k', 'X-Session': parent, 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Ana' }) }), env, {}); assert.equal(patch.status, 200);
assert.equal((await list())[0].name, 'Ana'); ok('cambiar un perfil (PATCH) también la invalida');
console.log(`\n${n} comprobaciones OK`);
