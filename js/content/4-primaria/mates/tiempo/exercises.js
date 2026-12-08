import { relojEnPalabras } from './gen/reloj-en-palabras.js';
import { relojACifras } from './gen/reloj-a-cifras.js';
import { tocaElReloj } from './gen/toca-el-reloj.js';
import { horaEnPalabras } from './gen/hora-en-palabras.js';
import { palabrasAHora } from './gen/palabras-a-hora.js';
import { minutosReloj } from './gen/minutos-reloj.js';
import { formato24h } from './gen/formato-24h.js';
import { equivalencias } from './gen/equivalencias.js';

// Generadores: cada sesión crea números nuevos. El id se guarda en las estadísticas.
export const exercises = [
  { id: 'reloj-en-palabras', generate: relojEnPalabras, weight: 3 },
  { id: 'reloj-a-cifras', generate: relojACifras, weight: 2 },
  { id: 'toca-el-reloj', generate: tocaElReloj, weight: 2 },
  { id: 'hora-en-palabras', generate: horaEnPalabras, weight: 2 },
  { id: 'palabras-a-hora', generate: palabrasAHora, weight: 2 },
  { id: 'minutos-reloj', generate: minutosReloj },
  { id: 'formato-24h', generate: formato24h, weight: 2 },
  { id: 'equivalencias', generate: equivalencias, weight: 2 },
];
