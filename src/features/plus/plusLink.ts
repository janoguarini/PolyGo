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
  'widgets',
] as const;
export type PlusSource = (typeof PLUS_SOURCES)[number];

/** Viene del Coach: la pantalla habla de la semana que empezó. */
export const fromCoach = (source: string) => source.startsWith('coach');

/** `focus: 'energy'`: abre con el plan mensual elegido y la energía primera en la tabla. */
export function plusHref(source: PlusSource, focus?: 'energy') {
  return {
    pathname: '/plus',
    params: focus ? { source, focus } : { source },
  } as const satisfies Href;
}

export function plusSource(param: string | string[] | undefined): PlusSource | 'other' {
  return PLUS_SOURCES.find((s) => s === param) ?? 'other';
}
