// El mismo tema puede existir en dos cursos: lo estudiado, liberado y practicado en uno no cuenta en el otro.
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import parentWorker from './parent-worker.js';
import { makeD1 } from './d1-shim.js';
const { window } = new JSDOM('<!doctype html><body></body>', { url: 'https://yo.github.io/aprende/' });
Object.assign(globalThis, { window, document: window.document, location: window.location, localStorage: window.localStorage, sessionStorage: window.sessionStorage });
const { setSession } = await import('../js/core/api/session-store.js'); setSession('parent', 'test');
const db = makeD1(new URL('../worker/schema.sql', import.meta.url).pathname); const env = { DB: db, API_KEY: 'k' };
globalThis.fetch = (url, init = {}) => parentWorker.fetch(new Request(url, init), env, { waitUntil() {} });
const { setConnection } = await import('../js/core/api.js'); setConnection('https://w.example', 'k');
db.sqlite.exec(`INSERT INTO profiles (id,name,avatar_color) VALUES ('p','P','#000')`);
let n = 0; const ok = (m) => { n++; console.log('  ✓', m); };

const { buildProgress } = await import('../js/features/subjects/subject-progress.js');
const topics = [{ id: 'food' }];
const row = (course_id) => ({ course_id, subject_id: 'ingles', topic_id: 'food' });
const session = (course_id) => ({ course_id, subject_id: 'ingles', topic_id: 'food', right: 8, total: 8, finished_at: '2026-11-01T10:00:00Z' });
let p = buildProgress(topics, [row('1-primaria')], [session('1-primaria')], [row('1-primaria')], '4-primaria');
assert.equal(p.studied.has('food'), false); assert.equal(p.released.has('food'), false); assert.equal(p.best.get('food') ?? null, null);
p = buildProgress(topics, [row('1-primaria')], [], [row('1-primaria')], '1-primaria'); assert.equal(p.studied.has('food'), true); assert.equal(p.released.has('food'), true);
ok('lista de temas: lo de otro curso con el mismo tema no aparece como estudiado, liberado ni practicado');

const { setReleased } = await import('../js/data/release.repo.js'); const { isTopicReleased } = await import('../js/features/subjects/topic-access.js');
await setReleased({ profileId: 'p', courseId: '1-primaria', subjectId: 'ingles', topicId: 'food' }, true);
assert.equal(await isTopicReleased('p', '1-primaria', 'ingles', 'food'), true); assert.equal(await isTopicReleased('p', '4-primaria', 'ingles', 'food'), false);
ok('acceso al tema: liberarlo en un curso no lo abre en el otro');
console.log(`\n${n} comprobaciones OK`);
