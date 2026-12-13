import { pick } from '../../../../core/random.js';
import { choiceQ } from '../../../../exercises/make/choice.js';
import { textQ } from '../../../../exercises/make/text.js';
import { adjectives, opposites } from '../lib/vocab/adjectives.js';
import { plurals } from '../lib/vocab/plurals.js';
import { wrongs } from '../lib/wrongs.js';

const ADJ = adjectives.map((w) => w.en);
const MANY = plurals.map((p) => p.many);
const flip = () => (Math.random() < 0.5 ? (p) => p : ([a, b]) => [b, a]);

/** Contrarios y plurales: parejas de palabras en inglés. */
export const pairGens = [
  {
    id: 'voc-opposite',
    generate() {
      const [x, y] = flip()(pick(opposites));
      return { ...choiceQ(`El contrario de "${x}" es…`, y, wrongs(ADJ, y).filter((w) => w !== x), `${x} ↔ ${y}`), say: `${x}, ${y}` };
    },
  },
  {
    id: 'voc-opposite-write',
    generate() {
      const [x, y] = flip()(pick(opposites));
      return { ...textQ(`Escribe el contrario de "${x}"`, [y], `${x} ↔ ${y}`), say: `${x}, ${y}` };
    },
  },
  {
    id: 'voc-plural',
    generate() {
      const p = pick(plurals);
      return { ...choiceQ(`El plural de "${p.one}" es…`, p.many, wrongs(MANY, p.many), `${p.one} → ${p.many}`), say: p.many };
    },
  },
  {
    id: 'voc-plural-write',
    generate() {
      const p = pick(plurals);
      return { ...textQ(`Escribe el plural de "${p.one}"`, [p.many], `${p.one} → ${p.many}`), say: p.many };
    },
  },
];
