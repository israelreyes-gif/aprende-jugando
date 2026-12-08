/** Tamaños de la pizarra (alto en píxeles CSS). */
export const INITIAL_HEIGHT = 180;
export const STEP = 150;
export const MAX_HEIGHT = 900;
/** Si se escribe a menos de esto del borde de abajo, la pizarra crece sola. */
export const EDGE = 30;

/** Alto tras añadir un paso, sin pasar del máximo. */
export function grownHeight(height) {
  return Math.min(height + STEP, MAX_HEIGHT);
}

/** Alto que toca tras tocar en la posición y: crece si está cerca del borde de abajo. */
export function heightAfterTouch(height, y) {
  return y > height - EDGE ? grownHeight(height) : height;
}

export const canGrow = (height) => height < MAX_HEIGHT;
