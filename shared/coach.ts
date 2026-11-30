/**
 * Coach de PolyGo (primera versión): diagnóstico y selección con reglas fijas, sin IA generativa.
 *
 * Trabaja sobre el historial real del alumno (user_word_progress: vistas, errores y etapa de cada
 * palabra estudiada, agrupadas por la unidad que las enseña). No inventa ejercicios: la sesión usa
 * ítems ya publicados y corregibles del catálogo, elegidos y corregidos por el servidor
 * (buildFocusPlan con foco 'coach'). Nunca afirma una debilidad sin evidencia mínima: con pocos datos
 * el diagnóstico es 'insufficient_data' y la app muestra un mensaje neutral.
 *
 * Lo usan la app (para mostrar el diagnóstico) y la Edge Function (para armar la sesión).
 */
import type { FocusProgress, TopicUnit } from './focusReview';
import { COACH } from './plus';

/** Umbrales de evidencia. Cambiarlos acá; los tests los fijan. */
export const COACH_EVIDENCE = {
  /** Palabras estudiadas (en total) para dar cualquier diagnóstico. */
  minStudiedWords: 8,
  /** Palabras estudiadas de una unidad para opinar sobre ella. */
  minUnitWords: 3,
  /** Errores en una unidad para llamarla débil. */
  minUnitMistakes: 2,
  /** Errores / vistas a partir del cual una unidad es débil. */
  weakErrorRate: 0.2,
  /** Por debajo de esto (y con etapa ≥ 2 de media) una unidad es fuerte. */
  strongErrorRate: 0.08,
} as const;

/** Segundos por ejercicio para estimar la duración (mismo rango que el repaso inteligente). */
const SECONDS_PER_EXERCISE = { low: 20, high: 28 } as const;

export interface CoachArea {
  unit: TopicUnit;
  /** Palabras de la unidad que estudiaste. */
  studied: number;
  /** Veces que viste sus palabras (suma de vistas). */
  seen: number;
  /** Errores en total en sus palabras. */
  mistakes: number;
  /** Palabras que te siguen costando (2+ errores, ≥ ⅓ de errores o etapa 0 tras 3 vistas). */
  struggling: number;
  /** mistakes / seen, entre 0 y 1. */
  errorRate: number;
}

export type CoachDiagnosis =
  | { status: 'insufficient_data'; studied: number; needed: number }
  | { status: 'all_good'; studied: number; strong: CoachArea[] }
  | {
      status: 'ok';
      studied: number;
      /** Hasta COACH.maxAreas, la más débil primero. */
      weak: CoachArea[];
      strong: CoachArea[];
      /** Ejercicios de la sesión propuesta y su duración estimada. */
      exercises: number;
      minutes: { low: number; high: number };
    };

const struggles = (e: FocusProgress) =>
  e.incorrectCount >= 2 ||
  (e.seenCount > 0 && e.incorrectCount / e.seenCount >= 1 / 3) ||
  (e.stage === 0 && e.seenCount >= 3);

function areaOf(unit: TopicUnit, mine: readonly FocusProgress[]): CoachArea {
  const seen = mine.reduce((n, e) => n + e.seenCount, 0);
  const mistakes = mine.reduce((n, e) => n + e.incorrectCount, 0);
  return {
    unit,
    studied: mine.length,
    seen,
    mistakes,
    struggling: mine.filter(struggles).length,
    errorRate: seen > 0 ? Math.min(1, mistakes / seen) : 0,
  };
}

/** Prioridad entre áreas débiles: más palabras que cuestan, después más tasa de error, después id. */
const byWeakness = (a: CoachArea, b: CoachArea) =>
  b.struggling - a.struggling ||
  b.errorRate - a.errorRate ||
  b.mistakes - a.mistakes ||
  a.unit.id.localeCompare(b.unit.id);

