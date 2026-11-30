import { bestAttempt, recentPct, reinforceLevel } from '../parents/stats.logic.js';

/** Resume lo liberado, lo estudiado, el mejor intento, el % reciente (el de la regla del 75 %) y el nivel de refuerzo de cada tema. */
export function buildProgress(topics, studiedRows, sessions, releasedRows, courseId) {
  const ofCourse = (rows) => rows.filter((row) => row.course_id === courseId); // el mismo tema puede existir en otro curso
  const sessionsOf = (topic) => ofCourse(sessions).filter((s) => s.topic_id === topic.id);
  return {
    released: new Set(ofCourse(releasedRows).map((row) => row.topic_id)),
    studied: new Set(ofCourse(studiedRows).map((row) => row.topic_id)),
    best: new Map(topics.map((topic) => [topic.id, bestAttempt(sessionsOf(topic))])),
    recent: new Map(topics.map((topic) => [topic.id, recentPct(sessionsOf(topic))])),
    level: new Map(topics.map((topic) => [topic.id, reinforceLevel(recentPct(sessionsOf(topic)))])),
  };
}
