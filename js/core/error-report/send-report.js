import { getConnection } from '../api/connection.js';
import { pickSession } from '../api/session-token.js';
import { screenOf } from './screen-of.js';
import { errorText, shouldReport } from './should-report.js';

const MAX_PER_VISIT = 3;
const sent = new Set();

/** Avisa al Worker de un fallo inesperado (sin esperar ni lanzar nunca). Como mucho 3 por visita y sin repetir el mismo. */
export function reportClientError(err) {
  try {
    if (!shouldReport(err)) return;
    const message = errorText(err);
    if (sent.size >= MAX_PER_VISIT || sent.has(message)) return;
    const { url, key } = getConnection();
    const { token } = pickSession('', undefined, undefined);
    if (!url || !key || !token) return;
    sent.add(message);
    fetch(`${url}/client-error`, {
      method: 'POST',
      keepalive: true,
      headers: { 'X-Api-Key': key, 'X-Session': token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ screen: screenOf(location.hash), message }),
    }).catch(() => {});
  } catch {
    /* avisar nunca debe provocar otro fallo */
  }
}
