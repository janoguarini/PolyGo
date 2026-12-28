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
  'ranked_analysis',
  'ranked_training',
  'review_topics',
  'review',
  'cosmetics',
  'profile',
  'widgets',
] as const;
export type PlusSource = (typeof PLUS_SOURCES)[number];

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
