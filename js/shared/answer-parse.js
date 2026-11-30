/**
 * Convierte lo que escribe el niño en número. Vacío o no válido -> NaN.
 * "223.348" -> 223348 (el punto separa miles solo si le siguen exactamente 3 cifras: "1.234.567", "12.500")
 * "3,5" -> 3.5  ·  "3.5" -> 3.5  ·  "0.5" -> 0.5  ·  "1.234,5" -> 1234.5  ·  "-4" -> -4
 */
export function toNum(value) {
  const text = String(value ?? '').replace(/[−–]/g, '-').replace(/\s/g, '');
  if (text === '') return NaN;
  const thousands = /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(text);
  return Number((thousands ? text.replace(/\./g, '') : text).replace(',', '.'));
}
