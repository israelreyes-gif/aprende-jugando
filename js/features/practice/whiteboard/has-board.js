import { getSubject } from '../../../content/registry.js';

/** ¿Las preguntas de esta asignatura llevan pizarra? (se decide en `board` de content/subjects.js) */
export const hasBoard = (subjectId) => Boolean(getSubject(subjectId)?.board);
