import { classifyError, retryDelayMs, shouldRetryError } from '@shared/retryPolicy';

/**
 * Red resistente para señales débiles (3G, 4G con pérdida, cambio de Wi-Fi a datos).
 *
 * - fetchWithTimeout: ninguna llamada a Supabase queda colgada para siempre. Sin esto, con la señal
 *   cortada a mitad de respuesta, una pantalla podía quedar en «Cargando…» indefinidamente y una
 *   mutación (p. ej. guardar la lección) no llegaba nunca a su reintento.
 * - retryDelay con jitter: tras una caída de red, miles de teléfonos no reintentan todos en el mismo
 *   milisegundo (thundering herd).
 * - shouldRetry: los errores que no se arreglan solos (permisos, validación, `raise` de negocio) no
 *   se reintentan: antes cada uno costaba 2 viajes más.
 */

/** API y RPC: holgado para 3G (la respuesta más pesada, el banco de palabras, ronda los 300 KB comprimidos). */
export const REQUEST_TIMEOUT_MS = 20_000;
/** Subidas y descargas de Storage (foto de perfil): pueden tardar más en datos móviles. */
export const STORAGE_TIMEOUT_MS = 120_000;

/** Edge Functions: las de la app ya fijan su propio tope (≤20 s, learning/api.ts); éste es la red de seguridad. */
export const FUNCTION_TIMEOUT_MS = 30_000;

export function timeoutFor(url: string): number {
  if (url.includes('/storage/v1/')) return STORAGE_TIMEOUT_MS;
  if (url.includes('/functions/v1/')) return FUNCTION_TIMEOUT_MS;
  return REQUEST_TIMEOUT_MS;
}

export class RequestTimeoutError extends Error {
  constructor(
    readonly url: string,
    readonly ms: number,
  ) {
    super(`La solicitud tardó más de ${Math.round(ms / 1000)} s`);
    this.name = 'RequestTimeoutError';
  }
}

function urlOf(input: Parameters<typeof fetch>[0]): string {
  if (typeof input === 'string') return input;
  if (input instanceof URL) return input.href;
  return (input as Request).url ?? '';
}

/**
 * fetch con tope de tiempo. Respeta la señal de quien llama (React Query cancela al desmontar): si
 * esa señal aborta, se aborta igual que antes; si vence el tope, rechaza con RequestTimeoutError.
 */
export function createFetchWithTimeout(
  baseFetch: typeof fetch = fetch,
  msFor: (url: string) => number = timeoutFor,
): typeof fetch {
  return (input, init) => {
    const url = urlOf(input);
    const ms = msFor(url);
    const controller = new AbortController();
    const outer = init?.signal;
    let timedOut = false;
    const onOuterAbort = () => controller.abort();
    if (outer) {
      if (outer.aborted) controller.abort();
      else outer.addEventListener('abort', onOuterAbort);
    }
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, ms);
    return baseFetch(input, { ...init, signal: controller.signal })
      .catch((err: unknown) => {
        if (timedOut) throw new RequestTimeoutError(url, ms);
        throw err;
      })
      .finally(() => {
        clearTimeout(timer);
        outer?.removeEventListener('abort', onOuterAbort);
      });
  };
}

/**
 * Reintentos de React Query: la política común de shared/retryPolicy.ts (también la usa el servidor de
 * partidas). Transitorio: hasta `max`; sobrecarga (57014, 53300, 53200): uno solo; cancelado o
 * permanente: ninguno.
 */
export function shouldRetry(max: number) {
  return (failureCount: number, error: unknown) =>
    shouldRetryError(failureCount, error, { maxTransient: max });
}

/** Espera antes del reintento: exponencial con tope y jitter; ante sobrecarga, al menos 4 s. */
export function retryDelayWithJitter(
  attempt: number,
  error?: unknown,
  random: () => number = Math.random,
): number {
  return retryDelayMs(attempt, error, {}, random);
}

/** Repetir la misma solicitud da lo mismo (datos, permisos, negocio, JWT…): ver classifyError. */
export function isPermanentError(error: unknown): boolean {
  return classifyError(error) === 'permanent';
}
