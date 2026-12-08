import { kgG } from './gen/kg-g.js';
import { tKg } from './gen/t-kg.js';
import { medios } from './gen/medios.js';
import { pesoCorrecto } from './gen/peso-correcto.js';
import { ordenarMasas } from './gen/ordenar-masas.js';

// Generadores: cada sesión crea números nuevos. El id se guarda en las estadísticas.
export const exercises = [
  { id: 'kg-g', generate: kgG, weight: 2 },
  { id: 't-kg', generate: tKg, weight: 2 },
  { id: 'medios', generate: medios },
  { id: 'peso-correcto', generate: pesoCorrecto, weight: 2 },
  { id: 'ordenar-masas', generate: ordenarMasas },
];
