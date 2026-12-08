import { convertir } from '../../lib/convertir.js';

/** l ↔ ml */
export const lMl = () => convertir({ big: 'l', small: 'ml', factor: 1000, max: 9 });
