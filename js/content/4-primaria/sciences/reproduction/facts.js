// Datos de study.js (Reproducción) para generar preguntas.
const m = (who, clue, single = true) => ({ who, group: 'male', single, clue });
const f = (who, clue) => ({ who, group: 'female', single: true, clue });
const pair = (who, clue) => ({ who, group: 'paired', plural: true, clue, single: !who.includes(' ') });
const st = (who, clue) => ({ who, group: 'stage', single: true, clue });
const pr = (who, clue, single = false) => ({ who, group: 'process', single, clue });
const pg = (who, clue) => ({ who, group: 'pregnancy', single: !who.includes(' '), clue });

export const reproductionFacts = [
  m('urethra', 'The ___ is the channel that carries the sperm (in a fluid called semen) to the outside of the body.'),
  m('penis', 'The ___ is a long organ located over the scrotum.'),
  m('scrotum', 'The ___ is like a bag, and the two testicles are inside it.'),
  m('duct system', 'The ___ (the epididymis and the vas deferens) transports the sperm to the urethra.', false),
  pair('testicles', 'The ___ are the two organs that produce spermatozoa.'),
  pair('ovaries', 'The ___ produce ova once per month.'),
  pair('fallopian tubes', 'The ovum moves through the ___, waiting to be fertilized.'),
  f('uterus', 'The ___ is where the embryo develops.'),
  f('vagina', 'The ___ allows birth.'),
  f('vulva', 'The ___ is the external part of the female reproductive system.'),
  f('endometrium', 'The ___ is the membrane that lines the uterus.'),
  f('cervix', 'The vagina is connected to the uterus at the ___.'),
  st('zygote', 'A sperm fuses with an ovum to create a ___.'),
  st('embryo', 'The next stage after the zygote is the ___.'),
  st('foetus', 'After around nine weeks the embryo becomes a ___.'),
  st('foetus', 'The ___ receives food and oxygen from the mother through the placenta.'),
  pr('fertilization', 'The process in which a sperm fuses with an ovum is called ___.', true),
  pr('pregnancy', 'The process that takes about 40 weeks and ends with the birth of the baby is called ___.', true),
  pr('birth', 'The process when the foetus is pushed out of the mother\'s womb through the vagina is called ___.', true),
  pr('menstruation', 'If there is no fertilization, the endometrium is removed by the ___, every month.', true),
  pg('placenta', 'The ___ gives food and oxygen from the mother to the foetus.'),
  pg('placenta', 'The ___ also filters waste substances from the foetus to the mother\'s circulatory system.'),
  pg('umbilical cord', 'The placenta is connected to the foetus\'s tummy through the ___.'),
  pg('umbilical cord', 'After the birth, the doctor cuts the ___.'),
  pg('tummy button', 'The scar that the cut cord leaves on the newborn baby\'s tummy is the ___.'),
];

export const reproductionVocab = [
  { en: 'reproduction', es: 'reproducción' }, { en: 'testicles', es: 'testículos' }, { en: 'scrotum', es: 'escroto' },
  { en: 'penis', es: 'pene' }, { en: 'urethra', es: 'uretra' }, { en: 'semen', es: 'semen' }, { en: 'ovaries', es: 'ovarios' },
  { en: 'fallopian tubes', es: 'trompas de Falopio' }, { en: 'uterus', es: 'útero' }, { en: 'vagina', es: 'vagina' },
  { en: 'ovum', es: 'óvulo' }, { en: 'zygote', es: 'cigoto' }, { en: 'embryo', es: 'embrión' }, { en: 'foetus', es: 'feto' },
  { en: 'umbilical cord', es: 'cordón umbilical' }, { en: 'tummy button', es: 'ombligo' }, { en: 'birth', es: 'nacimiento' },
  { en: 'pregnancy', es: 'embarazo' }, { en: 'menstruation', es: 'menstruación' }, { en: 'fertilization', es: 'fecundación' },
];
