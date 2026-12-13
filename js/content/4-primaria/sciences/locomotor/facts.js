// Datos de study.js (Locomotor) para generar preguntas.
const kind = (who, clue) => ({ who, group: 'kind', plural: true, clue });
const part = (who, clue) => ({ who, group: 'part', clue });
const num = (who, clue) => ({ who, group: 'number', plural: true, clue });

export const locomotorFacts = [
  kind('long bones', 'The femur is one of the ___.'),
  kind('short bones', 'The bones of the wrist are ___.'),
  kind('flat bones', 'The skull and the ribs are ___.'),
  kind('irregular bones', 'The vertebrae are ___.'),
  part('bone', 'A ___ provides support and protection to our internal organs.'),
  part('muscle', 'A ___ is a piece of tissue inside the body which connects two bones and which we use when we make a movement.'),
  part('joint', 'A ___ is the part of the body where two or more bones meet, to allow movement and bend.'),
  num('206', 'There are ___ bones in the human body.'),
  num('600', 'There are about ___ muscles in our body.'),
  num('43', 'There are ___ muscles only in the face.'),
  { who: 'femur', group: 'longest', single: true, clue: 'The longest bone is the ___, in the leg.' },
  { who: 'hammer', group: 'longest', single: true, clue: 'The smallest bone is the ___, inside the ear.' },
  { who: 'locomotor', group: 'system', single: true, clue: 'The ___ system is the set of structures in our body that allows us to move and maintain posture.' },
  { who: 'musculoskeletal', group: 'system', single: true, clue: 'The ___ system is formed by the bones and the muscles.' },
];

export const locomotorVocab = [
  { en: 'skull', es: 'cráneo' }, { en: 'maxillary', es: 'maxilar' }, { en: 'rib', es: 'costilla' }, { en: 'vertebra', es: 'vértebra' },
  { en: 'humerus', es: 'húmero' }, { en: 'radius', es: 'radio' }, { en: 'ulna', es: 'cúbito' }, { en: 'femur', es: 'fémur' },
  { en: 'fibula', es: 'peroné' }, { en: 'kneecap', es: 'rótula' }, { en: 'biceps', es: 'bíceps' }, { en: 'calf muscle', es: 'músculo de la pantorrilla' },
  { en: 'neck', es: 'cuello' }, { en: 'shoulder', es: 'hombro' }, { en: 'elbow', es: 'codo' }, { en: 'wrist', es: 'muñeca' },
  { en: 'hip', es: 'cadera' }, { en: 'knee', es: 'rodilla' }, { en: 'ankle', es: 'tobillo' },
  { en: 'bones', es: 'huesos' }, { en: 'muscles', es: 'músculos' }, { en: 'joints', es: 'articulaciones' },
];
