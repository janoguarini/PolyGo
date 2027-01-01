import type { AudioPlayer } from 'expo-audio';
import type { Directory as DirectoryType, File as FileType } from 'expo-file-system';
import { Platform } from 'react-native';

import {
  TTS_BUCKET,
  TTS_MANIFEST_VERSION,
  spokenText,
  ttsClipPath,
  ttsKey,
  ttsManifestPath,
  type TtsManifest,
  type TtsSlot,
} from '@shared/tts';

import { env } from '@/lib/env';

/**
 * Voces neurales pregeneradas (shared/tts.ts). speech.ts pregunta acá antes de usar la voz del
 * teléfono: si el texto tiene su MP3, suena ese; si no (o falla), sigue la voz del sistema.
 *
 * - El índice de cada idioma (manifest.json) se baja una vez por arranque y queda guardado en el
 *   teléfono para usarlo sin conexión.
 * - Cada MP3 se guarda en la caché del teléfono la primera vez que suena.
 * - Un solo reproductor para todas las voces: una frase nueva corta la anterior.
 * - Lo que se precarga (prefetchNeural) además queda abierto en el reproductor nativo (preload de
 *   expo-audio): al pedirlo suena sin la demora de abrir el archivo.
 */

const base = env ? `${env.supabaseUrl}/storage/v1/object/public/${TTS_BUCKET}` : null;
const MANIFEST_TIMEOUT_MS = 4000;

interface Index {
  voices: Record<TtsSlot, string>;
  keys: Record<TtsSlot, ReadonlySet<string>>;
}
const indexes = new Map<string, Index | null>();
const loading = new Map<string, Promise<Index | null>>();
/** Índices que no bajaron por la red: cuándo se puede volver a intentar. */
const retryAfter = new Map<string, number>();
const RETRY_MS = 5_000;

const supported = () => Platform.OS === 'ios' || Platform.OS === 'android';

// Se cargan recién al usarse: en web (y en los tests que no tocan audio) no hacen falta.
type FileSystem = typeof import('expo-file-system');
type Audio = typeof import('expo-audio');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fileSystem = (): FileSystem => require('expo-file-system') as FileSystem;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const audio = (): Audio => require('expo-audio') as Audio;

function cacheDir(...parts: string[]): DirectoryType {
  const { Directory, Paths } = fileSystem();
  return new Directory(Paths.cache, 'tts', ...parts);
}

function toIndex(manifest: unknown, language: string): Index | null {
  const m = manifest as Partial<TtsManifest> | null;
  if (!m || m.version !== TTS_MANIFEST_VERSION || m.language !== language) return null;
  if (!m.keys || !m.voices?.a || !m.voices.b) return null;
  return {
    voices: m.voices,
    keys: { a: new Set(m.keys.a ?? []), b: new Set(m.keys.b ?? []) },
  };
}

async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), MANIFEST_TIMEOUT_MS);
  try {
    return await fetch(url, { signal: controller.signal, cache: 'no-cache' });
  } finally {
    clearTimeout(timer);
  }
}

/** Baja (o lee de la caché) el índice de un idioma. Se llama al elegir el idioma de la voz. */
export function loadNeuralVoices(language: string): Promise<Index | null> {
  if (!supported() || !base) return Promise.resolve(null);
  const known = indexes.get(language);
  if (known !== undefined) return Promise.resolve(known);
  const pending = loading.get(language);
  if (pending) return pending;
  if ((retryAfter.get(language) ?? 0) > Date.now()) return Promise.resolve(null);

  let saved: FileType | null = null;
  try {
    saved = new (fileSystem().File)(cacheDir(language), 'manifest.json');
  } catch {
    saved = null;
  }
  /** La respuesta del servidor es definitiva (hay índice, o el idioma no tiene audios). */
  let settled = false;
  const task = (async () => {
    try {
      const res = await fetchWithTimeout(`${base}/${ttsManifestPath(language)}`);
      if (res.ok) {
        const text = await res.text();
        const index = toIndex(JSON.parse(text), language);
        if (index) {
          settled = true;
          try {
            cacheDir(language).create({ intermediates: true, idempotent: true });
            saved?.write(text);
          } catch {
            // Sin caché igual funciona: se vuelve a bajar en el próximo arranque.
          }
          return index;
        }
      }
      // 404 (todavía no hay audios de este idioma) u otra respuesta: sin voces neurales.
      if (res.status === 404) {
        settled = true;
        return null;
      }
    } catch {
      // Sin conexión o demorado: se usa el índice guardado, si hay.
    }
    try {
      return saved?.exists ? toIndex(JSON.parse(await saved.text()), language) : null;
    } catch {
      return null;
    }
  })().then((index) => {
    loading.delete(language);
    // Un índice que no bajó por la red (demora, sin señal) no se da por definitivo: si no, ese idioma
    // usaría la voz del teléfono toda la sesión. Se reintenta al pedir el próximo audio.
    if (settled || index) indexes.set(language, index);
    else retryAfter.set(language, Date.now() + RETRY_MS);
    return index;
  });
  loading.set(language, task);
  return task;
}

