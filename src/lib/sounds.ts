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

export function playSound(name: SoundEffect) {
  if (!effectsEnabled) return;
  try {
    const p = player(name);
    // Si ya sonó, queda al final: se rebobina antes de reproducir.
    void p
      .seekTo(0)
      .catch(() => {})
      .finally(() => p.play());
  } catch {
    // Un efecto que no suena nunca debe romper la sesión.
  }
}
