// Nombres para preguntar «How much / How many». g = género en español (m / f), para decir cuánto/a o cuántos/as.
// orange juice, sandwiches, salad y cheese salen de su cuaderno; el resto son palabras de comida que ya conoce.
export const UNCOUNTABLE = [
  { en: 'orange juice', es: 'zumo de naranja', g: 'm' }, { en: 'wine', es: 'vino', g: 'm' },
  { en: 'meat', es: 'carne', g: 'f' }, { en: 'cheese', es: 'queso', g: 'm' },
  { en: 'milk', es: 'leche', g: 'f' }, { en: 'bread', es: 'pan', g: 'm' },
  { en: 'coffee', es: 'café', g: 'm' }, { en: 'water', es: 'agua', g: 'f' },
  { en: 'soup', es: 'sopa', g: 'f' }, { en: 'lemonade', es: 'limonada', g: 'f' },
];
export const COUNTABLE = [
  { en: 'sandwiches', es: 'sándwiches', g: 'm' }, { en: 'eggs', es: 'huevos', g: 'm' },
  { en: 'onions', es: 'cebollas', g: 'f' }, { en: 'tomatoes', es: 'tomates', g: 'm' },
  { en: 'carrots', es: 'zanahorias', g: 'f' }, { en: 'potatoes', es: 'patatas', g: 'f' },
];

// Preguntas de precio con to be (How much is the …?).
export const PRICED = [
  { en: 'salad', es: 'la ensalada' }, { en: 'cheese', es: 'el queso' },
  { en: 'soup', es: 'la sopa' }, { en: 'coffee', es: 'el café' },
];

// Ejercicio 8 (pág. 29): respuestas del cuaderno. «There are two kg» está tal como lo escribió (también se acepta «kilos»).
export const PICTURE = [
  { q: 'How much wine is there?', hint: '1 litro de vino', a: ['There is one litre', 'There is one liter', 'There is 1 litre'] },
  { q: 'How many eggs are there?', hint: '3 huevos', a: ['There are three eggs', 'There are 3 eggs'] },
  { q: 'How many onions are there?', hint: '1 cebolla', a: ['There is one onion', 'There is 1 onion'] },
  { q: 'How much meat is there?', hint: '2 kg de carne', a: ['There are two kg', 'There are two kilos', 'There are 2 kg'] },
  { q: 'How many tomatoes are there?', hint: '2 tomates', a: ['There are two tomatoes', 'There are 2 tomatoes'] },
];
