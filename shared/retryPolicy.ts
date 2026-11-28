/**
 * Política de reintentos común a la app y al servidor de partidas (docs/PERFORMANCE_AUDIT.md §2).
 *
 * Cuatro clases:
 * - `transient`: puede pasar solo y repetir no empeora nada → se reintenta con backoff + jitter.
 *     Red (fetch sin código), timeout propio, PGRST000–003 (PostgREST sin conexión / pool agotado /
 *     caché de esquema cargando), 08xxx (conexión), 40001/40P01 (serialización, deadlock),
 *     55P03 (lock no disponible), 57P01–57P03 (reinicio o failover), PGRSTX00 (interno de PostgREST).
 * - `overload`: la base está saturada; repetir enseguida la satura más (retry storm) → como mucho UN
 *     reintento y con espera larga. 57014 (statement_timeout / consulta cancelada por el servidor),
 *     53300 (demasiadas conexiones), 53200 (sin memoria).
 * - `cancelled`: quien llamó abortó (desmontó la pantalla, React Query canceló) → nunca se reintenta.
 *     Se distingue del timeout por el nombre del error (AbortError vs TimeoutError / RequestTimeoutError).
 * - `permanent`: repetir da lo mismo → nunca se reintenta. Datos (22), integridad (23), autorización
 *     (28), permisos/sintaxis/función inexistente (42), negocio (P0), no soportado (0A), disco lleno
 *     (53100), límite de configuración (53400), PGRST1xx (solicitud), PGRST2xx (esquema), PGRST3xx
 *     (JWT). Y cualquier SQLSTATE desconocido: ante la duda no se reintenta.
 */
export type ErrorClass = 'transient' | 'overload' | 'cancelled' | 'permanent';

const TRANSIENT_SQLSTATE = /^(08[0-9A-Z]{3}|40001|40P01|55P03|57P0[123])$/;
const OVERLOAD_SQLSTATE = new Set(['57014', '53300', '53200']);

export function classifyError(error: unknown): ErrorClass {
  if (error === null || error === undefined) return 'permanent';
  const e = error as { name?: unknown; code?: unknown };
  // Timeout propio (app: RequestTimeoutError; Node: AbortSignal.timeout → TimeoutError).
  if (e.name === 'RequestTimeoutError' || e.name === 'TimeoutError') return 'transient';
  if (e.name === 'AbortError') return 'cancelled';
  const code = e.code;
  // supabase-js devuelve los fallos de red sin código SQL (code '' o ausente).
  if (code === undefined || code === null || code === '') return 'transient';
  if (typeof code !== 'string') return 'permanent';
  if (/^PGRST00[0-3]$/.test(code) || code === 'PGRSTX00') return 'transient';
  if (code.startsWith('PGRST')) return 'permanent';
  if (OVERLOAD_SQLSTATE.has(code)) return 'overload';
  if (TRANSIENT_SQLSTATE.test(code)) return 'transient';
  return 'permanent';
}

export interface RetryLimits {
  /** Reintentos máximos para errores transitorios. */
  maxTransient: number;
  /** Reintentos máximos ante sobrecarga (por defecto 1). */
  maxOverload?: number;
}

/** ¿Se reintenta el fallo número `failureCount` (0 = primer fallo)? */
export function shouldRetryError(
  failureCount: number,
  error: unknown,
  { maxTransient, maxOverload = 1 }: RetryLimits,
): boolean {
  switch (classifyError(error)) {
    case 'transient':
      return failureCount < maxTransient;
    case 'overload':
      return failureCount < maxOverload;
    default:
      return false;
  }
}

/**
 * Espera antes del reintento `attempt` (0, 1, 2…): exponencial con tope y jitter "igual" (50–100 %), así
 * miles de clientes que fallaron a la vez no vuelven todos juntos. Ante sobrecarga, al menos `overloadMinMs`.
 */
export function retryDelayMs(
  attempt: number,
  error?: unknown,
  { baseMs = 1_000, capMs = 30_000, overloadMinMs = 4_000 } = {},
  random: () => number = Math.random,
): number {
  const exp = Math.min(capMs, baseMs * 2 ** attempt);
  const floor = classifyError(error) === 'overload' ? Math.max(exp, overloadMinMs) : exp;
  return Math.round(floor * (0.5 + random() * 0.5));
}

/**
 * Presupuesto de tiempo total: además del tope de intentos, no se reintenta si la espera haría pasar el
 * total de `budgetMs` desde el primer intento.
 */
export function withinBudget(
  startedAt: number,
  nextDelayMs: number,
  budgetMs: number,
  now = Date.now(),
) {
  return now - startedAt + nextDelayMs <= budgetMs;
}
