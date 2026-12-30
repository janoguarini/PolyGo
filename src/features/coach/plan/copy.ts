import { coachPlanStrings } from '@/i18n/screens/coachPlan';
import { useStrings } from '@/i18n';

import type { CoachDay, CoachHomeOn } from './api';

export type PlanCopy = ReturnType<typeof usePlanCopy>;
export const usePlanCopy = () => useStrings(coachPlanStrings);

/** Lo que dura un día del plan (unos 10 ejercicios). */
export const PLAN_MINUTES = 5;
/** Lo que duran las 6 preguntas. */
export const QUIZ_MINUTES = 1;

export function dayTitle(t: PlanCopy, d: CoachDay): string {
  switch (d.kind) {
    case 'check':
      return d.title ? t.check(d.title) : t.checkOpen;
    case 'mistakes':
      return t.mistakes;
    case 'before_after':
      return t.beforeAfter;
    default:
      return d.title ?? (d.done_on ? t.practiced : t.open);
  }
}

export const todayOf = (home: CoachHomeOn): CoachDay | null =>
  home.plan?.days.find((d) => d.day === home.today.day) ?? null;

/** El de hoy, sin tema: ya se sabe qué trae la sesión, sus errores sueltos o palabras nuevas. */
export function todayTitle(t: PlanCopy, home: CoachHomeOn, d: CoachDay): string {
  if (d.kind !== 'topic' || d.title) return dayTitle(t, d);
  if (home.counts.to_train > 0) return t.missed;
  return home.fresh ? t.newWords : dayTitle(t, d);
}

/** «Mañana: …», o null si la semana terminó y todavía no se armó la otra. */
export const nextTitle = (t: PlanCopy, home: CoachHomeOn): string | null => {
  const next = todayOf(home);
  return next ? t.tomorrow(dayTitle(t, next)) : null;
};
