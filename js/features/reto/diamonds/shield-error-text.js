/** Texto para el aviso cuando no se pudo gastar un diamante: dice la causa según la respuesta del Worker. */
export function shieldErrorText(err) {
  const status = Number(err?.status) || 0;
  if (err?.code === 'auth') return 'Tu sesión ha caducado. Entra de nuevo con tu código.';
  if (status === 0) return 'Revisa la conexión e inténtalo de nuevo.';
  if (status === 409) return `Ese día ya tiene un diamante. (error ${status})`;
  if (status === 429) return `Demasiados intentos seguidos. Espera un poco e inténtalo de nuevo. (error ${status})`;
  if (status >= 500) return `El servidor no ha podido guardarlo. Díselo a papá o mamá. (error ${status})`;
  const detail = String(err?.message || '').trim();
  return detail ? `${detail}. (error ${status})` : `No se ha podido guardar. (error ${status})`;
}
