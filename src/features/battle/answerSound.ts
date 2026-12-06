import type { SoundEffect } from '@/lib/sounds';

/** Cada cuántos aciertos seguidos suena algo: sonar en cada respuesta cansa y la gente baja el volumen. */
export const SOUND_EVERY = 3;

/**
 * Sonido de una respuesta de ranked, o null para no sonar. Sólo suena el acierto cada 3 seguidos
 * (3, 6, 9…); cada error suena. La vibración avisa igual en cada respuesta.
 */
export function answerSound(correct: boolean, streak: number): SoundEffect | null {
  if (!correct) return 'incorrect';
  if (streak === 0 || streak % SOUND_EVERY !== 0) return null;
  return 'correct';
}
