import { pick } from '../../../../../core/random.js';
import { convertirMedios } from '../../lib/convertir-medios.js';

/** 2 500 g = 2,5 kg (y 2 500 kg = 2,5 t) */
export function medios() {
  return convertirMedios(pick([{ big: 'kg', small: 'g', factor: 1000 }, { big: 't', small: 'kg', factor: 1000 }]));
}
