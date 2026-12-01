import { createTimedPause } from './timedPause';

/**
 * «Ahora no puedo escuchar»: durante PAUSE_MINUTES (lecciones y repasos) no suena nada solo y lo que
 * había que escuchar se muestra escrito: «Escucha y elige» muestra la frase, y los audios de
 * comprensión, su transcripción. Las respuestas así llevan la ayuda `cant_listen`.
 */
export { PAUSE_MINUTES } from './timedPause';

const listening = createTimedPause('listening_paused_until');

export const loadListeningPause = listening.load;
export const listeningPaused = listening.isPaused;
export const pauseListening = listening.pause;
export const useListeningPaused = listening.usePaused;
/** Sólo para tests. */
export const __resetListeningPause = listening.reset;
