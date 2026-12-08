import { capital } from '../../was-were/lib/subjects.js';

/** Pista en presente afirmativo: "(negative · now: We can write)". Deja claro que se pide el pasado de can. */
export function withPresent(label, subject, activity) {
  return `${label.slice(0, -1)} · now: ${capital(subject.w)} can ${activity.en})`;
}
