import type { WordDay } from '@/features/learning/api';
import type { getStrings } from '@/i18n';
import type { coachMomentsStrings } from '@/i18n/screens/coachMoments';
import { deviceStorage } from '@/lib/secureStorage';

import type { CoachHomeOn } from './api';

type MomentsCopy = ReturnType<typeof getStrings<(typeof coachMomentsStrings)['es']>>;

/** Hoy tiene un día para hacer, y va por la segunda lección, tiene 3 errores o ya empezó el plan. */
export const learnCardReady = (home: CoachHomeOn, lessonsDone: number) =>
  Boolean(home.supported && home.plan && home.today.status === 'ready') &&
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

/** Cuándo cerró la tarjeta de Aprender (YYYY-MM-DD) y si fue el segundo día seguido. */
export interface CardClosed {
  day: string | null;
  paused: boolean;
}

/** Cerrarla dos días seguidos la saca por estos días. */
export const CARD_PAUSE_DAYS = 7;
const DAY_MS = 86_400_000;
const daysSince = (day: string, today: string) => (Date.parse(today) - Date.parse(day)) / DAY_MS;

export const closeCard = (closed: CardClosed, today: string): CardClosed => ({
  day: today,
  paused: closed.day !== null && daysSince(closed.day, today) === 1,
});

/** Vuelve al día siguiente; en pausa, después de 7 días enteros sin verla. */
export function cardHidden({ day, paused }: CardClosed, today: string): boolean {
  if (!day) return false;
  const days = daysSince(day, today);
  return days >= 0 && days <= (paused ? CARD_PAUSE_DAYS : 0);
}

/** Cuántas veces la dejó pasar y el último día que la vio (YYYY-MM-DD). */
export interface NoticeSeen {
  day: string | null;
  ignored: number;
}

export const MAX_IGNORED = 3;

/** Algo que se recuerda en el teléfono, por cuenta. Si no se puede leer, como si nunca hubiera pasado. */
function remembered<T extends { day: string | null }>(name: string, none: T) {
  const key = (userId: string) => `polygo.${name}.${userId}`;
  const load = async (userId: string): Promise<T> => {
    try {
      const raw = await deviceStorage.getItem(key(userId));
      return raw ? { ...none, ...(JSON.parse(raw) as Partial<T>) } : none;
    } catch {
      return none;
    }
  };
  const save = (userId: string, value: T) =>
    deviceStorage.setItem(key(userId), JSON.stringify(value)).catch(() => {});
  /** Un día más viejo: acompaña a «Pasar al día siguiente» del panel interno. */
  const age = async (userId: string) => {
    const value = await load(userId);
    if (!value.day) return;
    const day = new Date(Date.parse(value.day) - DAY_MS).toISOString().slice(0, 10);
    await save(userId, { ...value, day });
  };
  return { load, save, age };
}

const notice = remembered<NoticeSeen>('coach-lesson-notice', { day: null, ignored: 0 });
const card = remembered<CardClosed>('coach-learn-card', { day: null, paused: false });
export const { load: loadNotice, save: saveNotice } = notice;
export const { load: loadCard, save: saveCard } = card;
export const ageMoments = (userId: string) => Promise.all([notice.age(userId), card.age(userId)]);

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
