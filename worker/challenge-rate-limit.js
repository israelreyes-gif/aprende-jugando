import { HttpError } from './http.js';

export const MAX_CHALLENGES_PER_MINUTE = 10;
const MINUTE_MS = 60 * 1000;

async function shortHash(text) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  return [...bytes.slice(0, 6)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Límite de desafíos de Face ID que puede pedir una misma dirección IP: 10 por minuto (entrar necesita 1 o 2).
 * passkey-challenge de tipo "login" es público; sin esto, quien lo repita llena la tabla y expulsa los desafíos de los demás.
 * Guarda solo un resumen de la IP, no la IP, en alert_cooldown (etiqueta "pkc:<resumen>:<minuto>"). Sin cabecera de IP
 * (pruebas locales) o sin la tabla, no limita.
 */
export async function assertChallengeRate(db, request, now = Date.now()) {
  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return;
  const tag = `pkc:${await shortHash(ip)}:${Math.floor(now / MINUTE_MS)}`;
  try {
    await db
      .prepare('INSERT INTO alert_cooldown (tag, last_sent, skipped) VALUES (?, ?, 1) ON CONFLICT(tag) DO UPDATE SET skipped = skipped + 1, last_sent = excluded.last_sent')
      .bind(tag, new Date(now).toISOString())
      .run();
    const row = await db.prepare('SELECT skipped FROM alert_cooldown WHERE tag = ?').bind(tag).first();
    if (row.skipped === 1) await db.prepare("DELETE FROM alert_cooldown WHERE tag LIKE 'pkc:%' AND last_sent < ?").bind(new Date(now - 10 * MINUTE_MS).toISOString()).run();
    if (row.skipped > MAX_CHALLENGES_PER_MINUTE) throw new HttpError(429, 'Demasiados intentos seguidos. Espera un minuto.');
  } catch (err) {
    if (err instanceof HttpError) throw err;
  }
}
