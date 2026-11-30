// Palabras de las rutas que no son datos de nadie (ver paths.js). Lo demás (ids de perfil, etc.) se sustituye por ":id".
const KNOWN = new Set(['parents', 'code', 'face-id', 'stats', 'release', 'login', 'p', 'c', 's', 'study', 'practice', 'mix', 'reto', 'levels', 'edit', 'new-profile', 'setup', 'child', 'parent']);

/** Pantalla de una dirección ('#/p/ana/c/4-primaria/reto' -> '/p/:id/c/:id/reto') sin ids de personas. */
export function screenOf(hash = '') {
  const path = String(hash).replace(/^#/, '') || '/';
  return '/' + path.split('/').filter(Boolean).map((part) => (KNOWN.has(part) ? part : ':id')).join('/');
}
