import type { Href } from 'expo-router';

/** Desde dónde se abre /plus: va en plus_viewed y purchase_started. */
export const PLUS_SOURCES = [
  'no_energy',
  'energy_panel',
  'challenge_friend',
  'party',
  'coach',
  'coach_session',
  'coach_result',
  'coach_day',
  // El plan: final del segundo día gratis, un día con candado, la tarjeta de hoy cerrada,
  // «Seguir hoy con Plus» y la presentación de sus errores.
  'coach_day_two',
  'coach_locked_day',
  'coach_today',
  'coach_continue_today',
  'coach_intro',
  'ranked_analysis',
  'ranked_training',
  'review_topics',
  'review',
  'cosmetics',
  'profile',
  'settings',
  'widgets',
] as const;
export type PlusSource = (typeof PLUS_SOURCES)[number];

/**
 * Todas abren la misma pantalla con el anual elegido; de `source` salen lo que muestra arriba y la primera
 * fila de la tabla (screen/hero.ts). Con `focus: 'energy'` llega quien viene de «sin energía».
 */
export function plusHref(source: PlusSource, focus?: 'energy') {
  return {
    pathname: '/plus',
    params: focus ? { source, focus } : { source },
  } as const satisfies Href;
}

/** Desde el análisis de una partida: cuántos falló ahí. */
export const plusAfterMatch = (missed: number) =>
  ({
    pathname: '/plus',
    params: { source: 'ranked_analysis' satisfies PlusSource, missed: String(missed) },
  }) as const satisfies Href;

export function plusSource(param: string | string[] | undefined): PlusSource | 'other' {
  return PLUS_SOURCES.find((s) => s === param) ?? 'other';
}
