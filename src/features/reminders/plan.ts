import { Platform } from 'react-native';

import { daysLabel } from '@/features/learning/streak';
import { getStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import { planStrings } from './planStrings';
import { NIGHTS_MAX, type PushTrack } from './pushTrack';
import type { PlannedNotification, PlannedReminder, ReminderPrefs, StreakState } from './schedule';
import { goldenHour, RANK_GAP_MAX, type SmartContext } from './smart';
import { smartStrings } from './smartStrings';
import { reminderStrings } from './strings';

/**
 * El calendario nuevo (prueba «avisos-nuevos»). Todo se programa en el teléfono, en su hora local, para los
 * próximos 30 días y suponiendo que no vuelve a entrar; se rehace al abrir la app y al practicar.
 *
 * Cada día tiene un turno (la hora que eligió) y, si la racha está en juego, la última llamada de las 21.
 * Si en el turno coinciden varios, sale el de más arriba de {@link TURN_ORDER}.
 */
export type PlanType =
  | 'coach_item'
  | 'second_day'
  | 'streak'
  | 'streak_lost'
  | 'mission'
  | 'chest'
  | 'rank_near'
  | 'last_ranked_lost'
  | 'energy_full'
  | 'word'
  | 'comeback'
  | 'first_lesson'
  | 'goodbye';

export const TURN_ORDER: readonly PlanType[] = [
  'coach_item',
  'second_day',
  'streak',
  'streak_lost',
  'mission',
  'chest',
  'rank_near',
  'last_ranked_lost',
  'energy_full',
  'word',
  'comeback',
  'first_lesson',
  'goodbye',
];

/** Lo que el calendario nuevo sabe además de lo que ya sabía el de siempre. */
export interface PlanContext extends SmartContext {
  /** Nunca terminó una práctica, y cuándo creó la cuenta. */
  neverPracticed: boolean;
  signedUpAt: number | null;
  /** Se quedó en cero de energía (sin Plus) y cuándo vuelve a estar llena. */
  energyFullAt: number | null;
  energyMax: number;
  lastRanked: { at: number; lost: boolean } | null;
  /** Lo que más juega últimamente es Ranked. */
  prefersRanked: boolean;
  nextLessonId: string | null;
  /** La palabra de cada día (YYYY-MM-DD) y, si falta, otras de su curso. */
  words: { id: string; text: string; day: string | null }[];
}

export interface PlanInput extends StreakState {
  now: Date;
  prefs: ReminderPrefs;
  ctx: PlanContext;
  practiceTimes: readonly number[];
  track: PushTrack;
  /** Le toca «Tu racha muere en 40 minutos» en lugar de la última llamada. */
  lastMoment?: boolean;
  trial?: PlannedReminder | null;
  os?: string;
}

export const LAST_CALL_HOUR = 21;
const FIRST_HOUR = 9;
export const DEFAULT_TURN_HOUR = 14;
export const GOODBYE_DAY = 30;
/** Días sin entrar en los que puede haber turno. */
const TURN_DAYS = [0, 1, 2, 3, 4, 5, 6, 7, 10, 14, 21, GOODBYE_DAY];
const WORD_DAYS = [3, 5, 7];
const COMEBACK_DAYS = [2, 4, 6, 10, 14, 21];
const FIRST_LESSON_DAYS = [1, 2, 4, 7];
/** Desde qué racha vale la pena decir que se cortó. */
const STREAK_LOST_MIN = 3;

const DAY = 86_400_000;
const atHour = (now: Date, day: number, hour: number, minute = 0) =>
  new Date(now.getFullYear(), now.getMonth(), now.getDate() + day, hour, minute);
/** Días de calendario entre dos momentos (sin contar horas: un cambio de hora no mueve el día). */
const daysBetween = (from: Date, to: Date) =>
  Math.round(
    (Date.UTC(to.getFullYear(), to.getMonth(), to.getDate()) -
      Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())) /
      DAY,
  );
const isoDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** La hora del turno: la que eligió; si no, la de su costumbre (3 días distintos) o las 14. */
export function turnTime(
  prefs: ReminderPrefs,
  practiceTimes: readonly number[],
  now: Date,
): { hour: number; minute: number } {
  const hour = prefs.chosen
    ? prefs.hour
    : (goldenHour(practiceTimes, now, { distinctDays: true }) ?? DEFAULT_TURN_HOUR);
  if (hour < FIRST_HOUR) return { hour: FIRST_HOUR, minute: 0 };
  if (hour >= LAST_CALL_HOUR) return { hour: LAST_CALL_HOUR, minute: 0 };
  return { hour, minute: prefs.chosen ? prefs.minute : 0 };
}

