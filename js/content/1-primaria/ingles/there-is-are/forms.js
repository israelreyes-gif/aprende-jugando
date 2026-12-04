import { pick } from '../../../../core/random.js';
import { ITEMS } from './items.js';

/** Verbo según el nombre: There is (singular e incontable) / There are (plural). */
export const verb = (it) => (it.kind === 'p' ? 'are' : 'is');
/** Lo que sigue en afirmativa: "a menu", "some water", "some eggs". */
export const aff = (it) => (it.kind === 's' ? `${it.det} ${it.noun}` : `some ${it.noun}`);
/** Lo que sigue en negativa e interrogativa: "a menu", "any water", "any eggs". */
export const neg = (it) => (it.kind === 's' ? `${it.det} ${it.noun}` : `any ${it.noun}`);

/** Una frase al azar con su lugar: { it, place }. */
export const scene = () => { const it = pick(ITEMS); return { it, place: it.place }; };

export const affText = ({ it, place }) => `There ${verb(it)} ${aff(it)} ${place}.`;
export const negText = ({ it, place }) => `There ${verb(it) === 'is' ? "isn't" : "aren't"} ${neg(it)} ${place}.`;
export const qText = ({ it, place }) => `${verb(it) === 'is' ? 'Is' : 'Are'} there ${neg(it)} ${place}?`;
export const shortYes = (it) => `Yes, there ${verb(it)}.`;
export const shortNo = (it) => `No, there ${verb(it) === 'is' ? "isn't" : "aren't"}.`;
