// Caché breve de GET /auth/profiles: la lista (con los puntos de cada perfil) recorre varias tablas enteras
// y se pide cada vez que se abre el inicio. Dura pocos segundos y se borra con cualquier escritura que pase
// por el Worker (POST, PATCH o DELETE), así que lo que guarda la app se ve al momento.
const TTL_MS = 30_000;
let entry = null; // { db, at, payload }

export function readProfilesCache(db, now = Date.now()) {
  return entry && entry.db === db && now - entry.at < TTL_MS ? entry.payload : null;
}

export function storeProfilesCache(db, payload, now = Date.now()) {
  entry = { db, at: now, payload };
}

export function invalidateProfilesCache() {
  entry = null;
}
