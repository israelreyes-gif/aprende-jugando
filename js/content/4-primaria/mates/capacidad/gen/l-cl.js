import { convertir } from '../../lib/convertir.js';

/** l ↔ cl */
export const lCl = () => convertir({ big: 'l', small: 'cl', factor: 100, max: 9 });
