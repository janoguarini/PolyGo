import type { SessionItem } from '@shared/coachPlan';
import { topicCopy } from '@shared/coachPlan';
import type { PlanSession } from '@shared/coachPlanService';

import { colors } from '@/design-system';

import type { PlanCopy } from './copy';
import { daysBetween } from './result';

const clip = (s: string, max = 44) => (s.length > max ? `${s.slice(0, max - 1)}…` : s);

/** De dónde salió cada ejercicio, con un dato suyo. */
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
  const given = item.given && item.given !== item.expected ? clip(item.given) : null;
  if (item.origin === 'ranked') return t.fromRanked(item.opponent ?? null);
  if (item.origin === 'lesson') return t.fromLesson(given);
  if (item.origin === 'word') return item.failed_at ? t.fromLesson(null) : t.fromWord;
  if (given) return t.fromQuiz(given);
  return topic ? t.fromTopic(topic) : null;
}

export function sessionBadges(t: PlanCopy, session: PlanSession, today: string) {
  const out: Record<string, { label: string; color: string }> = {};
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
          ? colors.primarySoft
          : item?.failed_at
            ? '#FB7185'
            : colors.gold,
    };
  }
  return out;
}
