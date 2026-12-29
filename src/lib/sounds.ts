import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';

/** Efectos generados con scripts/generate-sounds.ts (cheer: «¡wujuu!» del zorro, ElevenLabs SFX). */
const SOURCES = {
  correct: require('../../assets/sounds/correct.wav') as number,
  incorrect: require('../../assets/sounds/incorrect.wav') as number,
  complete: require('../../assets/sounds/complete.wav') as number,
  streak1: require('../../assets/sounds/streak1.wav') as number,
  streak2: require('../../assets/sounds/streak2.wav') as number,
  streak3: require('../../assets/sounds/streak3.wav') as number,
  streakLost: require('../../assets/sounds/streakLost.wav') as number,
  star1: require('../../assets/sounds/star1.wav') as number,
  star2: require('../../assets/sounds/star2.wav') as number,
  star3: require('../../assets/sounds/star3.wav') as number,
  cheer: require('../../assets/sounds/cheer.mp3') as number,
};

export type SoundEffect = keyof typeof SOURCES;

const players = new Map<SoundEffect, AudioPlayer>();
/** Preferencia «Efectos de sonido» (Ajustes). La voz de pronunciación no depende de esto. */
let effectsEnabled = true;

export function setSoundEffectsEnabled(enabled: boolean) {
  effectsEnabled = enabled;
}
let audioMode: Promise<void> | null = null;

/**
 * Sesión de audio de la app. En iOS, sin esto la voz sintetizada (expo-speech usa la sesión
 * de la app) no suena con el interruptor de silencio activado. Mezcla con la música del usuario.
 */
export function configureAudio(): Promise<void> {
  audioMode ??= setAudioModeAsync({
    playsInSilentMode: true,
    interruptionMode: 'mixWithOthers',
    shouldPlayInBackground: false,
  }).catch(() => {
    audioMode = null;
  });
  return audioMode;
}

/**
 * Vuelve a aplicar la sesión de audio de reproducción aunque ya se haya configurado: después de usar
 * el micrófono, el reconocedor de voz la deja en «grabar y reproducir» y todo suena bajísimo.
 */
export function reapplyAudioMode(): Promise<void> {
  audioMode = null;
  return configureAudio();
}

function player(name: SoundEffect): AudioPlayer {
  let p = players.get(name);
  if (!p) {
    // Viven toda la sesión de la app (se reutilizan), por eso no se liberan.
    // keepAudioSessionActive: en iOS, al terminar un efecto expo-audio desactiva la sesión de audio
    // y eso corta a la mitad la voz sintetizada que esté sonando (expo-speech usa la misma sesión).
    p = createAudioPlayer(SOURCES[name], { keepAudioSessionActive: true });
    players.set(name, p);
  }
  return p;
}

/** Carga los efectos de antemano para que suenen sin demora la primera vez. */
export function preloadSounds() {
  for (const name of Object.keys(SOURCES) as SoundEffect[]) player(name);
}

/** Volumen de los efectos de Ranked: suenan seguido y a todo volumen molestan. */
export const RANKED_VOLUME = 0.45;

/** Hasta dónde sube el tono de los aciertos seguidos (en semitonos). */
const MAX_STEPS = 9;
let rising: AudioPlayer | null = null;

/**
 * El sonido de acierto, un semitono más agudo por cada uno seguido (el primero, normal). Tiene su propio
 * reproductor: el de las lecciones nunca cambia de tono.
 */
export function playCorrectRising(inARow: number) {
  if (!effectsEnabled) return;
  try {
    rising ??= createAudioPlayer(SOURCES.correct, { keepAudioSessionActive: true });
    const p = rising;
    // Sin corregir el tono: más rápido = más agudo.
    p.shouldCorrectPitch = false;
    p.setPlaybackRate(2 ** (Math.min(MAX_STEPS, Math.max(0, inARow - 1)) / 12));
    void p
      .seekTo(0)
      .catch(() => {})
      .finally(() => p.play());
  } catch {
    playSound('correct');
  }
}

export function playSound(name: SoundEffect, options?: { volume?: number }) {
  if (!effectsEnabled) return;
  try {
    const p = player(name);
    // Los reproductores se comparten: cada llamada fija su volumen (sin opción, el normal).
    p.volume = options?.volume ?? 1;
    // Si ya sonó, queda al final: se rebobina antes de reproducir.
    void p
      .seekTo(0)
      .catch(() => {})
      .finally(() => p.play());
  } catch {
    // Un efecto que no suena nunca debe romper la sesión.
  }
}
