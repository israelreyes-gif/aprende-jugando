import { convertirMedios } from '../../lib/convertir-medios.js';

/** 2.500 ml = 2,5 l */
export const medios = () => convertirMedios({ big: 'l', small: 'ml', factor: 1000 });
