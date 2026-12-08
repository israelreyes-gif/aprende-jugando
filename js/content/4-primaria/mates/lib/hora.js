const HORAS = ['doce', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once'];
const MINUTOS = { 5: 'cinco', 10: 'diez', 20: 'veinte', 25: 'veinticinco' };

/** "Son las tres y cinco", "Es la una en punto", "Son las cuatro menos cuarto". Minutos de 5 en 5. */
export function horaEs(h, m) {
  const base = m <= 30 ? h : h + 1;
  const cabeza = `${base % 12 === 1 ? 'Es la' : 'Son las'} ${HORAS[base % 12]}`;
  if (m === 0) return `${cabeza} en punto`;
  if (m === 15) return `${cabeza} y cuarto`;
  if (m === 30) return `${cabeza} y media`;
  if (m === 45) return `${cabeza} menos cuarto`;
  return m < 30 ? `${cabeza} y ${MINUTOS[m]}` : `${cabeza} menos ${MINUTOS[60 - m]}`;
}

/** "3:05" */
export const digital = (h, m) => `${h}:${String(m).padStart(2, '0')}`;

/** Todas las horas (1-12) de 5 en 5 minutos. */
export function todasLasHoras() {
  const out = [];
  for (let h = 1; h <= 12; h++) for (let m = 0; m < 60; m += 5) out.push({ h, m });
  return out;
}
