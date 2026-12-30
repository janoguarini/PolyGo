import type { CoachHomeOn } from '@/features/coach/plan/api';

/**
 * Qué muestra la tarjeta de /plus, según por dónde entró la persona y lo que ya tiene (lógica pura).
 * Con el Coach apagado para ella nunca salen los 7 días ni el cofre.
 */
export type HeroId = 'energy' | 'match' | 'week' | 'errors' | 'new' | 'plain';

export interface Hero {
  id: HeroId;
  /** El número grande (energía: la que tiene ahora). */
  big: number;
  /** Los 7 días de su semana; null: no van. */
  week: { done: number[]; marks: number[] } | null;
}

export interface HeroInput {
  source: string;
  /** La que tiene de verdad. */
  energy: number;
  /** Cuántos falló en la partida que estaba mirando. */
  missed: number | null;
  /** null: no llegó. */
  coach: CoachHomeOn | { enabled: false } | null;
}

/** El día del cofre. */
export const CHEST_DAY = 7;
/** Desde cuántos errores por entrenar se muestra el número. */
export const MIN_ERRORS = 3;

export function pickHero({ source, energy, missed, coach }: HeroInput): Hero {
  const battery = { big: energy, week: null };
  if (source === 'no_energy' || source === 'energy_panel') return { id: 'energy', ...battery };

  const on = coach?.enabled && coach.supported ? coach : null;
  const days = on?.plan?.days ?? [];
  const done = days.filter((d) => d.done_on).map((d) => d.day);
  const topics = days
    .filter((d) => d.kind === 'topic' && (d.topic_key || d.title))
    .map((d) => d.day);

  if (source === 'ranked_analysis' && missed !== null && missed > 0) {
    const week = days.length > 0 ? { done: [], marks: topics.slice(0, missed) } : null;
    return { id: 'match', big: missed, week };
  }
  if (!on) return { id: 'plain', ...battery };
  if (done.length > 0 && done.length < CHEST_DAY)
    return { id: 'week', big: done.length, week: { done, marks: [] } };
  if (days.length > 0 && on.counts.to_train >= MIN_ERRORS)
    return { id: 'errors', big: on.counts.to_train, week: { done: [], marks: topics } };
  return { id: 'new', big: CHEST_DAY, week: { done: [], marks: [] } };
}

export const FEATURES = ['coach', 'energy', 'match', 'ads', 'rooms', 'topic', 'widget'] as const;
export type Feature = (typeof FEATURES)[number];

const CAME_FOR: Record<string, Feature> = {
  no_energy: 'energy',
  energy_panel: 'energy',
  ranked_analysis: 'match',
  party: 'rooms',
  challenge_friend: 'rooms',
  review_topics: 'topic',
  widgets: 'widget',
};
/** La fila dorada: lo que vino a buscar. */
export const cameFor = (source: string): Feature => CAME_FOR[source] ?? 'coach';

/** Las filas, con la suya primero. En el teléfono más chico, «Repaso por tema» no entra (salvo que venga por eso). */
export const featureRows = (source: string, tight: boolean): Feature[] => {
  const mine = cameFor(source);
  const rows = [mine, ...FEATURES.filter((f) => f !== mine)];
  return tight && mine !== 'topic' ? rows.filter((f) => f !== 'topic') : rows;
};
