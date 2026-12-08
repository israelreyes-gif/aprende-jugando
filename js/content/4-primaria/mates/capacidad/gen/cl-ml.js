import { convertir } from '../../lib/convertir.js';

/** cl ↔ ml */
export const clMl = () => convertir({ big: 'cl', small: 'ml', factor: 10, max: 25 });
