// Horas en inglés y en español (de 5 en 5 minutos), y las cifras. Corregido: «Es la una» (singular).
const EN = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
const ES = ['doce', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once'];
const EN_MIN = { 5: 'five', 10: 'ten', 20: 'twenty', 25: 'twenty-five' };
const ES_MIN = { 5: 'cinco', 10: 'diez', 20: 'veinte', 25: 'veinticinco' };

const enHour = (h) => EN[h % 12];
const esHour = (h) => ES[h % 12];

/** "quarter to four", "five past three", "seven o'clock"… */
export function timeEn(h, m) {
  if (m === 0) return `${enHour(h)} o'clock`;
  if (m === 15) return `quarter past ${enHour(h)}`;
  if (m === 30) return `half past ${enHour(h)}`;
  if (m === 45) return `quarter to ${enHour(h + 1)}`;
  return m < 30 ? `${EN_MIN[m]} past ${enHour(h)}` : `${EN_MIN[60 - m]} to ${enHour(h + 1)}`;
}

/** "Son las cuatro menos cuarto", "Es la una en punto"… */
export function timeEs(h, m) {
  const lead = (hour) => (hour % 12 === 1 ? 'Es la' : 'Son las');
  const base = m <= 30 ? h : h + 1;
  const head = `${lead(base)} ${esHour(base)}`;
  if (m === 0) return `${head} en punto`;
  if (m === 15) return `${head} y cuarto`;
  if (m === 30) return `${head} y media`;
  if (m === 45) return `${head} menos cuarto`;
  return m < 30 ? `${head} y ${ES_MIN[m]}` : `${head} menos ${ES_MIN[60 - m]}`;
}

/** "3:05" */
export const digital = (h, m) => `${h}:${String(m).padStart(2, '0')}`;

/** Todas las horas (1-12) de 5 en 5 minutos. */
export function allTimes() {
  const out = [];
  for (let h = 1; h <= 12; h++) for (let m = 0; m < 60; m += 5) out.push({ h, m });
  return out;
}

const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty'];
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];

/** Minutos sueltos: 7 → "oh seven", 22 → "twenty-two", 43 → "forty-three". */
export function minuteEn(m) {
  if (m < 10) return `oh ${ONES[m]}`;
  if (m < 20) return TEENS[m - 10];
  return m % 10 ? `${TENS[Math.floor(m / 10)]}-${ONES[m % 10]}` : TENS[m / 10];
}
/** "It's six forty-three" (sin el It's). */
export const exactEn = (h, m) => `${enHour(h)} ${minuteEn(m)}`;
