import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/**
 * Cuándo toca un intersticial: cada 2 lecciones, 3 Ranked o 2 repasos, lo que se cumpla primero.
 * Al mostrarse, los tres contadores vuelven a cero.
 *
 * El anuncio sale SÓLO al salir de una pantalla de resultados (nunca durante una lección, un repaso,
 * el emparejamiento ni una partida). Si cuando toca no hay anuncio cargado, queda pendiente para la
 * próxima salida de resultados. Plus y Sin publicidad nunca ven anuncios (adsCanServe).
 *
 * Gracia: hasta que la cuenta sume 3 entre lecciones completadas y partidas de Ranked (3 lecciones,
 * 3 Ranked, 2 Ranked y 1 lección…) no hay intersticiales ni se cuenta nada (ni lecciones, ni Ranked, ni
 * repasos). Así quien sólo juega Ranked también sale de la gracia (antes contaban sólo las lecciones y
 * nunca veía un intersticial). El video opcional de energía sí está desde el primer día.
 *
 * Precarga: no se espera a que toque. Se pide una sesión antes (y al terminar la gracia), y al abrir la
 * app si ya toca o falta una. Antes se pedía recién al tocar, unos segundos antes de mostrarlo, y en
 * Android no llegaba a tiempo casi la mitad de las veces.
 */

/** Lecciones completadas + partidas de Ranked (en total, según el servidor) antes del primer intersticial. */
export const AD_GRACE_SESSIONS = 3;

/**
 * ¿Sigue en gracia? Con las lecciones solas alcanza para salir; si no alcanzan y todavía no llegó el dato
 * de Ranked (o el de lecciones), se asume que sí (mejor no mostrar).
 */
export function inAdGrace(
  lessonsCompleted: number | undefined,
  rankedPlayed: number | undefined,
): boolean {
  if (lessonsCompleted === undefined) return true;
  if (lessonsCompleted >= AD_GRACE_SESSIONS) return false;
  if (rankedPlayed === undefined) return true;
  return lessonsCompleted + rankedPlayed < AD_GRACE_SESSIONS;
}

export type AdActivity = 'lesson' | 'ranked' | 'review';

export const AD_PACING_THRESHOLDS: Record<AdActivity, number> = {
  lesson: 2,
  ranked: 3,
  review: 2,
};

export type AdPacingCounts = Record<AdActivity, number>;

export const emptyCounts = (): AdPacingCounts => ({ lesson: 0, ranked: 0, review: 0 });

/** ¿Algún contador llegó a su umbral? */
export function adDue(counts: AdPacingCounts): boolean {
  return (Object.keys(AD_PACING_THRESHOLDS) as AdActivity[]).some(
    (k) => counts[k] >= AD_PACING_THRESHOLDS[k],
  );
}

/** ¿Ya toca, o toca con una sesión más? Es cuando conviene tener el anuncio cargado. */
export function adNear(counts: AdPacingCounts): boolean {
  return (Object.keys(AD_PACING_THRESHOLDS) as AdActivity[]).some(
    (k) => counts[k] >= AD_PACING_THRESHOLDS[k] - 1,
  );
}

/** ¿Acaba de salir de la gracia? Sólo si antes se sabía que estaba: al abrir la app todavía no se sabe. */
export function adGraceEnded(
  before: { lessons: number | undefined; ranked: number | undefined },
  now: { lessons: number | undefined; ranked: number | undefined },
): boolean {
  if (before.lessons === undefined || before.ranked === undefined) return false;
  return inAdGrace(before.lessons, before.ranked) && !inAdGrace(now.lessons, now.ranked);
}

export function parseCounts(raw: string | null): AdPacingCounts {
  const counts = emptyCounts();
  if (!raw) return counts;
  try {
    const data = JSON.parse(raw) as Partial<Record<AdActivity, unknown>>;
    for (const k of Object.keys(counts) as AdActivity[]) {
      const n = data[k];
      if (typeof n === 'number' && Number.isFinite(n) && n > 0) counts[k] = Math.floor(n);
    }
  } catch {
    // Valor roto: se empieza de cero.
  }
  return counts;
}

export interface PacingStorage {
  get(): Promise<string | null>;
  set(value: string): Promise<void>;
}

const KEY = 'polygo.adPacing.v1';

const defaultStorage: PacingStorage =
  Platform.OS === 'web'
    ? { get: async () => null, set: async () => {} }
    : {
        get: () => SecureStore.getItemAsync(KEY),
        set: (value) => SecureStore.setItemAsync(KEY, value),
      };

export type ShowOutcome = 'closed' | 'not_ready' | 'blocked' | 'error';

export function createAdPacer(deps: {
  storage?: PacingStorage;
  /** Muestra el intersticial si está cargado (no espera). */
  show: () => Promise<{ outcome: ShowOutcome }>;
  preload: () => void;
  /** Plus, Sin publicidad o sin sesión: nunca va a ver anuncios. */
  isExcluded?: () => boolean;
  /** Primeras lecciones de la cuenta: ni se cuenta ni se muestra. */
  inGrace?: () => boolean;
  onShown?: (outcome: ShowOutcome) => void;
}) {
  const storage = deps.storage ?? defaultStorage;
  let counts: AdPacingCounts | null = null;
  // Sesiones ya contadas (un resultado que se vuelve a dibujar no cuenta dos veces).
  const recorded = new Set<string>();

  async function load(): Promise<AdPacingCounts> {
    if (counts) return counts;
    try {
      counts = parseCounts(await storage.get());
    } catch {
      counts = emptyCounts();
    }
    return counts;
  }

  function save(): void {
    if (!counts) return;
    storage.set(JSON.stringify(counts)).catch(() => {});
  }

  return {
    /** Cuenta una sesión terminada (`key` único por sesión). Precarga si ya toca anuncio o falta una sesión. */
    async record(kind: AdActivity, key: string): Promise<void> {
      if (recorded.has(key)) return;
      recorded.add(key);
      if (deps.inGrace?.()) return;
      const c = await load();
      c[kind] += 1;
      save();
      if (adNear(c)) deps.preload();
    },

    /** Al abrir la app (o volver): si ya toca o falta una sesión, deja el anuncio cargándose. */
    async prepare(): Promise<void> {
      try {
        if (deps.isExcluded?.() || deps.inGrace?.()) return;
        if (adNear(await load())) deps.preload();
      } catch {
        // Un anuncio nunca rompe la app.
      }
    },

    /**
     * Al salir de unos resultados: si toca, muestra el intersticial y reinicia los contadores.
     * Nunca tira error ni demora la navegación si no hay anuncio listo.
     */
    async showIfDue(): Promise<void> {
      try {
        if (deps.inGrace?.()) return;
        const c = await load();
        if (!adDue(c)) return;
        const { outcome } = await deps.show();
        deps.onShown?.(outcome);
        // Excluido (Plus, Sin publicidad): no se acumula deuda de anuncios. Si sólo falta el SDK o el
        // anuncio, queda pendiente para la próxima salida de resultados.
        if (outcome === 'closed' || (outcome === 'blocked' && deps.isExcluded?.())) {
          counts = emptyCounts();
          save();
        }
      } catch {
        // Un anuncio nunca rompe la navegación.
      }
    },

    /** Sólo tests. */
    async peek(): Promise<AdPacingCounts> {
      return { ...(await load()) };
    },
  };
}

export type AdPacer = ReturnType<typeof createAdPacer>;