export function diagnose(
  units: readonly TopicUnit[],
  entries: readonly FocusProgress[],
): CoachDiagnosis {
  const studiedEntries = entries.filter((e) => e.seenCount > 0);
  const studied = studiedEntries.length;
  if (studied < COACH_EVIDENCE.minStudiedWords) {
    return { status: 'insufficient_data', studied, needed: COACH_EVIDENCE.minStudiedWords };
  }
  const areas = units.flatMap((unit) => {
    const mine = studiedEntries.filter((e) => e.word.unit_id === unit.id);
    return mine.length >= COACH_EVIDENCE.minUnitWords ? [areaOf(unit, mine)] : [];
  });
  const weak = areas
    .filter(
      (a) =>
        a.mistakes >= COACH_EVIDENCE.minUnitMistakes &&
        a.errorRate >= COACH_EVIDENCE.weakErrorRate &&
        a.struggling > 0,
    )
    .sort(byWeakness)
    .slice(0, COACH.maxAreas);
  const weakIds = new Set(weak.map((a) => a.unit.id));
  const strong = areas
    .filter((a) => !weakIds.has(a.unit.id) && a.errorRate < COACH_EVIDENCE.strongErrorRate)
    .sort((a, b) => a.errorRate - b.errorRate || b.studied - a.studied)
    .slice(0, 2);
  if (weak.length === 0) return { status: 'all_good', studied, strong };
  const exercises = Math.min(
    COACH.sessionSize,
    pickCoachReview(
      studiedEntries,
      weak.map((a) => a.unit.id),
    ).length,
  );
  return {
    status: 'ok',
    studied,
    weak,
    strong,
    exercises,
    minutes: {
      low: Math.max(1, Math.round((exercises * SECONDS_PER_EXERCISE.low) / 60)),
      high: Math.max(1, Math.round((exercises * SECONDS_PER_EXERCISE.high) / 60)),
    },
  };
}

/**
 * Palabras de la sesión de Coach, siempre de las unidades pedidas. Primero tus errores: las que más
 * cuestan primero (más errores, después etapa más baja, después id), repartidas por turnos entre
 * unidades para que ninguna se quede sin práctica. Si no llegan a `size`, se completa con refuerzo:
 * otras palabras ya estudiadas de esas unidades, las más flojas primero (etapa más baja, más errores,
 * menos vistas), para que la sesión nunca quede de 1 o 2 ejercicios.
 */
export function pickCoachReview<T extends FocusProgress>(
  entries: readonly T[],
  unitIds: readonly string[],
  size: number = COACH.sessionSize,
): T[] {
  const queues = unitIds.map((unitId) =>
    entries
      .filter(
        (e) =>
          e.seenCount > 0 && e.word.unit_id === unitId && (e.incorrectCount > 0 || struggles(e)),
      )
      .sort(
        (a, b) =>
          Number(struggles(b)) - Number(struggles(a)) ||
          b.incorrectCount - a.incorrectCount ||
          a.stage - b.stage ||
          a.word.id.localeCompare(b.word.id),
      ),
  );
  const out: T[] = [];
  const seen = new Set<string>();
  for (let round = 0; out.length < size; round++) {
    let added = false;
    for (const queue of queues) {
      const entry = queue[round];
      if (!entry || seen.has(entry.word.id)) continue;
      seen.add(entry.word.id);
      out.push(entry);
      added = true;
      if (out.length >= size) break;
    }
    if (!added && queues.every((q) => round >= q.length)) break;
  }
  if (out.length < size) {
    // Sólo de las unidades pedidas: la base rechaza un plan de Coach con palabras de otra unidad.
    const inUnits = new Set(unitIds);
    const refill = entries
      .filter((e) => e.seenCount > 0 && !seen.has(e.word.id) && inUnits.has(e.word.unit_id ?? ''))
      .sort(
        (a, b) =>
          a.stage - b.stage ||
          b.incorrectCount - a.incorrectCount ||
          a.seenCount - b.seenCount ||
          a.word.id.localeCompare(b.word.id),
      );
    for (const entry of refill) {
      if (out.length >= size) break;
      seen.add(entry.word.id);
      out.push(entry);
    }
  }
  return out;
}

