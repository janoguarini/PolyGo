import type { MissionMetric, MissionSlot, PolyBucket } from '@shared/polysDaily';

/**
 * Polys de hoy (economía v2, shared/polysDaily.ts): lo ganado en cada presupuesto del día y el total
 * sobre 150. Sólo los tres presupuestos: el cofre y los hitos no se muestran acá a propósito.
 * Lo calcula la base: sync_polys lo devuelve en `daily` sólo con la v2 encendida (sin `daily`, la
 * app no muestra nada nuevo). get_poly_daily devuelve lo mismo más las misiones.
 */

export interface BucketProgress {
  earned: number;
  cap: number;
}

export interface MissionGoalState {
  metric: MissionMetric;
  target: number;
  progress: number;
}

/** Misión v2 tal como la devuelven get_daily_missions (version 2) y get_poly_daily. */
export interface MissionV2 {
  id: string;
  slot: MissionSlot;
  reward: number;
  goals: MissionGoalState[];
  /** Suma de las metas (para listas simples). */
  target: number;
  progress: number;
  done: boolean;
}

export interface PolyDailyBuckets {
  /** 'YYYY-MM-DD' local. */
  day: string;
  /** Próxima medianoche local (epoch ms). */
  resets_at: number;
  lessons: BucketProgress;
  ranked: BucketProgress;
  missions: BucketProgress;
  total: BucketProgress;
}

export const BUCKET_ORDER: readonly PolyBucket[] = ['lessons', 'ranked', 'missions'];

export const isCapped = (b: BucketProgress) => b.cap > 0 && b.earned >= b.cap;

/**
 * Presupuestos que pasaron a estar completos entre dos lecturas del mismo día. Sin lectura previa
 * (o si cambió el día) no avisa nada: así abrir la app con un tope ya alcanzado no repite el aviso.
 */
export function newlyCapped(
  prev: PolyDailyBuckets | undefined,
  next: PolyDailyBuckets | undefined,
): PolyBucket[] {
  if (!prev || !next || prev.day !== next.day) return [];
  return BUCKET_ORDER.filter((b) => !isCapped(prev[b]) && isCapped(next[b]));
}
