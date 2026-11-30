import { listReleased } from '../../data/release.repo.js';

/** ¿Ha liberado la familia este tema de este curso para este perfil? (el mismo tema puede existir en otro curso) */
export async function isTopicReleased(profileId, courseId, subjectId, topicId) {
  const rows = await listReleased(profileId, { subjectId });
  return rows.some((row) => row.course_id === courseId && row.topic_id === topicId);
}