/** Valida los ids de unidad de un pedido de Coach: 1 a COACH.maxAreas, sin repetir. */
export function parseCoachUnits(raw: unknown): string[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > COACH.maxAreas) return null;
  if (!raw.every((u) => typeof u === 'string' && /^[\w-]{1,100}$/.test(u))) return null;
  const units = raw as string[];
  return new Set(units).size === units.length ? [...units] : null;
}

/** Duración estimada de una sesión de n ejercicios. */
export function sessionMinutes(exercises: number): { low: number; high: number } {
  return {
    low: Math.max(1, Math.round((exercises * SECONDS_PER_EXERCISE.low) / 60)),
    high: Math.max(1, Math.round((exercises * SECONDS_PER_EXERCISE.high) / 60)),
  };
}

/**
 * Si las unidades elegidas no alcanzan para COACH.minSession ejercicios, suma otras unidades que
 * estudiaste (hasta COACH.maxAreas), las más flojas primero (etapa media más baja, después más palabras
 * estudiadas). Así la sesión llega al mínimo sin salirse de las unidades pedidas (lo valida la base).
 */
function widenUnits(unitIds: readonly string[], entries: readonly FocusProgress[]): string[] {
  const ids = [...unitIds];
  if (pickCoachReview(entries, ids).length >= COACH.minSession) return ids;
  const byUnit = new Map<string, { stages: number; words: number }>();
  for (const e of entries) {
    const unitId = e.word.unit_id;
    if (e.seenCount <= 0 || !unitId || ids.includes(unitId)) continue;
    const u = byUnit.get(unitId) ?? { stages: 0, words: 0 };
    u.stages += e.stage;
    u.words += 1;
    byUnit.set(unitId, u);
  }
  const extra = [...byUnit.entries()]
    .sort(
      ([ai, a], [bi, b]) =>
        a.stages / a.words - b.stages / b.words || b.words - a.words || ai.localeCompare(bi),
    )
    .map(([id]) => id);
  for (const id of extra) {
    if (ids.length >= COACH.maxAreas) break;
    if (pickCoachReview(entries, ids).length >= COACH.minSession) break;
    ids.push(id);
  }
  return ids;
}

export interface CoachSessionPlan {
  /** focus = tus áreas débiles; maintenance = sin áreas débiles, pero hay palabras con errores. */
  kind: 'focus' | 'maintenance';
  unitIds: string[];
  exercises: number;
  minutes: { low: number; high: number };
}

/**
 * Qué sesión proponer. Con áreas débiles, esas. Si no hay (o no alcanza la evidencia para llamarlas
 * débiles) pero hay palabras con errores, una sesión de mantenimiento con las unidades que más errores
 * tienen. Usa las mismas reglas que el servidor (pickCoachReview), así que lo prometido es lo que se
 * practica. null = no hay nada que entrenar.
 */
export function coachSessionPlan(
  diagnosis: CoachDiagnosis,
  entries: readonly FocusProgress[],
): CoachSessionPlan | null {
  if (diagnosis.status === 'ok' && diagnosis.exercises > 0) {
    const unitIds = widenUnits(
      diagnosis.weak.map((a) => a.unit.id),
      entries,
    );
    const exercises = pickCoachReview(entries, unitIds).length;
    return { kind: 'focus', unitIds, exercises, minutes: sessionMinutes(exercises) };
  }
  const mistakesByUnit = new Map<string, number>();
  for (const e of entries) {
    if (e.seenCount <= 0 || !e.word.unit_id) continue;
    if (e.incorrectCount > 0 || struggles(e)) {
      mistakesByUnit.set(
        e.word.unit_id,
        (mistakesByUnit.get(e.word.unit_id) ?? 0) + Math.max(1, e.incorrectCount),
      );
    }
  }
  const withMistakes = [...mistakesByUnit.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, COACH.maxAreas)
    .map(([id]) => id);
  if (withMistakes.length === 0) return null;
  const unitIds = widenUnits(withMistakes, entries);
  const exercises = pickCoachReview(entries, unitIds).length;
  if (exercises === 0) return null;
  return { kind: 'maintenance', unitIds, exercises, minutes: sessionMinutes(exercises) };
}

