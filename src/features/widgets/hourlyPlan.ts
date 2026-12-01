import { useQuery } from '@tanstack/react-query';

import { deviceStorage } from '@/lib/secureStorage';

import type { HourlyPlan } from './content';

const KEY = 'polygo.widget-hourly-plan';

/**
 * Plan de palabras por hora (Plus) guardado en el teléfono: hoy y mañana (content.ts, planHourlyTimeline).
 * Se lee una vez al abrir y después vive en memoria; guardar no vuelve a disparar la sincronización.
 */
let cached: HourlyPlan | null = null;

export async function loadHourlyPlan(): Promise<true> {
  try {
    const raw = await deviceStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      cached = parsed as HourlyPlan;
    }
  } catch {
    // Sin plan guardado (o ilegible): se arma uno nuevo.
  }
  return true;
}

export const getHourlyPlan = (): HourlyPlan | null => cached;

export function saveHourlyPlan(plan: HourlyPlan): void {
  cached = plan;
  void deviceStorage.setItem(KEY, JSON.stringify(plan)).catch(() => undefined);
}

/** true cuando el plan guardado ya se leyó (antes de eso no se sincroniza el widget). */
export function useHourlyPlanLoaded(): boolean {
  return Boolean(
    useQuery({
      queryKey: ['preferences', 'widget-hourly-plan'],
      queryFn: loadHourlyPlan,
      staleTime: Infinity,
      gcTime: Infinity,
    }).data,
  );
}
