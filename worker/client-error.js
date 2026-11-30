import { HttpError, json } from './http.js';
import { alertParents } from './error-alert.js';

const clean = (value, max) => String(value ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

/**
 * POST /client-error: la app avisa de un fallo inesperado en el navegador.
 * Body { screen, message }. El aviso a los padres es siempre de la misma etiqueta ("Navegador"), así que
 * avisa como mucho una vez cada 15 minutos (alert-cooldown.js) por muchos fallos que mande alguien.
 */
export async function handleClientError(request, env, cors, ctx) {
  if (request.method !== 'POST') throw new HttpError(405, 'Método no permitido');
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') throw new HttpError(400, 'Cuerpo no válido');
  const screen = clean(body.screen, 60) || 'pantalla desconocida';
  const message = clean(body.message, 150) || 'error sin mensaje';
  const task = alertParents(env, { where: 'Navegador', title: 'Error en la app', detail: `${screen} · ${message}` });
  if (ctx?.waitUntil) ctx.waitUntil(task);
  else await task;
  return json({ ok: true }, 200, cors);
}