// ---------------------------------------------------------------------------------------------
// Recorrido de tus errores (sólo lectura, sale del repaso espaciado v1: shared/srs.ts).
//
// Un error es una palabra en la que te equivocaste alguna vez (incorrectCount > 0). Su etapa dice
// en qué punto está: 0 = por eliminar (la fallaste y todavía no la aseguraste); 1–2 = en control (la
// acertaste y el repaso espaciado te la vuelve a tomar al día, a los 3 y a los 7 días); 3 = eliminada
// para siempre (pasó los tres controles). Un fallo la devuelve a 0. No hay datos inventados: es el
// mismo estado que guarda la base (user_word_progress).

/** Etapa en que un error cuenta como eliminado (la de «dominada» del SRS v1). */
export const ERROR_ELIMINATED_STAGE = 3;
/** Controles que tiene que pasar un error para eliminarse (al día, a los 3 y a los 7 días). */
export const ERROR_CHECKS = 3;

export interface ErrorJourney<T extends FocusProgress> {
  /** Por eliminar: más errores primero. */
  toFix: T[];
  /** En control: el próximo control primero. */
  inCheck: T[];
  /** Eliminados para siempre. */
  eliminated: T[];
  /** Total de palabras con errores (las tres listas). */
  total: number;
  /** Controles que tocan ya (vencidos). */
  checksDue: number;
  /** Próximo control futuro: días hasta él (redondeado hacia arriba) y cuántas palabras lo tienen. */
  nextCheck: { days: number; count: number } | null;
}

const DAY_MS = 86_400_000;

export function errorJourney<T extends FocusProgress>(
  entries: readonly T[],
  now: number,
): ErrorJourney<T> {
  const errors = entries.filter((e) => e.seenCount > 0 && e.incorrectCount > 0);
  const byMistakes = (a: T, b: T) =>
    b.incorrectCount - a.incorrectCount || a.word.id.localeCompare(b.word.id);
  const dueAt = (e: T) => (e.nextReviewAt === null ? Infinity : Date.parse(e.nextReviewAt));
  const toFix = errors.filter((e) => e.stage <= 0).sort(byMistakes);
  const inCheck = errors
    .filter((e) => e.stage > 0 && e.stage < ERROR_ELIMINATED_STAGE)
    .sort((a, b) => dueAt(a) - dueAt(b) || byMistakes(a, b));
  const eliminated = errors.filter((e) => e.stage >= ERROR_ELIMINATED_STAGE).sort(byMistakes);
  const checksDue = inCheck.filter((e) => dueAt(e) <= now).length;
  const future = inCheck.map(dueAt).filter((t) => t > now && Number.isFinite(t));
  let nextCheck: ErrorJourney<T>['nextCheck'] = null;
  if (future.length > 0) {
    const days = Math.max(1, Math.ceil((Math.min(...future) - now) / DAY_MS));
    nextCheck = {
      days,
      count: future.filter((t) => Math.max(1, Math.ceil((t - now) / DAY_MS)) === days).length,
    };
  }
  return { toFix, inCheck, eliminated, total: errors.length, checksDue, nextCheck };
}

/** Qué hay en una sesión de Coach: errores por eliminar, controles y refuerzo (para mostrarlo antes). */
export function sessionMix(picked: readonly FocusProgress[]): {
  errors: number;
  checks: number;
  boost: number;
} {
  let errors = 0;
  let checks = 0;
  for (const e of picked) {
    if (e.incorrectCount <= 0) continue;
    if (e.stage <= 0) errors++;
    else checks++;
  }
  return { errors, checks, boost: picked.length - errors - checks };
}
