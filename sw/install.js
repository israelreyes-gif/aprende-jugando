// Instalar una versión nueva: se baja ENTERA a una copia aparte (copiando de la anterior lo que no ha cambiado).
// Si algo falla (un archivo que no está, una descarga cortada, un archivo de otra versión), se tira todo y la app
// sigue con la versión que tenía. La versión nueva no se activa sola: la página avisa y el usuario pulsa "Actualizar".
const DOWNLOADS_AT_ONCE = 8;

/** Las huellas guardadas en una copia, o null si es de antes de este sistema (por ejemplo "aprende-jugando-v9"). */
async function readHashes(cache) {
  const saved = await cache.match(HASHES_KEY);
  return saved ? saved.json() : null;
}

/**
 * Entre las copias de otras versiones: la que más archivos aporta a esta (se elige por las huellas, sin fiarse del
 * orden de caches.keys()) y si alguna es del sistema antiguo (sin huellas).
 */
async function findOlder() {
  const names = (await caches.keys()).filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE);
  let best = null;
  let legacy = false;
  for (const name of names) {
    const cache = await caches.open(name);
    const hashes = await readHashes(cache);
    if (!hashes) { legacy = true; continue; }
    const score = Object.keys(FILES).filter((path) => hashes[path] === FILES[path]).length;
    if (!best || score >= best.score) best = { cache, hashes, score };
  }
  return { older: best?.cache ?? null, olderHashes: best?.hashes ?? null, legacy };
}

async function saveFile(cache, older, olderHashes, path, hash) {
  if (olderHashes[path] === hash) {
    const kept = await older.match(path);
    if (kept) return cache.put(path, kept);
  }
  const response = await fetch(path, { cache: 'reload' });
  if (!response.ok) throw new Error(`${path}: respuesta ${response.status}`);
  if ((await fingerprintOf(response)) !== hash) throw new Error(`${path}: no es el archivo de la versión ${BUILD}`);
  return cache.put(path, response);
}

async function downloadAll(cache, older, olderHashes) {
  const pending = Object.entries(FILES);
  const downloader = async () => {
    for (let item = pending.shift(); item; item = pending.shift()) await saveFile(cache, older, olderHashes, ...item);
  };
  await Promise.all(Array.from({ length: DOWNLOADS_AT_ONCE }, downloader));
}

async function installBuild() {
  await caches.delete(CACHE);
  const cache = await caches.open(CACHE);
  try {
    const { older, olderHashes, legacy } = await findOlder();
    await downloadAll(cache, older, olderHashes || {});
    await cache.put(HASHES_KEY, new Response(JSON.stringify(FILES)));
    // Primera instalación, o primer cambio desde el sistema antiguo (que se activaba solo): se activa ya.
    if (!olderHashes || legacy) self.skipWaiting();
  } catch (error) {
    await caches.delete(CACHE);
    throw error;
  }
}

self.addEventListener('install', (event) => event.waitUntil(installBuild()));
