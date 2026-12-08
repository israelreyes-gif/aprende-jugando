import { guardLeave } from './leave-guard.js';
import { h } from '../../core/dom.js';
import { reload } from '../../core/router.js';
import { paths } from '../../core/paths.js';
import { getCourse, getSubject, loadTopic } from '../../content/registry.js';
import { getProfile } from '../../data/profiles.repo.js';
import { savePractice } from '../../data/practice.repo.js';
import { pointsBurst } from '../points/ui/points-burst.js';
import { reportPoints } from '../points/ui/report-points.js';
import { sessionPoints } from '../points/session-points.js';
import { notifyParents } from '../push/parent-alerts/notify-parents.js';
import { practiceMessage } from '../push/parent-alerts/parent-messages.js';
import { buildSession } from '../../exercises/session.js';
import { isTopicReleased } from '../subjects/topic-access.js';
import { appHeader } from '../../shared/app-header.js';
import { texts } from '../../shared/i18n.js';
import { lockedView } from '../../shared/locked-view.js';
import { notFoundView } from '../../shared/not-found-view.js';
import { questionView } from './question-view.js';
import { resultView } from './result-view.js';

/** Curso en el que las preguntas llevan pizarra. */
const BOARD_COURSE = '4-primaria';

/** Sesión de ejercicios de un tema: pregunta a pregunta, con corrección inmediata. */
export async function practiceScreen({ pid, cid, sid, tid }) {
  const course = getCourse(cid);
  const subject = getSubject(sid);
  if (!course || !subject) return notFoundView();

  const [profile, loaded, released] = await Promise.all([getProfile(pid), loadTopic(cid, sid, tid), isTopicReleased(pid, cid, sid, tid)]);
  if (!profile || !loaded) return notFoundView();

  const t = texts(subject.lang);
  const { topic, exercises } = loaded;
  const topicsHref = paths.subject(pid, cid, sid, 'practice');
  if (!released) return lockedView({ t, subject, profile, topic, back: topicsHref });

  const body = h('div', { class: 'screen__body practice', lang: subject.lang });
  const view = h(
    'main',
    { class: 'screen', style: { '--tint': subject.tint, '--deep': subject.deep } },
    appHeader({ title: topic.title, sub: subject.name, back: topicsHref, profile }),
    body,
  );

  if (exercises.length === 0) {
    body.append(h('p', { class: 'note note--empty' }, t.noExercises), h('a', { class: 'btn btn--outline btn--block', href: topicsHref }, t.backToTopics));
    return view;
  }

  const questions = buildSession(exercises);
  const results = [];
  const startedAt = Date.now();
  let index = 0;
  let finished = false;
  guardLeave(view, { t, isActive: () => results.length > 0 && !finished });

  function showQuestion() {
    const question = questionView({
      q: questions[index], index, total: questions.length, t, board: cid === BOARD_COURSE,
      onChecked: (result) => results.push(result),
      onContinue: () => {
        index += 1;
        if (index < questions.length) showQuestion();
        else showResult();
      },
    });
    body.replaceChildren(...question.nodes);
    question.focus();
  }

  function showResult() {
    finished = true;
    const saveNote = h('p', { class: 'lead', role: 'status' }, '…');
    const result = sessionPoints(results.filter((r) => r.correct).length, results.length);
    const burst = pointsBurst({ result });
    savePractice({ profileId: pid, courseId: cid, subjectId: sid, topicId: tid, results, durationS: (Date.now() - startedAt) / 1000 })
      .then(({ queued }) => {
        saveNote.textContent = queued ? t.savedLater : t.saved;
        if (!queued) notifyParents(practiceMessage({ name: profile.name, topicTitle: topic.title, subjectName: subject.name, results }));
        reportPoints({ profile, delta: result.total, queued, burst });
      })
      .catch((err) => {
        console.error(err);
        saveNote.textContent = t.saveFailed;
      });

    body.replaceChildren(...resultView({ results, t, saveNote, pointsNode: burst.node, studyHref: paths.study(pid, cid, sid, tid), topicsHref, onRetry: reload }));
    window.scrollTo(0, 0);
  }

  showQuestion();
  return view;
}
