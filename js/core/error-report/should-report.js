const NOISE = /ResizeObserver|Script error|AbortError|NotAllowedError|Load failed|Failed to fetch|NetworkError/i;

/** ¿Merece avisar de este error? No: los del servidor o la sesión (ya se ven en su pantalla), los de red y el ruido conocido del navegador. */
export function shouldReport(err) {
  if (err == null) return false;
  if (typeof err === 'object' && (err.status != null || err.code != null)) return false;
  const text = typeof err === 'object' ? `${err.name || ''} ${err.message || ''}` : String(err);
  return !NOISE.test(text);
}

export const errorText = (err) => (typeof err === 'object' && err ? `${err.name || 'Error'}: ${err.message || ''}` : String(err)).slice(0, 150);
