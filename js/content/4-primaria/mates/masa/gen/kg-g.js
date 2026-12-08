import { convertir } from '../../lib/convertir.js';

/** kg ↔ g */
export const kgG = () => convertir({ big: 'kg', small: 'g', factor: 1000, max: 20 });
