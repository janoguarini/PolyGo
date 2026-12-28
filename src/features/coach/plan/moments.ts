import type { WordDay } from '@/features/learning/api';
import type { getStrings } from '@/i18n';
import type { coachMomentsStrings } from '@/i18n/screens/coachMoments';
import { deviceStorage } from '@/lib/secureStorage';

import type { CoachHomeOn } from './api';

type MomentsCopy = ReturnType<typeof getStrings<(typeof coachMomentsStrings)['es']>>;

/** Desde la segunda lección, con 3 errores o con el plan empezado. */
export const learnCardReady = (home: CoachHomeOn, lessonsDone: number) =>
  Boolean(home.supported && home.plan) &&
  (lessonsDone >= 2 ||
    home.counts.to_train >= 3 ||
    home.plan!.week > 1 ||
    home.plan!.days.some((d) => d.done_on));

/** De dónde salió la palabra. null: ya la vio y no la falló, no hay nada que contar. */
export function wordReason(t: MomentsCopy, d: Pick<WordDay, 'reason' | 'seen'>): string | null {
  const r = d.reason;
  if (!r) return d.seen ? null : t.wordNew;
  if (r.origin === 'ranked') {
    return r.given ? t.wordChose(r.opponent, r.given) : t.wordMissed(r.opponent);
  }
  return t.wordLesson(r.lesson, r.given);
}

/** Cuántas veces la dejó pasar y el último día que la vio (YYYY-MM-DD). */
export interface NoticeSeen {
  day: string | null;
  ignored: number;
}

export const MAX_IGNORED = 3;
const NONE: NoticeSeen = { day: null, ignored: 0 };
const key = (userId: string) => `polygo.coach-lesson-notice.${userId}`;

export async function loadNotice(userId: string): Promise<NoticeSeen> {
  try {
    const raw = await deviceStorage.getItem(key(userId));
    return raw ? { ...NONE, ...(JSON.parse(raw) as Partial<NoticeSeen>) } : NONE;
  } catch {
    return NONE;
  }
}

export const saveNotice = (userId: string, seen: NoticeSeen) =>
  deviceStorage.setItem(key(userId), JSON.stringify(seen)).catch(() => {});

/** Tiene errores para entrenar y todavía no hizo el día 1 (y puede hacerlo). */
export const noticeApplies = (home: CoachHomeOn | null) =>
  Boolean(
    home?.supported &&
    home.plan &&
    home.plan.week === 1 &&
    !home.plan.days.some((d) => d.done_on) &&
    home.today.status === 'ready' &&
    home.counts.to_train >= 3,
  );

/** Una vez por día, y nunca más después de dejarla pasar 3 veces. */
export const noticeAllowed = (seen: NoticeSeen, today: string) =>
  seen.day !== today && seen.ignored < MAX_IGNORED;
