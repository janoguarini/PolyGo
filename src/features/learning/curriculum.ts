/**
 * Estado de cada lección en el mapa. Replica la regla de desbloqueo del servidor (is_lesson_unlocked):
 * el orden de unidades es el de la ruta del usuario (fetchCurriculum ya las trae ordenadas y con la
 * posición de su ruta: fase C.4);
 * el orden es lineal dentro de cada nivel y cada nivel arranca desbloqueado.
 */

export type LessonStatus = 'completed' | 'current' | 'locked';

export interface LessonSummary {
  id: string;
  unitId: string;
  position: number;
  title: string;
  objective: string;
}

export interface UnitSummary {
  id: string;
  /** Nivel MCER (A1, A2). */
  level: string;
  position: number;
  title: string;
  titleEn: string;
  description: string;
  emoji: string;
  lessons: LessonSummary[];
}

export interface LessonProgress {
  lessonId: string;
  timesCompleted: number;
  bestAccuracy: number;
}

export interface LessonWithStatus extends LessonSummary {
  status: LessonStatus;
  bestAccuracy: number | null;
}

export interface UnitWithStatus extends Omit<UnitSummary, 'lessons'> {
  lessons: LessonWithStatus[];
  completedCount: number;
}

export function withStatus(
  units: UnitSummary[],
  progress: LessonProgress[],
): {
  units: UnitWithStatus[];
  /** Lección que toca en cada nivel (ausente si el nivel está terminado). */
  currentByLevel: Partial<Record<string, LessonWithStatus>>;
} {
  const done = new Map(progress.filter((p) => p.timesCompleted > 0).map((p) => [p.lessonId, p]));
  let previousCompleted = true;
  let level: string | null = null;
  const currentByLevel: Partial<Record<string, LessonWithStatus>> = {};

  const result = [...units]
    .sort((a, b) => a.level.localeCompare(b.level) || a.position - b.position)
    .map((unit) => {
      if (unit.level !== level) {
        level = unit.level;
        previousCompleted = true;
      }
      const lessons = [...unit.lessons]
        .sort((a, b) => a.position - b.position)
        .map((lesson): LessonWithStatus => {
          const record = done.get(lesson.id);
          const status: LessonStatus = record
            ? 'completed'
            : previousCompleted
              ? 'current'
              : 'locked';
          previousCompleted = Boolean(record);
          const item = { ...lesson, status, bestAccuracy: record ? record.bestAccuracy : null };
          if (status === 'current' && !currentByLevel[unit.level]) {
            currentByLevel[unit.level] = item;
          }
          return item;
        });
      return {
        ...unit,
        lessons,
        completedCount: lessons.filter((l) => l.status === 'completed').length,
      };
    });

  return { units: result, currentByLevel };
}

/**
 * Con ruta: sólo las unidades de la ruta, en su orden (una unidad publicada fuera de la ruta del
 * usuario no es parte de su camino). Sin ruta: todas, por posición.
 */
export function orderByRoute<T extends { id: string; level: string; position: number }>(
  units: readonly T[],
  route: ReadonlyMap<string, number> | null,
): T[] {
  if (!route) return [...units];
  return units
    .filter((u) => route.has(u.id))
    .sort((a, b) => a.level.localeCompare(b.level) || route.get(a.id)! - route.get(b.id)!);
}

/** La lección en su nivel, con la anterior (la que la desbloquea) y la que sigue. */
export function lessonPlace(units: readonly UnitWithStatus[], lessonId: string) {
  const level = units.find((u) => u.lessons.some((l) => l.id === lessonId))?.level;
  if (!level) return undefined;
  const ordered = units.filter((u) => u.level === level).flatMap((u) => u.lessons);
  const i = ordered.findIndex((l) => l.id === lessonId);
  return { level, lesson: ordered[i]!, previous: ordered[i - 1], following: ordered[i + 1] };
}

type StatusResult = ReturnType<typeof withStatus>;
const statusCache = new WeakMap<
  readonly UnitSummary[],
  WeakMap<readonly LessonProgress[], StatusResult>
>();

/**
 * withStatus con memoria: con el mismo camino y el mismo progreso (las mismas referencias que guarda
 * React Query) devuelve el MISMO resultado sin recalcularlo. Aprender, el menú de cursos y el perfil lo
 * piden en cada render (el menú, para los 8 idiomas: ~3.800 lecciones); así el trabajo se hace una vez
 * por dato nuevo y los componentes de abajo reciben referencias estables. El resultado no se modifica.
 */
export function withStatusCached(units: UnitSummary[], progress: LessonProgress[]): StatusResult {
  let byProgress = statusCache.get(units);
  if (!byProgress) {
    byProgress = new WeakMap();
    statusCache.set(units, byProgress);
  }
  let result = byProgress.get(progress);
  if (!result) {
    result = withStatus(units, progress);
    byProgress.set(progress, result);
  }
  return result;
}

/**
 * Nivel que muestra el camino: el primero sin terminar desde el que empezaste (sin selector de nivel).
 */
export function pathLevel(units: readonly UnitWithStatus[], startLevel: string) {
  const levels = [...new Set(units.map((u) => u.level))];
  const reachable = levels.slice(
    Math.max(0, levels.indexOf(startLevel as (typeof levels)[number])),
  );
  const level =
    reachable.find((l) =>
      units.some((u) => u.level === l && u.completedCount < u.lessons.length),
    ) ??
    reachable[reachable.length - 1] ??
    'A1';
  return { level, levels, reachable };
}