/**
 * Días en que la racha está en juego si no practica más. `last` es el que de verdad la corta: antes, cada
 * protector libre cubre uno.
 */
function streakDaysAtRisk(input: StreakState) {
  if (input.streakDays <= 0) return null;
  const first = input.activeToday ? 1 : 0;
  // Con protectores ya comprometidos en días que faltó no se cuenta con ninguno más.
  const free = input.activeToday || input.freezePending === 0 ? input.streakFreezes : 0;
  return { first, last: first + free };
}

/** ¿Hoy le puede tocar el de último momento? (para entrar en la prueba sólo si corresponde). */
export function lastMomentEligible(input: Pick<PlanInput, 'prefs' | 'track'> & StreakState) {
  const risk = streakDaysAtRisk(input);
  const choseNight = Boolean(input.prefs.chosen) && input.prefs.hour >= LAST_CALL_HOUR;
  return Boolean(
    risk && risk.first === risk.last && !choseNight && input.track.nights < NIGHTS_MAX,
  );
}

export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{([^}]+)\}/g, (all, key: string) =>
    values[key] === undefined ? all : String(values[key]),
  );

export function planAvisos(input: PlanInput): PlannedNotification[] {
  const { now, prefs, ctx, track, streakDays, activeToday, trial, os = Platform.OS } = input;
  const t = getStrings(planStrings);
  const variants = { ...track.variants };
  /** La versión que no salió la última vez: así no hay dos iguales seguidos. */
  const variantFor = (type: string): 'a' | 'b' => {
    const v = variants[type] === 'a' ? 'b' : 'a';
    variants[type] = v;
    return v;
  };

  const risk = streakDaysAtRisk(input);
  const turn = turnTime(prefs, input.practiceTimes, now);
  const lastMoment = Boolean(input.lastMoment) && lastMomentEligible(input);
  const lesson = ctx.nextLessonId ? `/lesson/${ctx.nextLessonId}` : '/';
  const usual = ctx.prefersRanked ? '/ranked' : lesson;
  const oneDay = streakDays === 1;
  const plan: PlannedNotification[] = [];

  const lastCall = (day: number): PlannedNotification => {
    if (lastMoment) {
      const { many, one } = os === 'android' ? t.last_moment_android : t.last_moment_ios;
      const text = oneDay ? one : many;
      return {
        // Android puede entregarlo hasta una hora tarde: sale antes y no dice los minutos.
        date: os === 'android' ? atHour(now, day, 22, 50) : atHour(now, day, 23, 20),
        kind: 'streak',
        type: 'last_moment',
        variant: os === 'android' ? 'android' : 'ios',
        route: usual,
        title: fill(text.title, { días: streakDays }),
        body: text.body,
      };
    }
    const date = atHour(now, day, LAST_CALL_HOUR);
    if (day < risk!.last) {
      return {
        date,
        kind: 'streak',
        type: 'last_call',
        variant: 'saved',
        route: usual,
        title: t.savedTitle,
        body: getStrings(reminderStrings).streakAlertSaved(daysLabel(streakDays)),
      };
    }
    // En Android siempre la b: «quedan 3 horas» dejaría de ser cierto si llega tarde.
    const variant = os === 'android' ? 'b' : variantFor('last_call');
    const text = t.last_call[variant];
    return {
      date,
      kind: 'streak',
      type: 'last_call',
      variant,
      route: usual,
      title: fill(oneDay ? text.titleOne : text.title, { días: streakDays }),
      body: text.body,
    };
  };

  /** El aviso de ese tipo para ese día, o null si no corresponde. */
  const build = (
    type: PlanType,
    day: number,
    date: Date,
  ): Pick<PlannedNotification, 'title' | 'body' | 'route' | 'variant'> | null => {
    const from = (
      key: Exclude<PlanType, 'coach_item' | 'mission' | 'chest'>,
      route: string,
      values: Record<string, string | number> = {},
    ) => {
      const variant = variantFor(key);
      const text = t[key][variant];
      return { title: fill(text.title, values), body: fill(text.body, values), route, variant };
    };
    const fromToday = (
      pair: [{ title: string; body: string }, { title: string; body: string }],
    ) => {
      const variant = variantFor(type);
      return { ...pair[variant === 'a' ? 0 : 1], route: '/missions', variant };
    };
    const sinceRanked = ctx.lastRanked ? daysBetween(new Date(ctx.lastRanked.at), date) : day;
    const atRisk = risk !== null && day >= risk.first && day <= risk.last;

    switch (type) {
      case 'coach_item': {
        if (!ctx.coachItem) return null;
        const [y, m, d] = ctx.coachItem.on.split('-').map(Number);
        if (new Date(y!, m! - 1, d! + 1).toDateString() !== date.toDateString()) return null;
        const c = getStrings(coachMomentsStrings);
        return {
          title: c.pushTitle,
          body: c.pushBody(ctx.coachItem.text),
          route: '/practice',
          variant: 'a',
        };
      }
      case 'second_day':
        return streakDays === 1 && day === risk?.first ? from(type, lesson) : null;
      case 'streak':
        return streakDays >= 2 && atRisk ? from(type, usual, { días: streakDays }) : null;
      case 'streak_lost':
        return streakDays >= STREAK_LOST_MIN && risk && day === risk.last + 1
          ? from(type, lesson, { días: streakDays })
          : null;
      case 'mission':
        return day === 0 && ctx.missionLeft
          ? fromToday(getStrings(smartStrings).mission(ctx.missionLeft))
          : null;
      case 'chest':
        return day === 0 && ctx.chestReady ? fromToday(getStrings(smartStrings).chest()) : null;
      case 'rank_near':
        return ctx.rankGap && ctx.rankGap.points <= RANK_GAP_MAX && sinceRanked >= 2
          ? from(type, '/ranked', { puntos: ctx.rankGap.points, rango: ctx.rankGap.next })
          : null;
      case 'last_ranked_lost':
        return ctx.lastRanked?.lost && sinceRanked >= 2 ? from(type, '/ranked') : null;
      case 'energy_full':
        return day >= 2 && ctx.energyFullAt !== null && ctx.energyFullAt <= date.getTime()
          ? from(type, lesson)
          : null;
      case 'word': {
        if (ctx.neverPracticed || !WORD_DAYS.includes(day)) return null;
        const extra = ctx.words.filter((w) => w.day === null);
        const word = ctx.words.find((w) => w.day === isoDay(date)) ?? extra[day % extra.length];
        return word
          ? from(type, `/practice?word=${word.id}`, {
              bandera: ctx.language.flag,
              palabra: word.text,
            })
          : null;
      }
      case 'comeback':
        return COMEBACK_DAYS.includes(day) &&
          !(ctx.neverPracticed && day < FIRST_LESSON_DAYS.at(-1)!)
          ? from(type, lesson, { idioma: ctx.language.name, días: day })
          : null;
      case 'first_lesson':
        return ctx.neverPracticed &&
          ctx.signedUpAt !== null &&
          FIRST_LESSON_DAYS.includes(daysBetween(new Date(ctx.signedUpAt), date))
          ? from(type, lesson)
          : null;
      case 'goodbye':
        return day === GOODBYE_DAY ? from(type, '/') : null;
    }
  };

  let previous: { day: number; type: PlanType } | null = null;
  for (const day of TURN_DAYS) {
    // Si ya practicó, ese día no recibe nada más.
    if (day === 0 && activeToday) continue;
    // Los días que cubre un protector llevan última llamada sólo la primera noche.
    const nightly = risk && (day === risk.first || day === risk.last) ? lastCall(day) : null;
    if (nightly && nightly.date > now) plan.push(nightly);

    const date = atHour(now, day, turn.hour, turn.minute);
    // Desde el segundo día sin entrar, uno solo; y quien elige las 21, también.
    if (nightly && (day >= 2 || nightly.date.getTime() === date.getTime())) continue;
    if (!prefs.enabled || date <= now || date.getTime() < track.pausedUntil) continue;
    for (const type of TURN_ORDER) {
      if (day === GOODBYE_DAY && type !== 'goodbye') continue;
      // Sin repetir el mismo tipo dos días seguidos (first_lesson tiene sus propios días).
      const repeated = previous?.day === day - 1 && previous.type === type;
      if (day >= 2 && repeated && type !== 'first_lesson') continue;
      const message = build(type, day, date);
      if (!message) continue;
      plan.push({ date, kind: 'smart', type, ...message });
      previous = { day, type };
      break;
    }
  }

  // El aviso de que termina la prueba de Plus es el único de su día.
  const all: PlannedNotification[] = trial
    ? [
        ...plan.filter((p) => p.date.toDateString() !== trial.date.toDateString()),
        {
          ...trial,
          kind: 'trial',
          type: 'trial_ending',
          variant: 'a',
          route: '/trial-reminder',
        },
      ]
    : plan;
  return all.sort((a, b) => a.date.getTime() - b.date.getTime());
}
