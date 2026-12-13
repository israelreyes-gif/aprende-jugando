// Datos de study.js (Respiratorio) para generar preguntas.
const s = (who, clue, single = true) => ({ who, group: 'organ', single, clue });
const pl = (who, clue) => ({ who, group: 'organs', plural: true, single: true, clue });
const st = (who, clue) => ({ who, group: 'stage', clue });
const step = (who, clue) => ({ who, group: 'step', clue });

export const respiratoryFacts = [
  st('inhalation', 'In ___ we breathe in air charged with oxygen.'),
  st('exhalation', 'In ___ we breathe out the carbon dioxide.'),
  st('gas exchange', 'The ___ is the exchange between oxygen and carbon dioxide.'),
  s('trachea', 'The air goes down the ___, passing through the pharynx and the larynx.'),
  s('pharynx', 'The air goes down the trachea, passing through the ___ and the larynx.'),
  s('larynx', 'The air goes down the trachea, passing through the pharynx and the ___.'),
  s('epiglottis', 'The ___ is a membrane shared with the digestive system.'),
  s('epiglottis', 'The ___ makes sure that food does not go to the lungs, like a door that opens and closes.'),
  s('diaphragm', 'When we breathe in, the ___ goes down, making the lungs fill with air.'),
  s('diaphragm', 'When we breathe out, the ___ goes up, helping the lungs release carbon dioxide.'),
  pl('bronchi', 'The air goes through two small tubes called ___.'),
  pl('bronchi', 'The ___ connect with our two lungs.'),
  pl('alveoli', 'Gas exchange takes place in the ___.'),
  pl('alveoli', 'Oxygen from the air passes to our blood through vessels in the ___.'),
  pl('lungs', 'The respiratory system is made up of the respiratory tract and the ___.'),
  pl('hairs', 'Small ___ in the nose filter the air from dust.'),
  step('ask a question', 'The first step of the scientific method is to ___.'),
  step('gather information', 'The second step of the scientific method is to ___.'),
  step('form a hypothesis', 'The third step of the scientific method is to ___.'),
  step('test the hypothesis', 'The fourth step of the scientific method is to ___.'),
  step('share the results', 'The fifth step of the scientific method is to ___.'),
  step('gather information', 'To ___ means to observe, read or ask an expert.'),
  step('form a hypothesis', 'To ___ means to guess the answer.'),
  step('test the hypothesis', 'To ___ means to do an experiment to see if you are right.'),
  step('share the results', 'To ___ means to tell other people what you learned.'),
];

export const respiratoryVocab = [
  { en: 'lungs', es: 'pulmones' }, { en: 'nose', es: 'nariz' }, { en: 'mouth', es: 'boca' }, { en: 'pharynx', es: 'faringe' },
  { en: 'larynx', es: 'laringe' }, { en: 'trachea', es: 'tráquea' }, { en: 'bronchi', es: 'bronquios' }, { en: 'alveoli', es: 'alvéolos' },
  { en: 'diaphragm', es: 'diafragma' }, { en: 'epiglottis', es: 'epiglotis' }, { en: 'inhalation', es: 'inhalación' },
  { en: 'exhalation', es: 'exhalación' }, { en: 'oxygen', es: 'oxígeno' }, { en: 'carbon dioxide', es: 'dióxido de carbono' },
  { en: 'hypothesis', es: 'hipótesis' }, { en: 'experiment', es: 'experimento' },
];
