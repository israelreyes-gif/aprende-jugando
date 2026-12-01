// Estadísticas de un perfil: las cifras son del curso elegido; los puntos y la racha, del perfil entero.
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import parentWorker from './parent-worker.js';
import { makeD1 } from './d1-shim.js';
const { window } = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', { url: 'https://yo.github.io/aprende/', pretendToBeVisual: true });
Object.assign(globalThis, { window, document: window.document, location: window.location, localStorage: window.localStorage, sessionStorage: window.sessionStorage });
const { setSession } = await import('../js/core/api/session-store.js'); setSession('parent', 'test');
const db = makeD1(new URL('../worker/schema.sql', import.meta.url).pathname); const env = { DB: db, API_KEY: 'k' };
globalThis.fetch = (url, init = {}) => parentWorker.fetch(new Request(url, init), env, { waitUntil() {} });
const { setConnection } = await import('../js/core/api.js'); setConnection('https://w.example', 'k');
let n = 0; const ok = (m) => { n++; console.log('  ✓', m); };

db.sqlite.exec(`INSERT INTO profiles (id,name,avatar_color,course_id,gender) VALUES ('ana','Ana','#000','4-primaria','chica')`);
const when = new Date().toISOString();
const ses = db.sqlite.prepare('INSERT INTO practice_sessions (id,profile_id,course_id,subject_id,topic_id,total,correct,finished_at,kind) VALUES (?,?,?,?,?,?,?,?,?)');
ses.run('a1', 'ana', '4-primaria', 'ingles', 'to-be', 10, 9, when, 'practice'); // 90 %  (4.º)
ses.run('b1', 'ana', '1-primaria', 'ingles', 'to-be', 50, 5, when, 'practice'); //  10 %  (1.º, no debe contar en 4.º)
const rel = db.sqlite.prepare('INSERT INTO topic_release (id,profile_id,course_id,subject_id,topic_id) VALUES (?,?,?,?,?)');
rel.run('r1', 'ana', '4-primaria', 'ingles', 'to-be'); rel.run('r2', 'ana', '1-primaria', 'ingles', 'to-be');

const { childStatsScreen } = await import('../js/features/parents/child-stats.screen.js');
const chip = (root, label) => [...root.querySelectorAll('.stat-chip')].find((c) => c.querySelector('.stat-chip__label').textContent === label)?.querySelector('.stat-chip__value').textContent;
let root = await childStatsScreen({ pid: 'ana' });
assert.equal(chip(root, 'Preguntas hechas'), '10', 'solo las preguntas del curso elegido'); assert.equal(chip(root, 'Acierto medio'), '90%');
const eng = [...root.querySelectorAll('.stat-row')].find((r) => r.textContent.includes('Inglés')); assert.match(eng.textContent, /90%/);
assert.doesNotMatch(root.textContent, /Necesitan refuerzo[\s\S]*10% de aciertos/, 'el 10 % de otro curso no pide refuerzo en este');
ok('con actividad en dos cursos, las cifras son solo las del curso elegido');
assert.ok(chip(root, 'Días de racha') !== undefined); ok('la racha sigue siendo del perfil');

// El 1.º de Ana: ahora sí sale su 10 %, con el título de su curso
db.sqlite.exec(`UPDATE profiles SET course_id='1-primaria' WHERE id='ana'`);
const { clearMemoryCache } = await import('../js/core/api/memory-cache.js'); clearMemoryCache();
root = await childStatsScreen({ pid: 'ana' });
assert.equal(chip(root, 'Preguntas hechas'), '50'); assert.equal(chip(root, 'Acierto medio'), '10%');
assert.match(root.textContent, /10% de aciertos/); const card = root.querySelector('.reinforce-card'); assert.ok(card);
const { loadTopics } = await import('../js/content/registry.js'); const real = (await loadTopics('1-primaria', 'ingles')).find((t) => t.id === 'to-be');
assert.ok(real, 'el tema colors existe en 1.º'); assert.equal(card.querySelector('.reinforce-card__title').textContent, real.title, 'el título es el del tema, no su id');
ok('al cambiar a 1.º, salen las cifras de 1.º y su refuerzo');
console.log(`\n${n} comprobaciones OK`);
