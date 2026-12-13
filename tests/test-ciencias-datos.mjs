// Ciencias 4.º: preguntas fijas + generadas a partir de los datos de cada tema. Sin ids repetidos, opciones bien y variedad suficiente.
import assert from 'node:assert/strict';

const topics = ['cells-tissues-organs', 'blood', 'heart-vessels', 'digestive', 'respiratory', 'excretory', 'locomotor', 'senses', 'reproduction'];
const MIN = { blood: 80, excretory: 90 }; // Sangre tiene poco texto de estudio; el resto, 100 o más

for (const topic of topics) {
  const { exercises } = await import(`../js/content/4-primaria/sciences/${topic}/index.js`);
  const ids = exercises.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length, `${topic}: ids repetidos`);
  const prompts = new Set();
  for (const item of exercises) {
    const rounds = typeof item.generate === 'function' ? 1500 : 1;
    for (let i = 0; i < rounds; i++) {
      const q = typeof item.generate === 'function' ? item.generate() : item;
      assert.ok(q.prompt && q.explain, `${topic}/${item.id}: falta enunciado o explicación`);
      assert.ok(!/undefined|NaN|\[object/.test(JSON.stringify(q)), `${topic}/${item.id}: valor roto`);
      if (q.type === 'choice') {
        assert.equal(new Set(q.options).size, q.options.length, `${topic}/${item.id}: opciones repetidas → ${q.prompt}`);
        assert.ok(q.options[q.answer] !== undefined, `${topic}/${item.id}: respuesta fuera de las opciones`);
        if (typeof item.generate === 'function' && !/^True or false|^¿/.test(q.prompt)) for (const o of q.options.slice(1)) assert.ok(!q.prompt.toLowerCase().includes(o.toLowerCase()), `${topic}/${item.id}: la frase ya dice «${o}» → ${q.prompt}`);
      }
      prompts.add(q.prompt);
    }
  }
  assert.ok(prompts.size >= (MIN[topic] || 100), `${topic}: solo ${prompts.size} preguntas distintas`);
  console.log(`  ✓ ${topic}: ${prompts.size} preguntas distintas`);
}

// Verdadero o falso generado: mitad verdaderas, mitad falsas
const { exercises } = await import('../js/content/4-primaria/sciences/respiratory/index.js');
const tf = exercises.find((e) => e.id === 'resp-tf');
let right = 0; for (let i = 0; i < 2000; i++) if (tf.generate().options[0] === 'True') right++;
assert.ok(right > 800 && right < 1200, `V/F desequilibrado: ${right} de 2000 verdaderas`);
console.log('  ✓ verdadero o falso generado: equilibrado');
