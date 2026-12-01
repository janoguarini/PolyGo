import { AppState, Platform } from 'react-native';

import { requireSupabase, supabase } from './supabase';

/**
 * Sesión que el servidor ya no reconoce (se cerró en otro lado, se revocó o se borró la cuenta).
 *
 * El token guardado en el teléfono sigue siendo válido hasta que vence, así que casi toda la app
 * funciona igual; pero lo que el servidor verifica contra la base (learning-session, plus-store…)
 * responde 401 y la app quedaba trabada en «No pudimos cargar la lección». Acá se resuelve: se
 * intenta renovar la sesión una vez; si tampoco se puede, se cierra en el teléfono y la app vuelve
 * al inicio de sesión. Nunca se cierra por un error de red (sólo con una respuesta definitiva).
 */

/** Errores de Auth que significan «esta sesión o esta cuenta ya no existe». */
const DEAD_SESSION_CODES = new Set([
  'session_not_found',
  'user_not_found',
  'refresh_token_not_found',
  'refresh_token_already_used',
  'bad_jwt',
]);

export function isDeadSessionError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const e = error as { code?: unknown; status?: unknown; message?: unknown };
  if (typeof e.code === 'string' && DEAD_SESSION_CODES.has(e.code)) return true;
  // Versiones de supabase-js sin `code`: el mensaje del servidor.
  return (
    typeof e.message === 'string' &&
    /session not found|refresh token not found|invalid refresh token|user from sub claim in jwt does not exist/i.test(
      e.message,
    )
  );
}

/** Respuesta 401 de una Edge Function (FunctionsHttpError con el Response en `context`). */
export function isUnauthorizedFunctionError(error: unknown): boolean {
  const status = (error as { context?: { status?: unknown } } | null)?.context?.status;
  return status === 401;
}

let recovering: Promise<boolean> | null = null;

/**
 * Tras un 401: renueva la sesión una vez (true = se puede reintentar). Si el servidor dice que la
 * sesión ya no existe, la cierra en el teléfono (false). Llamadas simultáneas comparten el intento.
 */
export function recoverSession(): Promise<boolean> {
  recovering ??= (async () => {
    try {
      const auth = requireSupabase().auth;
      const { data, error } = await auth.refreshSession();
      if (!error && data.session) return true;
      if (error && isDeadSessionError(error)) await auth.signOut({ scope: 'local' });
      return false;
    } catch {
      return false;
    } finally {
      recovering = null;
    }
  })();
  return recovering;
}

/** Cada cuánto, como mucho, se pregunta al servidor si la sesión sigue viva (al abrir / volver). */
const CHECK_EVERY_MS = 10 * 60_000;
let lastCheck = 0;

/** Pregunta al servidor si la sesión sigue viva; si no, la cierra en el teléfono. */
export async function checkSessionAlive(now = Date.now()): Promise<void> {
  if (!supabase || now - lastCheck < CHECK_EVERY_MS) return;
  lastCheck = now;
  try {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return;
    const { error } = await supabase.auth.getUser();
    if (error && isDeadSessionError(error)) await recoverSession();
  } catch {
    // Sin red: se vuelve a probar la próxima vez.
  }
}

let installed = false;

/** Al arrancar y cada vez que la app vuelve a primer plano (con el tope de CHECK_EVERY_MS). */
export function installSessionGuard(): void {
  if (installed || !supabase) return;
  installed = true;
  void checkSessionAlive();
  if (Platform.OS === 'web') return;
  AppState.addEventListener('change', (state) => {
    if (state === 'active') void checkSessionAlive();
  });
}

/** Sólo para tests. */
export function resetSessionGuardForTests(): void {
  lastCheck = 0;
  recovering = null;
  installed = false;
}
