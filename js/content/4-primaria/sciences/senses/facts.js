// Datos de study.js (Sentidos) para generar preguntas.
const sense = (who, clue) => ({ who, group: 'sense', single: true, clue });
const organ = (who, clue, plural = false) => ({ who, group: plural ? 'organs' : 'organ', plural, single: true, clue });
const verb = (who, clue) => ({ who, group: 'verb', single: true, clue });

export const sensesFacts = [
  sense('sight', '___ allows us to see colours, shapes and everything around us.'),
  sense('hearing', '___ enables us to hear the sounds around us.'),
  sense('smell', '___ allows us to detect different smells.'),
  sense('taste', '___ enables us to savour different foods.'),
  sense('touch', '___ makes us able to feel textures and temperatures.'),
  sense('sight', 'The eyes are the organs of ___.'),
  sense('hearing', 'The ears are the organs of ___.'),
  sense('smell', 'The nose is the organ of ___.'),
  sense('taste', 'The tongue is the organ of ___.'),
  sense('touch', 'The skin is the organ of ___.'),
  organ('nose', 'The organ of smell is the ___.'),
  organ('tongue', 'The organ of taste is the ___.'),
  organ('skin', 'The organ of touch is the ___.'),
  organ('eyes', 'The organs of sight are the ___.', true),
  organ('ears', 'The organs of hearing are the ___.', true),
  verb('smell', 'I use my nose to ___ the food.'),
  verb('see', 'I use my eyes to ___ the traffic light.'),
  verb('hear', 'I use my ears to ___ the music.'),
];

export const sensesVocab = [
  { en: 'sight', es: 'vista' }, { en: 'hearing', es: 'oído' }, { en: 'smell', es: 'olfato' }, { en: 'taste', es: 'gusto' },
  { en: 'touch', es: 'tacto' }, { en: 'eyes', es: 'ojos' }, { en: 'ears', es: 'orejas' }, { en: 'nose', es: 'nariz' },
  { en: 'tongue', es: 'lengua' }, { en: 'skin', es: 'piel' }, { en: 'hands', es: 'manos' }, { en: 'colours', es: 'colores' },
  { en: 'shapes', es: 'formas' }, { en: 'sounds', es: 'sonidos' }, { en: 'textures', es: 'texturas' }, { en: 'temperatures', es: 'temperaturas' },
];
