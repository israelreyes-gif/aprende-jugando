/** Rellena el hueco ___ de una frase con una palabra (con mayúscula si la frase empieza por el hueco). */
export function fillBlank(clue, word) {
  const text = clue.replace('___', word);
  return clue.startsWith('___') ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

/** La frase con un hueco largo para completar: «The ______ carry oxygen.» */
export const blankOut = (clue) => clue.replace('___', '______');
