/**
 * Pruebas A/B. Los flags se crean y se prenden en PostHog (50/50, `control` / `test`); acá sólo se leen.
 *
 * - avisos-en-racha: la pregunta por los avisos va dentro de «¡Empezaste tu racha!».
 * - plus-sin-energia: «Seguir ahora con Plus» en la pantalla sin energía.
 * - premio-manana: después de cobrar la recompensa diaria se muestra la próxima.
 * - avisos-nuevos: el calendario y los textos nuevos de los avisos (reminders/plan.ts).
 * - permiso-al-registro: la hora se elige al terminar el registro, y el permiso se vuelve a ofrecer al
 *   perder la racha y al subir de rango.
 * - ultimo-momento: «Tu racha muere en 40 minutos» en lugar del aviso de las 21. Sólo dentro de avisos-nuevos.
 * Las tres últimas no se prenden hasta cerrar las anteriores.
 */
export const EXPERIMENTS = {
  streakPush: 'avisos-en-racha',
  noEnergyPlus: 'plus-sin-energia',
  nextReward: 'premio-manana',
  newPushes: 'avisos-nuevos',
  signupPermission: 'permiso-al-registro',
  lastMoment: 'ultimo-momento',
} as const;

export type ExperimentFlag = (typeof EXPERIMENTS)[keyof typeof EXPERIMENTS];
export type { ExperimentVariant } from '@/lib/analytics';
