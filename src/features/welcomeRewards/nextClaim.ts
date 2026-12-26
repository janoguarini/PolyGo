import { localDate } from '@shared/srs2';

/** min_hours_between de public.welcome_rewards_config() (20261225120000_welcome_rewards). */
const MIN_HOURS_BETWEEN = 20;
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

/**
 * La zona que usó el servidor. Manda la del teléfono (p_time_zone), salvo que no la conozca: ahí usa
 * UTC (safe_time_zone). Se nota porque la fecha que devolvió es la de UTC y no la de esa zona.
 */
export function serverZone(zone: string, serverDate: string, at: number): string {
  try {
    if (localDate(at, zone) === serverDate) return zone;
  } catch {
    return 'UTC';
  }
  return localDate(at, 'UTC') === serverDate ? 'UTC' : zone;
}

/**
 * Cuándo se puede cobrar la próxima recompensa, con la misma regla que welcome_rewards_state: otro día
 * calendario en la zona del servidor Y al menos 20 horas desde el último cobro. Al minuto, hacia arriba
 * (nunca se promete antes de tiempo).
 */
export function nextClaimAt(claimedAt: number, zone: string): number {
  const day = localDate(claimedAt, zone);
  // Primer instante con otra fecha: por búsqueda, así los cambios de hora no lo corren.
  let before = claimedAt;
  let after = claimedAt + 26 * HOUR;
  while (after - before > 1) {
    const mid = Math.floor((before + after) / 2);
    if (localDate(mid, zone) > day) after = mid;
    else before = mid;
  }
  const at = Math.max(after, claimedAt + MIN_HOURS_BETWEEN * HOUR);
  return Math.ceil(at / MINUTE) * MINUTE;
}

/** ¿Cae hoy en el calendario del teléfono? (si no, es mañana: nunca pasan más de unas 25 horas). */
export function isSamePhoneDay(a: number, b: number): boolean {
  return new Date(a).toDateString() === new Date(b).toDateString();
}
