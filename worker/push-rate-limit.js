import { HttpError } from './http.js';
import { PARENT } from './auth-rules.js';

export const MAX_PARENT_PUSH_PER_HOUR = 20;
const HOUR_MS = 60 * 60 * 1000;

/**
 * Límite de avisos a los padres por perfil: como mucho 20 cada hora natural.
 * Reutiliza la tabla alert_cooldown (tag "push:<perfil>:<hora>", y `skipped` hace de contador): no hace falta tabla nueva.
 * Los padres no tienen límite. Si la tabla no existe, tampoco (mejor un aviso de más que ninguno).
 */
export async function assertPushRate(db, session, target, now = Date.now()) {
  if (target !== 'parents' || session.owner === PARENT) return;
  const tag = `push:${session.owner}:${Math.floor(now / HOUR_MS)}`;
  try {
    await db
      .prepare('INSERT INTO alert_cooldown (tag, last_sent, skipped) VALUES (?, ?, 1) ON CONFLICT(tag) DO UPDATE SET skipped = skipped + 1, last_sent = excluded.last_sent')
      .bind(tag, new Date(now).toISOString())
      .run();
    const row = await db.prepare('SELECT skipped FROM alert_cooldown WHERE tag = ?').bind(tag).first();
    if (row.skipped === 1) {
      await db.prepare("DELETE FROM alert_cooldown WHERE tag LIKE 'push:%' AND last_sent < ?").bind(new Date(now - 2 * HOUR_MS).toISOString()).run(); // limpia horas pasadas
    }
    if (row.skipped > MAX_PARENT_PUSH_PER_HOUR) throw new HttpError(429, 'Demasiados avisos seguidos. Inténtalo más tarde.');
  } catch (err) {
    if (err instanceof HttpError) throw err;
  }
}
