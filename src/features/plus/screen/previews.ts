import { simulatedHome } from '@/features/coach/plan/simulate';
import { forceAllowed } from '@/features/experiments/force';

import type { PlusSource } from '../plusLink';
import type { TrialSimulation } from '../simulateTrial';

import type { HeroInput } from './hero';

/**
 * «Pantalla de Plus» del panel interno: los seis casos de la muestra y el del Coach apagado, con y sin días
 * gratis. Van en la ruta: al salir de la pantalla no queda nada puesto.
 */
export interface PlusPreview {
  label: string;
  source: PlusSource;
  energy: number;
  missed: number | null;
  coach: HeroInput['coach'];
}
const DAY = { doneToday: false, free: 0, plus: false } as const;
const usual = { energy: 3, missed: null } as const;

export const PLUS_PREVIEWS: (() => PlusPreview)[] = [
  () => ({
    ...usual,
    label: 'Con 24 errores',
    source: 'profile',
    coach: simulatedHome({ ...DAY, day: 1, errors: 24 }),
  }),
  () => ({
    ...usual,
    label: 'Terminó sus 2 sesiones gratis',
    source: 'coach_day_two',
    coach: simulatedHome({ ...DAY, day: 3 }),
  }),
  () => ({ ...usual, label: 'Se quedó sin energía', source: 'no_energy', energy: 0, coach: null }),
  () => ({
    ...usual,
    label: 'Sale de una Ranked',
    source: 'ranked_analysis',
    missed: 3,
    coach: simulatedHome({ ...DAY, day: 1, errors: 24 }),
  }),
  () => ({
    ...usual,
    label: 'Recién llega, sin errores',
    source: 'profile',
    coach: simulatedHome({ ...DAY, day: 1, errors: 0 }),
  }),
  () => ({
    ...usual,
    label: 'Ya usó sus días gratis',
    source: 'coach_locked_day',
    coach: simulatedHome({ ...DAY, day: 3 }),
  }),
  () => ({ ...usual, label: 'Coach apagado', source: 'profile', coach: { enabled: false } }),
];

export const previewHref = (index: number, trial: TrialSimulation) =>
  ({ pathname: '/plus', params: { preview: String(index), trial } }) as const;

export function previewOf(params: { preview?: string; trial?: string }) {
  const make = params.preview ? PLUS_PREVIEWS[Number(params.preview)] : undefined;
  if (!make || !forceAllowed()) return null;
  const trial: TrialSimulation = params.trial === 'available' ? 'available' : 'unavailable';
  return { ...make(), trial };
}
