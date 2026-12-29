import type { SessionItem } from '@shared/coachPlan';
import { revengeOf, topicCopy } from '@shared/coachPlan';
import type { PlanSession } from '@shared/coachPlanService';

import { colors } from '@/design-system';

import type { PlanCopy } from './copy';
import { daysBetween } from './result';

const clip = (s: string, max = 44) => (s.length > max ? `${s.slice(0, max - 1)}…` : s);

/** La falló practicando con el Coach, no en una lección ni en una Ranked. */
export const fromCoach = (i: Pick<SessionItem, 'origin' | 'by_coach'>) =>
  i.origin === 'coach' || i.by_coach === true;

/** De dónde salió cada ejercicio. Lo que había puesto no se dice antes de responder: da pistas. */
export function originLabel(
  t: PlanCopy,
  item: SessionItem | undefined,
  topic: string | null,
  today: string,
): string | null {
  if (!item) return null;
  if (item.review) {
    return item.state === 1 && item.last_ok_on
      ? t.again(daysBetween(item.last_ok_on, today))
      : t.againMissed;
  }
  if (item.new) return t.newWord;
  if (item.origin === 'ranked') return t.fromRanked(item.opponent ?? null);
  if (item.origin === 'lesson') return t.fromLesson;
  if (item.failed_at && !item.quiz && fromCoach(item)) return t.fromCoach;
  if (item.origin === 'word') return item.failed_at ? t.fromLesson : t.fromWord;
  // «Corrige tu error»: la consigna ya la muestra.
  if (item.fix && item.given) return t.fromQuiz(clip(item.given));
  if (item.failed_at) return t.fromQuizOnly;
  return topic ? t.fromTopic(topic) : null;
}

/** Un color por rival, en el orden en que aparecen. */
const RIVAL_COLORS = [colors.primarySoft, '#38BDF8', '#F472B6', '#FB923C'];
const LESSON_COLOR = '#FB7185';

export function sessionBadges(t: PlanCopy, session: PlanSession, today: string) {
  const out: Record<string, { label: string; color: string }> = {};
  const battles = [...new Set(session.exercises.map((e) => revengeOf(session.items[e.id])))].filter(
    Boolean,
  );
  for (const { id } of session.exercises) {
    const item = session.items[id];
    const key = session.topicOf[id];
    const topic = key ? session.topics[key] : undefined;
    const title =
      key && topic && 'pattern' in topic ? topicCopy(key, topic, session.course).title : null;
    const label = originLabel(t, item, title, today);
    if (!label) continue;
    out[id] = {
      label,
      color: item?.review
        ? colors.success
        : item?.origin === 'ranked'
          ? RIVAL_COLORS[Math.max(0, battles.indexOf(revengeOf(item))) % RIVAL_COLORS.length]!
          : item?.failed_at
            ? LESSON_COLOR
            : colors.gold,
    };
  }
  return out;
}
