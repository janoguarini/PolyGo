import { Platform } from 'react-native';
import { io, type Socket } from 'socket.io-client';

import {
  PROTOCOL_VERSION,
  type ClientToServerEvents,
  type ErrorCode,
  type HandshakeAuth,
  type ServerToClientEvents,
} from '@shared/protocol';

import { getStrings } from '@/i18n';
import { CURRICULUM_API } from '@/lib/clientInfo';
import { env } from '@/lib/env';
import { supabase } from '@/lib/supabase';

import { rankedAvailability } from './availability';
import { battleErrorStrings } from './strings';

export type BattleSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

/** Ranked y Práctica van por el servidor de partidas (URL válida; https fuera de desarrollo). */
export const battleServerConfigured =
  rankedAvailability === 'server' && Boolean(env?.battleServerUrl);

const KNOWN_CODES: readonly ErrorCode[] = [
  'unauthorized',
  'protocol_mismatch',
  'onboarding_required',
  'language_unavailable',
  'server_error',
];

/**
 * Si este teléfono muestra todos los emojis del microjuego «Imagen» (Emoji 11.0, content/ranked-bank/
 * pictures.ts): iOS 12+ (la app pide mucho más) y Android 9+ (API 28). En Android 7–8 faltan algunos y
 * se verían como un cuadrito: ahí no se pide y la partida juega los otros cuatro formatos.
 */
export const picturesSupported =
  Platform.OS !== 'android' || (typeof Platform.Version === 'number' && Platform.Version >= 28);

/** Conexión al servidor de partidas. El token se pide en cada (re)conexión: así viaja siempre vigente. */
export function connectBattleSocket(): BattleSocket {
  if (!env?.battleServerUrl) throw new Error('EXPO_PUBLIC_BATTLE_SERVER_URL no está configurada');
  return io(env.battleServerUrl, {
    transports: ['websocket'],
    reconnectionDelay: 500,
    reconnectionDelayMax: 3_000,
    timeout: 8_000,
    auth: (cb) => {
      void (async () => {
        const { data } = (await supabase?.auth.getSession()) ?? { data: { session: null } };
        const auth: HandshakeAuth = {
          token: data.session?.access_token ?? '',
          protocolVersion: PROTOCOL_VERSION,
          // Fase C.8: el nivel curricular de esta build (el servidor lo usa como 0 si falta).
          curriculumApi: CURRICULUM_API,
          // Microjuego «Imagen»: sin esto (builds anteriores) el servidor no lo manda.
          pictures: picturesSupported,
        };
        cb(auth);
      })();
    },
  });
}

/** El servidor rechaza el handshake con el código como mensaje; cualquier otra cosa es red. */
export function connectErrorCode(error: Error): ErrorCode | 'connection' {
  return (KNOWN_CODES as readonly string[]).includes(error.message)
    ? (error.message as ErrorCode)
    : 'connection';
}

/** Si `code` es un código de error conocido (los que tienen mensaje propio), no uno de red. */
export function isErrorCode(code: unknown): code is ErrorCode {
  return typeof code === 'string' && code !== 'connection' && code in battleErrorStrings.es;
}

/** Mensaje para mostrar de un código de error, en el idioma de la interfaz (ver strings.ts). */
export function battleErrorMessage(code: ErrorCode | 'connection'): string {
  return getStrings(battleErrorStrings)[code];
}

/** Cada cuánto, como mucho, se vuelve a despertar la conexión con el servidor de partidas. */
const WARM_EVERY_MS = 60_000;
let lastWarm = 0;

/**
 * Precalienta la conexión con el servidor de partidas mientras ves la pestaña Ranked: resuelve el
 * dominio y abre TLS antes de tocar «Jugar», así «Preparando…» dura menos. Una consulta liviana a
 * /health (sin token ni datos del usuario); si falla no pasa nada.
 */
export function warmBattleServer(now = Date.now()): void {
  if (!battleServerConfigured || !env?.battleServerUrl) return;
  if (now - lastWarm < WARM_EVERY_MS) return;
  lastWarm = now;
  const url = env.battleServerUrl.replace(/\/+$/, '') + '/health';
  void fetch(url, { method: 'GET' }).catch(() => undefined);
}
