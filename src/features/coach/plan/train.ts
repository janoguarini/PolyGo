import { router, type Href } from 'expo-router';

import type { CoachHome } from '@shared/coachPlanService';

import { plusHref } from '@/features/plus/plusLink';
import { useStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import { useRankedMistakesPending } from '../rankedMistakes';
import { useCoachHome } from './api';
import { nextTitle, todayOf, usePlanCopy } from './copy';
import { trackCoach, useSeen } from './events';

/**
 * Entrenar errores: una sola puerta para toda la app. Con el Coach nuevo y en un curso con plan es el día
 * de hoy; con el interruptor apagado o en un curso sin plan, lo de siempre.
 */
export type TrainDoor =
  | { kind: 'classic' }
  /** Todavía no hizo ninguna lección: el plan empieza después de la primera. */
  | { kind: 'lesson' }
  /** `free`: cuál de sus días gratis usa al empezar. Nulo con Plus, o si ese día ya se contó. */
  | { kind: 'day'; day: number; free: { nth: number; of: number } | null }
  /** No le quedan días gratis. */
  | { kind: 'locked' }
  /** Hizo el de hoy. */
  | { kind: 'done' }
  /** Hizo el de hoy y tiene Plus: otra sesión con sus errores (coach-day con `extra`). */
  | { kind: 'loose' };

/** null mientras no se sabe. Sin red y sin nada guardado, lo de siempre (el servidor igual lo cuida). */
export function trainDoor(home: { data?: CoachHome; isLoading: boolean }): TrainDoor | null {
  const { data } = home;
  if (!data) return home.isLoading ? null : { kind: 'classic' };
  if (!data.enabled || !data.supported) return { kind: 'classic' };
  const day = todayOf(data);
  if (!data.plan) return { kind: 'lesson' };
  if (day && data.today.status === 'locked') return { kind: 'locked' };
  if (day && data.today.status === 'ready') {
    const of = data.trial_limit;
    const spends = !data.plus && !day.charged && data.trial_remaining > 0;
    return {
      kind: 'day',
      day: day.day,
      free: spends ? { nth: of - data.trial_remaining + 1, of } : null,
    };
  }
  // Con palabras nuevas y sin errores para hoy, «Entrenar mis errores» no abre nada.
  const errors = data.counts.to_train > 0 && (data.extra === undefined || data.extra === 'errors');
  return { kind: data.plus && errors ? 'loose' : 'done' };
}

/** «Seguir entrenando». Cada una es una pantalla nueva, también desde el final de otra. */
export const extraHref = (): Href => ({
  pathname: '/coach-day',
  params: { extra: String(Date.now()) },
});

export function trainHref(door: TrainDoor, classic: Href): Href {
  switch (door.kind) {
    case 'classic':
      return classic;
    case 'lesson':
      return '/';
    case 'day':
      return { pathname: '/coach-day', params: { day: String(door.day) } };
    case 'locked':
      return plusHref('coach_today');
    case 'loose':
      return extraHref();
    case 'done':
      return '/practice';
  }
}

/** Lo que muestra y hace el botón de entrenar errores, esté donde esté. */
export interface Training {
  door: TrainDoor;
  /** Errores por entrenar: los del Coach, o los de Ranked con el interruptor apagado. */
  count: number;
  /** «Te quedan 33 por entrenar». Nulo con el interruptor apagado: cada pantalla dice lo de siempre. */
  left: string | null;
  /** Qué pasa al tocar. Nulo si es lo de siempre. */
  title: string | null;
  /** Lo que conviene saber antes: gasta una gratis, hace falta Plus, qué toca mañana. */
  note: string | null;
  open: () => void;
}

export function useTraining(
  /** Desde dónde se toca (analítica). */
  place: 'ranked' | 'analysis' | 'errors',
  language: string | null | undefined,
  /** A dónde lleva lo de siempre desde esa pantalla. */
  classic: Href,
): Training | null {
  const t = usePlanCopy();
  const m = useStrings(coachMomentsStrings);
  const query = useCoachHome();
  const home = query.data?.enabled ? query.data : null;
  const door = trainDoor(query);
  const ranked = useRankedMistakesPending(door && !home ? language : null).data ?? 0;
  useSeen('plus_offer_shown', door?.kind === 'locked' ? { place } : null);
  if (!door) return null;

  // Desde el análisis de una partida no se empieza nada: lleva a la pestaña Coach, y ahí se decide.
  const toCoach = place === 'analysis' && (door.kind === 'day' || door.kind === 'loose');
  const count = home ? home.counts.to_train : ranked;
  const copy = (): { title: string | null; note: string | null } => {
    switch (door.kind) {
      case 'classic':
        return { title: null, note: null };
      case 'lesson':
        return { title: t.noLessonsCta, note: t.noLessons };
      case 'day':
        return {
          title: t.goToday,
          note: door.free && !toCoach ? t.free(door.free.nth, door.free.of) : null,
        };
      case 'locked':
        return { title: t.lockedCta, note: t.lockedWhy };
      case 'loose':
        return { title: t.trainErrors, note: null };
      case 'done':
        return {
          title: m.seeWeek,
          note: [`${t.done}.`, home && nextTitle(t, home)].filter(Boolean).join(' '),
        };
    }
  };
  return {
    door,
    count,
    left: home ? (count > 0 ? t.toTrain(count) : t.noneToTrain) : null,
    ...copy(),
    open: () => {
      if (home) {
        if (door.kind === 'locked') trackCoach('plus_offer_tapped', { place });
        else trackCoach('coach_card_tapped', { place, status: door.kind });
      }
      if (toCoach) {
        router.dismissTo('/practice');
        return;
      }
      const href = trainHref(door, classic);
      // Las pestañas no se apilan encima de esta pantalla.
      if (door.kind === 'done' || door.kind === 'lesson') router.navigate(href);
      else router.push(href);
    },
  };
}
