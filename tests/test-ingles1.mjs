import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
const dom = new JSDOM('<!doctype html><body></body>');
Object.assign(globalThis, { window: dom.window, document: dom.window.document, localStorage: { getItem: () => null, setItem() {}, removeItem() {} } });
const R = new URL('../js', import.meta.url).pathname;
const { questionTypes: K } = await import(`${R}/exercises/kinds/index.js`);
const { buildSession } = await import(`${R}/exercises/session.js`);
const { questionView } = await import(`${R}/features/practice/question-view.js`);
const { loadTopic, loadTopics } = await import(`${R}/content/registry.js`);
const { texts } = await import(`${R}/shared/i18n.js`);
const { renderBlocks } = await import(`${R}/features/study/lesson-blocks.js`);

const topics = await loadTopics('1-primaria', 'ingles');
assert.equal(topics.length, 21); assert.ok(topics.every((t) => t.available)); console.log('✓ 1.º de Inglés tiene 21 temas con contenido');
assert.equal(new Set(topics.map((t) => t.id)).size, 21);

const right = { choice: () => 0, order: (q) => q.answer, text: (q) => q.answers[0], words: (q) => q.answer, tap: (q) => q.items.map((it, i) => (it.correct ? i : -1)).filter((i) => i >= 0) };
const t = texts('en');
const wrongSimple = (q) => (q.type === 'choice' ? 1 : null);

for (const meta of topics) {
  const { study, exercises } = await loadTopic('1-primaria', 'ingles', meta.id);
  assert.ok(study.length > 2, meta.id); assert.ok(renderBlocks(study, { speak: true }).length, meta.id);
  assert.ok(exercises.length >= 5, `${meta.id}: pocos ejercicios`);
  const ids = new Set();
  for (const e of exercises) { assert.ok(e.id && !ids.has(e.id), `${meta.id}: id repetido ${e.id}`); ids.add(e.id); }
  const seen = new Set();
  for (let round = 0; round < 60; round++) {
    for (const e of exercises) {
      const q = e.generate ? e.generate() : e;
      const where = `${meta.id}/${e.id}: ${q.prompt}`;
      assert.ok(q.prompt && q.explain, where);
      assert.ok(typeof q.explain === 'string' && q.explain.length > 1, where);
      if (q.type === 'choice') {
        assert.equal(new Set(q.options).size, q.options.length, `opciones repetidas · ${where} · ${q.options}`);
        assert.ok(q.options.length >= 2 && q.options.every((o) => typeof o === 'string' && o.length), where);
        assert.ok(K.choice.check(q, 0), where);
        for (let i = 1; i < q.options.length; i++) assert.ok(!K.choice.check(q, i), `opción ${i} también correcta · ${where}`);
      }
      if (q.type === 'text') { assert.ok(q.answers.length && q.answers.every((a) => a && !/undefined|NaN|\[object/.test(a)), where); }
      if (q.type === 'words') assert.ok(q.answer.every((w) => w && !/undefined|NaN/.test(w)) && !(q.extra || []).some((x) => q.answer.includes(x)), `ficha extra repetida · ${where}`);
      assert.ok(!/undefined|NaN|\[object/.test(JSON.stringify(q)), where);
      assert.ok(K[q.type].check(q, right[q.type](q)), where);
      seen.add(q.prompt + '|' + JSON.stringify(q.options || q.answer || q.answers));
    }
  }
  const generated = exercises.filter((e) => e.generate).length;
  assert.ok(seen.size >= exercises.length * 3 || generated === 0, `${meta.id}: poca variedad (${seen.size})`);
  for (let i = 0; i < 10; i++) for (const q of buildSession(exercises, 8)) assert.ok(questionView({ q, index: 0, total: 1, t, onChecked() {}, onContinue() {} }).nodes.length, meta.id);
  console.log(`✓ ${meta.id}: ${exercises.length} ejercicios, ${seen.size} preguntas distintas`);
}

// 1.º «time»: los relojes de agujas (elegir la frase y tocar el reloj)
{
  const { exercises } = await import(`${R}/content/1-primaria/ingles/time/exercises.js`);
  for (const id of ['clock-to-words', 'phrase-to-clock']) {
    const e = exercises.find((x) => x.id === id); assert.ok(e, id);
    for (let i = 0; i < 200; i++) {
      const q = e.generate();
      if (q.type === 'tap') { assert.equal(q.items.filter((it) => it.correct).length, 1); assert.equal(new Set(q.items.map((it) => it.label)).size, q.items.length); assert.ok(q.items.every((it) => it.visual.startsWith('<svg'))); }
      else { assert.ok(q.visual.startsWith('<svg')); assert.equal(new Set(q.options).size, q.options.length); }
    }
  }
  console.log('✓ 1.º time: relojes de agujas (elegir y tocar)');
}

// 1.º «how-much-many»: much/many correctos, traducciones con género y respuestas del ejercicio 8
{
  const { muchOrMany, priceOrAmount, questionMeaning, writeQuestion, answerQuantity } = await import(`${R}/content/1-primaria/ingles/how-much-many/gens.js`);
  const { UNCOUNTABLE, COUNTABLE } = await import(`${R}/content/1-primaria/ingles/how-much-many/items.js`);
  for (let i = 0; i < 300; i++) {
    const q = muchOrMany(); const un = q.prompt.endsWith('is there?');
    assert.deepEqual([...q.options].sort(), ['many', 'much']);
    const word = q.prompt.replace(/^How ___ /, '').replace(/ (is|are) there\?$/, '');
    assert.ok(un ? UNCOUNTABLE.some((n) => n.en === word) : COUNTABLE.some((n) => n.en === word), q.prompt);
    assert.ok(q.explain.includes(un ? 'How much' : 'How many'), q.explain);
    for (const g of [priceOrAmount, questionMeaning, writeQuestion, answerQuantity]) assert.ok(!/undefined|NaN/.test(JSON.stringify(g())));
  }
  const es = new Set(); for (let i = 0; i < 400; i++) es.add(writeQuestion().prompt);
  assert.ok([...es].some((p) => p.includes('¿Cuántas cebollas hay?')) && [...es].some((p) => p.includes('¿Cuánta agua hay?')) && [...es].some((p) => p.includes('¿Cuánto zumo de naranja hay?')) && [...es].some((p) => p.includes('¿Cuánto cuesta la ensalada?')));
  assert.ok(![...es].some((p) => /Cuántos (cebollas|zanahorias|patatas)|Cuántas (huevos|tomates|sándwiches)|Cuánto (agua|leche|carne|sopa|limonada)|Cuánta (vino|queso|pan|café)/.test(p)), 'género mal');
  console.log('✓ 1.º how-much-many: much/many, género en español y respuestas');
}
