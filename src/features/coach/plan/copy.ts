import { coachPlanStrings } from '@/i18n/screens/coachPlan';
import { useStrings } from '@/i18n';

import type { CoachDay, CoachHomeOn } from './api';

export type PlanCopy = ReturnType<typeof usePlanCopy>;
export const usePlanCopy = () => useStrings(coachPlanStrings);

/** Lo que dura un día del plan (unos 10 ejercicios). */
export const PLAN_MINUTES = 5;

/** «Hoy, día 1» sin tema en la primera semana = las 6 preguntas. */
const isQuiz = (d: CoachDay) => d.day === 1 && !d.title;

export function dayTitle(t: PlanCopy, d: CoachDay): string {
  switch (d.kind) {
    case 'check':
      return d.title ? t.check(d.title) : t.checkOpen;
    case 'mistakes':
      return t.mistakes;
    case 'before_after':
      return t.beforeAfter;
    default:
      return d.title ?? (isQuiz(d) ? t.quiz : t.open);
  }
}

/** Por qué le toca esto: siempre un dato suyo, nunca una frase inventada. */
export function dayReason(t: PlanCopy, d: CoachDay): string {
  if (d.kind === 'check') return t.whyCheck;
  if (d.kind === 'mistakes') return t.whyMistakes;
  if (d.kind === 'before_after') return t.whyBefore;
  const r = d.reason;
  if (!d.title || !r) return isQuiz(d) ? t.whyQuiz : t.whyOpen;
  if (r.ranked === 0) return t.whyLessons(r.lessons);
  return r.lessons === 0 ? t.whyRanked(r.ranked, r.opponent) : t.whyBoth(r.times);
}

export const todayOf = (home: CoachHomeOn): CoachDay | null =>
  home.plan?.days.find((d) => d.day === home.today.day) ?? null;

/** «Mañana: …», o null si la semana terminó y todavía no se armó la otra. */
export const nextTitle = (t: PlanCopy, home: CoachHomeOn): string | null => {
  const next = todayOf(home);
  return next ? t.tomorrow(dayTitle(t, next)) : null;
};
