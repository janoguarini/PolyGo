/**
 * Pruebas A/B. Los flags se crean y se prenden en PostHog (50/50, `control` / `test`); acá sólo se leen.
 *
 * - avisos-en-racha: la pregunta por los avisos va dentro de «¡Empezaste tu racha!».
 * - plus-sin-energia: «Seguir ahora con Plus» en la pantalla sin energía.
 * - premio-manana: después de cobrar la recompensa diaria se muestra la próxima.
 */
export const EXPERIMENTS = {
  streakPush: 'avisos-en-racha',
  noEnergyPlus: 'plus-sin-energia',
  nextReward: 'premio-manana',
} as const;

export type ExperimentFlag = (typeof EXPERIMENTS)[keyof typeof EXPERIMENTS];
export type { ExperimentVariant } from '@/lib/analytics';
