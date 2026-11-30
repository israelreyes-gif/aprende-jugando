import { go } from '../router.js';
import { notify } from '../../shared/modal.js';
import { reportClientError } from './send-report.js';
import { shouldReport } from './should-report.js';

let showing = false;

async function friendlyNotice() {
  if (showing || document.querySelector('.modal')) return;
  showing = true;
  await notify({ kind: 'error', title: 'Algo ha fallado', message: 'No pasa nada. Vuelve al inicio e inténtalo otra vez.', button: 'Ir al inicio' });
  showing = false;
  go('#/');
}

function handle(err) {
  if (!shouldReport(err)) return;
  reportClientError(err);
  friendlyNotice().catch(() => {});
}

/** Red de seguridad: fallos inesperados del navegador. Avisa a los padres (reportClientError) y le dice a quien usa la app que vuelva al inicio. */
export function installErrorHandler() {
  window.addEventListener('error', (event) => {
    if (event.target !== window && event.target != null) return; // fallos de carga de recursos, no de código
    handle(event.error ?? event.message);
  });
  window.addEventListener('unhandledrejection', (event) => handle(event.reason));
}
