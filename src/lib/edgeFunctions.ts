import { FunctionRegion } from '@supabase/supabase-js';
import { Platform } from 'react-native';

import { isUnauthorizedFunctionError, recoverSession } from './sessionGuard';
import { requireSupabase } from './supabase';

/**
 * Las funciones que consultan mucho la base (coach-patterns y learning-session). Sin pedir región corren
 * cerca de la persona, y cada consulta cruza el continente hasta la base; al lado de la base, se cruza una
 * sola vez. En la web no: el CORS de estas funciones no permite el encabezado x-region.
 */
const DATABASE_REGION = FunctionRegion.UsWest2;

/** No llegó a la función: falló la red, el relay o la región. Una respuesta de la función no cuenta. */
function notReached(error: unknown): boolean {
  const { name, context } = (error ?? {}) as { name?: string; context?: { status?: number } };
  return (
    name === 'FunctionsFetchError' ||
    name === 'FunctionsRelayError' ||
    // La función nunca responde con estos: los pone la plataforma.
    [502, 503, 504].includes(context?.status ?? 0)
  );
}

/**
 * Llama a la función y devuelve su respuesta. Las dos se pueden repetir (van con session_id), así que se
 * reintenta una vez sin región si no se llegó —con la región fijada Supabase no pasa a otra—, y una vez con
 * la sesión renovada si el servidor respondió 401. `toError` arma el error con el código que devolvió.
 */
export async function invokeNearDatabase<T>(
  name: 'coach-patterns' | 'learning-session',
  body: Record<string, unknown>,
  timeout: number,
  toError: (code: string) => Error,
): Promise<T> {
  let region = Platform.OS === 'web' ? undefined : DATABASE_REGION;
  const call = async () => {
    const invoke = () =>
      requireSupabase().functions.invoke(name, { body, timeout, ...(region && { region }) });
    const result = await invoke();
    if (!region || !notReached(result.error)) return result;
    region = undefined;
    return invoke();
  };
  let { data, error } = await call();
  // La sesión del teléfono ya no vale en el servidor: si no se puede renovar, recoverSession la cierra y la
  // app vuelve al inicio de sesión (sessionGuard.ts).
  if (error && isUnauthorizedFunctionError(error) && (await recoverSession())) {
    ({ data, error } = await call());
  }
  if (error) {
    const context = (error as { context?: { json?: () => Promise<unknown> } }).context;
    const payload = (await context?.json?.().catch(() => null)) as { error?: unknown } | null;
    throw typeof payload?.error === 'string' ? toError(payload.error) : error;
  }
  return data as T;
}
