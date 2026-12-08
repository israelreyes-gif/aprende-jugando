import { convertir } from '../../lib/convertir.js';

/** t ↔ kg */
export const tKg = () => convertir({ big: 't', small: 'kg', factor: 1000, max: 12 });
