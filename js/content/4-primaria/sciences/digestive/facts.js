// Datos de study.js (Digestivo) para generar preguntas.
const o = (who, clue, single = false) => ({ who, group: 'organ', single, clue });
const p = (who, clue, single = true) => ({ who, group: 'product', single, clue });

export const digestiveFacts = [
  o('mouth', 'The food is broken up by the teeth and mixed with saliva in the ___.', true),
  o('mouth', 'In the ___ the tongue mixes the food and makes the alimentary bolus.', true),
  o('oesophagus', 'The bolus goes down the ___ to the stomach.', true),
  o('stomach', 'The ___ contracts and produces acids and enzymes that break down food.', true),
  o('stomach', 'In the ___ the food mixes with gastric juices and forms chyme.', true),
  o('small intestine', 'The nutrients pass through the walls of the ___ and go to the blood.'),
  o('small intestine', 'The ___ is around six metres long.'),
  o('small intestine', 'Digestion takes place mainly in the ___.'),
  o('large intestine', 'In the ___ bacteria transform the waste substances into faeces.'),
  o('rectum', 'Faeces are stored in the ___ until they leave the digestive system.', true),
  o('rectum', 'The ___ is the last part of the large intestine.', true),
  o('anus', 'The faeces leave the body through the ___.', true),
  o('anus', 'The ___ is where the large intestine opens to the outside.', true),
  p('bolus', 'The food mixed with saliva makes the alimentary ___.'),
  p('chyme', 'The thick liquid formed in the stomach is called ___.'),
  p('saliva', 'The tongue mixes the food with ___.'),
  { who: 'nutrients', group: 'stuff', plural: true, single: true, clue: 'The digestive system breaks food down into small particles called ___.' },
  { who: 'faeces', group: 'stuff', plural: true, single: true, clue: 'In the large intestine the waste substances become ___ (from liquid to solid).' },
  { who: 'liver', group: 'helper', single: true, clue: 'The ___, the pancreas and the intestine itself make digestive juices.' },
  { who: 'pancreas', group: 'helper', single: true, clue: 'The liver, the ___ and the intestine itself make digestive juices.' },
];

export const digestiveVocab = [
  { en: 'mouth', es: 'boca' }, { en: 'teeth', es: 'dientes' }, { en: 'tongue', es: 'lengua' }, { en: 'saliva', es: 'saliva' },
  { en: 'oesophagus', es: 'esófago' }, { en: 'stomach', es: 'estómago' }, { en: 'small intestine', es: 'intestino delgado' },
  { en: 'large intestine', es: 'intestino grueso' }, { en: 'rectum', es: 'recto' }, { en: 'anus', es: 'ano' },
  { en: 'liver', es: 'hígado' }, { en: 'pancreas', es: 'páncreas' }, { en: 'faeces', es: 'heces' },
  { en: 'nutrients', es: 'nutrientes' }, { en: 'chyme', es: 'quimo' }, { en: 'bolus', es: 'bolo alimenticio' },
];
