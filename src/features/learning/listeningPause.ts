import { createTimedPause } from './timedPause';

/**
 * «Ahora no puedo escuchar»: durante PAUSE_MINUTES (lecciones y repasos) no suena nada solo y los
 * ejercicios de escuchar («Escucha y elige», audios de comprensión) se saltean (SessionPlayer, acción
 * `skip`). Si la sesión no tiene otros ejercicios, se muestran escritos con la ayuda `cant_listen`.
 * El servidor acepta lecciones sin los de escuchar (migración 20270405120000_lesson_skip_listening).
 */
export { PAUSE_MINUTES } from './timedPause';

const listening = createTimedPause('listening_paused_until');

export const loadListeningPause = listening.load;
export const listeningPaused = listening.isPaused;
export const pauseListening = listening.pause;
export const useListeningPaused = listening.usePaused;
/** Sólo para tests. */
export const __resetListeningPause = listening.reset;