/** ¿Hay audio neural para este texto? (sólo si el índice ya cargó). */
export function hasNeuralClip(language: string, slot: TtsSlot, text: string): boolean {
  const spoken = spokenText(text);
  return Boolean(spoken && indexes.get(language)?.keys[slot].has(ttsKey(spoken)));
}

let shared: AudioPlayer | null = null;
let token = 0;

function player(): AudioPlayer {
  // keepAudioSessionActive: igual que los efectos (lib/sounds.ts), para no cortar otra voz.
  // updateInterval: el aviso de «empezó» y «terminó» llega a los 100 ms y no a los 500 (por defecto).
  shared ??= audio().createAudioPlayer(null, { keepAudioSessionActive: true, updateInterval: 100 });
  return shared;
}

/** Audios abiertos de antemano en el reproductor nativo (los más recientes). */
const PRELOAD_LIMIT = 8;
const preloaded: string[] = [];
/** El audio cargado en el reproductor: nunca se libera mientras está ahí. */
let loadedUri: string | null = null;

/** Deja el audio abierto para que `replace` + `play` suene al instante. Nunca falla. */
function warm(uri: string): void {
  if (preloaded.includes(uri)) return;
  try {
    const { preload, clearPreloadedSource } = audio();
    if (typeof preload !== 'function') return;
    void preload({ uri }, { preferredForwardBufferDuration: 5 }).catch(() => undefined);
    preloaded.push(uri);
    // En Android quedan abiertos hasta liberarlos: se sueltan los más viejos.
    while (preloaded.length > PRELOAD_LIMIT) {
      const at = preloaded.findIndex((u) => u !== loadedUri);
      if (at < 0) break;
      const [old] = preloaded.splice(at, 1);
      void clearPreloadedSource({ uri: old! }).catch(() => undefined);
    }
  } catch {
    // Sin preload (versión nativa vieja): suena igual, con la demora de siempre.
  }
}

/** Descargas en curso por URL: precargar y reproducir el mismo audio comparten una sola bajada. */
const inflight = new Map<string, Promise<string>>();

/** Archivo local del audio; lo baja la primera vez. Si no se puede guardar, se reproduce online. */
function localUri(language: string, voice: string, key: string): Promise<string> {
  const url = `${base}/${ttsClipPath(language, voice, key)}`;
  const pending = inflight.get(url);
  if (pending) return pending;
  const job = downloadClip(language, voice, key, url).finally(() => inflight.delete(url));
  inflight.set(url, job);
  return job;
}

async function downloadClip(
  language: string,
  voice: string,
  key: string,
  url: string,
): Promise<string> {
  try {
    const { File } = fileSystem();
    const dir = cacheDir(language, voice);
    const file = new File(dir, `${key}.mp3`);
    if (file.exists && file.size > 0) return file.uri;
    dir.create({ intermediates: true, idempotent: true });
    const downloaded = await File.downloadFileAsync(url, file, { idempotent: true });
    return downloaded.uri;
  } catch {
    return url;
  }
}

/**
 * Baja de antemano el audio neural de un texto (si lo tiene), para que después suene al instante.
 * Ranked lo usa con el desafío siguiente, que el servidor manda antes de tiempo. Nunca falla.
 */
