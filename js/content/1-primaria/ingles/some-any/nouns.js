// Nombres de su cuaderno, repartidos en contables (singular y plural) e incontables.
export const SINGULAR = [
  { n: 'tomato', a: 'a' }, { n: 'onion', a: 'an' }, { n: 'egg', a: 'an' }, { n: 'steak', a: 'a' },
  { n: 'potato', a: 'a' }, { n: 'sandwich', a: 'a' }, { n: 'carrot', a: 'a' }, { n: 'teacher', a: 'a' },
];
export const PLURAL = ['sandwiches', 'tomatoes', 'eggs', 'pencils', 'chairs', 'children', 'carrots', 'potatoes'];
export const UNCOUNTABLE = ['coffee', 'ice cream', 'homework', 'milk', 'bread', 'cheese', 'soup', 'orange juice', 'lemonade', 'fruit', 'meat'];

// Ejercicio 10 (pág. 25): a / an / some + comida, con su significado.
export const PHRASES = [
  { en: 'a tomato', es: 'un tomate' }, { en: 'an onion', es: 'una cebolla' },
  { en: 'some sandwiches', es: 'algunos sándwiches' }, { en: 'some ice cream', es: 'algo de helado' },
  { en: 'an egg', es: 'un huevo' }, { en: 'some lemonade', es: 'un poco de limonada' },
  { en: 'some soup', es: 'un poco de sopa' }, { en: 'a steak', es: 'un filete' },
];

// Ejercicio 12 (pág. 25), con sus respuestas.
export const DIALOGUE = [
  { q: 'Have you got ___ fruit?', a: 'any' }, { q: "No, but I've got ___ sandwiches.", a: 'some' },
  { q: 'Have you got ___ vegetables?', a: 'any' }, { q: "Yes, I've got ___ salad.", a: 'some' },
  { q: 'Have you got ___ orange juice?', a: 'any' }, { q: "I'm sorry, I haven't got ___ orange juice, but I've got some lemonade.", a: 'any' },
];

// Frases por tipo de oración: afirmativa → some; negativa e interrogativa → any.
export const FRAMES = [
  { kind: 'aff', t: "I've got ___ pencils", n: 'some' }, { kind: 'aff', t: "She's got ___ orange juice", n: 'some' },
  { kind: 'aff', t: "They've got ___ sandwiches", n: 'some' }, { kind: 'aff', t: "We've got ___ cheese", n: 'some' },
  { kind: 'neg', t: "I haven't got ___ sandwiches", n: 'any' }, { kind: 'neg', t: "We haven't got ___ beer", n: 'any' },
  { kind: 'neg', t: "He hasn't got ___ homework", n: 'any' }, { kind: 'neg', t: "They haven't got ___ chairs", n: 'any' },
  { kind: 'int', t: 'Have you got ___ homework today?', n: 'any' }, { kind: 'int', t: 'Have they got ___ children?', n: 'any' },
  { kind: 'int', t: 'Has she got ___ milk?', n: 'any' }, { kind: 'int', t: 'Have you got ___ snacks?', n: 'any' },
];

// Ejercicio de la pág. 132 (Traduce). Se omiten el 4 y el 5 del cuaderno por ser dudosos.
export const TRANSLATE = [
  { es: 'Tengo algo de queso', en: ["I've got some cheese", 'I have got some cheese'] },
  { es: 'No tenemos cerveza', en: ["We haven't got any beer", 'We have not got any beer'] },
  { es: '¿Tienen hijos?', en: ['Have they got any children'] },
];
