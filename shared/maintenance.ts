/**
 * Pantalla de mantenimiento («Estamos mejorando PolyGo, volvé en un rato»), estilo Brawl Stars.
 *
 * El interruptor vive FUERA de Supabase, en el sitio web (GitHub Pages): https://polygoidiomas.com/status.json.
 * Así la app lo puede leer aunque la base esté reiniciándose (por ejemplo, al subir el CPU). Se prende y
 * se apaga con `npm run maintenance -- on|off` (scripts/maintenance.ts), que sólo cambia ese archivo.
 *
 * Formato (todo opcional salvo `active`):
 *   { "active": true, "until": "2026-12-01T03:30:00Z", "message": { "es": "…", "en": "…" } }
 *
 * Regla de oro: ante la duda, la app funciona como siempre. Un archivo que no llega, que no es JSON o
 * que no dice exactamente `"active": true` NO activa el mantenimiento.
 */

export const MAINTENANCE_STATUS_URL = 'https://polygoidiomas.com/status.json';

/** Cada cuánto se vuelve a mirar el interruptor: normal y durante el mantenimiento. */
export const MAINTENANCE_POLL_MS = { normal: 60_000, active: 15_000 } as const;

export interface MaintenanceStatus {
  active: boolean;
  /** Hora estimada de vuelta (ISO). null = sin estimado. */
  until: string | null;
  /** Mensaje propio por idioma de la interfaz (es, en, pt, it, fr). */
  message: Record<string, string> | null;
}

export const MAINTENANCE_OFF: MaintenanceStatus = { active: false, until: null, message: null };

export function parseMaintenance(raw: unknown): MaintenanceStatus {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return MAINTENANCE_OFF;
  const r = raw as Record<string, unknown>;
  if (r.active !== true) return MAINTENANCE_OFF;
  const until =
    typeof r.until === 'string' && Number.isFinite(Date.parse(r.until)) ? r.until : null;
  let message: Record<string, string> | null = null;
  if (r.message && typeof r.message === 'object' && !Array.isArray(r.message)) {
    const entries = Object.entries(r.message as Record<string, unknown>).filter(
      (e): e is [string, string] => typeof e[1] === 'string' && e[1].trim() !== '',
    );
    if (entries.length) message = Object.fromEntries(entries.map(([k, v]) => [k, v.trim()]));
  }
  return { active: true, until, message };
}

/** Milisegundos que faltan para la hora estimada (0 si ya pasó; null sin estimado). */
export function maintenanceRemainingMs(status: MaintenanceStatus, now: number): number | null {
  if (!status.until) return null;
  return Math.max(0, Date.parse(status.until) - now);
}

/** «12:05» o «1:02:05». */
export function formatCountdown(ms: number): string {
  const total = Math.ceil(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}
