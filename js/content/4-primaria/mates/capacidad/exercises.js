import { lCl } from './gen/l-cl.js';
import { clMl } from './gen/cl-ml.js';
import { lMl } from './gen/l-ml.js';
import { medios } from './gen/medios.js';
import { ciertoFalso } from './gen/cierto-falso.js';
import { vasos } from './gen/vasos.js';
import { faltaLitro } from './gen/falta-litro.js';
import { ordenarCapacidades } from './gen/ordenar-capacidades.js';

// Generadores: cada sesión crea números nuevos. El id se guarda en las estadísticas.
export const exercises = [
  { id: 'l-cl', generate: lCl },
  { id: 'cl-ml', generate: clMl },
  { id: 'l-ml', generate: lMl },
  { id: 'medios', generate: medios },
  { id: 'cierto-falso', generate: ciertoFalso, weight: 2 },
  { id: 'vasos', generate: vasos },
  { id: 'falta-litro', generate: faltaLitro },
  { id: 'ordenar-capacidades', generate: ordenarCapacidades },
];
