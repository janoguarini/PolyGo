import { createTimedPause } from './timedPause';

/**
 * «Ahora no puedo hablar»: durante PAUSE_MINUTES no se muestran ejercicios de hablar (se responden
 * escritos).
 */
export { PAUSE_MINUTES } from './timedPause';

const speaking = createTimedPause('speaking_paused_until');

export const loadSpeakingPause = speaking.load;
export const speakingPaused = speaking.isPaused;
export const pauseSpeaking = speaking.pause;
export const useSpeakingPaused = speaking.usePaused;
/** Sólo para tests. */
export const __resetSpeakingPause = speaking.reset;