export function prefetchNeural(language: string, slot: TtsSlot, text: string): void {
  if (!base || !hasNeuralClip(language, slot, text)) return;
  const voice = indexes.get(language)!.voices[slot];
  void localUri(language, voice, ttsKey(text))
    .then(warm)
    .catch(() => undefined);
}

/** Con señal débil una descarga puede no terminar nunca: pasado este tiempo, sigue quien llama. */
const DOWNLOAD_WAIT_MS = 5_000;
/** Un audio que no avanza en este tiempo está trabado (una llamada, otra app, un archivo a medias). */
const STALL_MS = 3_000;

function inTime(clip: Promise<string>): Promise<string> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('neural_voice_slow')), DOWNLOAD_WAIT_MS);
  });
  return Promise.race([clip, late]).finally(() => clearTimeout(timer));
}

/** Borra un audio guardado que no se puede reproducir. */
function discard(uri: string): void {
  const at = preloaded.indexOf(uri);
  if (at >= 0) preloaded.splice(at, 1);
  try {
    void audio()
      .clearPreloadedSource?.({ uri })
      .catch(() => undefined);
    const file = new (fileSystem().File)(uri);
    if (uri.startsWith('file:') && file.exists) file.delete();
  } catch {
    // No estaba guardado.
  }
}

export interface NeuralPlayback {
  /** 1 = velocidad normal; «lento» la baja sin cambiar el tono. */
  rate?: number;
  onStart?: () => void;
  onDone?: () => void;
  onError?: () => void;
}

/**
 * Reproduce el audio neural de un texto. Devuelve false (sin sonar nada) si ese texto no tiene audio:
 * quien llama usa la voz del teléfono. Una reproducción nueva o stopNeural() cancela la anterior.
 */
export function playNeural(
  language: string,
  slot: TtsSlot,
  text: string,
  options: NeuralPlayback = {},
): boolean {
  if (!base || !hasNeuralClip(language, slot, text)) return false;
  const mine = ++token;
  const key = ttsKey(text);
  const voice = indexes.get(language)!.voices[slot];
  const clip = localUri(language, voice, key);
  void (async () => {
    try {
      const uri = await inTime(clip);
      if (mine !== token) return;
      const p = player();
      p.pause();
      p.replace({ uri });
      loadedUri = uri;
      p.setPlaybackRate(options.rate ?? 1, 'high');
      let started = false;
      let position = -1;
      let nudged = false;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const finish = (then?: () => void) => {
        clearTimeout(timer);
        sub.remove();
        if (mine === token) then?.();
      };
      const fail = () => {
        finish(() => {
          p.pause();
          options.onError?.();
        });
      };
      /** Se rearma con cada avance: si el audio no avanza, se empuja una vez y después se da por fallado. */
      const watch = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (mine !== token) return finish();
          if (nudged) return fail();
          nudged = true;
          p.play();
          watch();
        }, STALL_MS);
      };
      const sub = p.addListener('playbackStatusUpdate', (status) => {
        if (mine !== token) return finish();
        if (status.error) {
          // Archivo dañado: la próxima vez se baja de nuevo.
          discard(uri);
          return fail();
        }
        if (status.playing && status.currentTime !== position) {
          position = status.currentTime;
          nudged = false;
          watch();
        }
        if (!started && status.playing) {
          started = true;
          options.onStart?.();
        }
        if (status.didJustFinish) finish(options.onDone);
      });
      watch();
      p.play();
    } catch {
      if (mine === token) options.onError?.();
    }
  })();
  return true;
}

/** Corta lo que esté sonando (y cancela lo que estaba por empezar). */
export function stopNeural(): void {
  token++;
  try {
    shared?.pause();
  } catch {
    // Nada sonando.
  }
}

/** Sólo para tests. */
export function __setNeuralIndex(
  language: string,
  keys: Partial<Record<TtsSlot, string[]>> | null,
): void {
  indexes.set(
    language,
    keys && {
      voices: { a: 'voice-a', b: 'voice-b' },
      keys: { a: new Set(keys.a ?? []), b: new Set(keys.b ?? []) },
    },
  );
}
