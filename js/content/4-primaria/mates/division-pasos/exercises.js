import { cuantasRepartidas } from './gen/cuantas-repartidas.js';
import { cuantasQuedan } from './gen/cuantas-quedan.js';
import { cuantoToca } from './gen/cuanto-toca.js';
import { quedanAlFinal } from './gen/quedan-al-final.js';
import { dividirPorPasos } from './gen/dividir-por-pasos.js';

// Generadores: cada sesión crea números nuevos. El id se guarda en las estadísticas.
export const exercises = [
  { id: 'cuantas-repartidas', generate: cuantasRepartidas },
  { id: 'cuantas-quedan', generate: cuantasQuedan },
  { id: 'cuanto-toca', generate: cuantoToca },
  { id: 'quedan-al-final', generate: quedanAlFinal },
  { id: 'dividir-por-pasos', generate: dividirPorPasos, weight: 2 },
];
