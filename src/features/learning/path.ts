/**
 * Geometría del mapa de aprendizaje: un sendero sinuoso que cruza de izquierda a derecha. La onda
 * continúa entre unidades porque el índice es global. La lección actual ocupa una fila más alta (su nodo es más grande y tiene
 * brillo) y se arrima a su borde.
 */

import { XP } from '@shared/xp';

import type { LessonStatus } from './curriculum';

/** Diámetro de un nodo común. */
export const MAP_NODE_SIZE = 64;
/** Diámetro del anillo exterior del nodo actual. */
export const MAP_CURRENT_SIZE = 96;
export const MAP_ROW_HEIGHT = 96;
export const MAP_CURRENT_ROW_HEIGHT = 136;

export interface PathPoint {
  x: number;
  y: number;
}

export function mapRowHeight(status: LessonStatus): number {
  return status === 'current' ? MAP_CURRENT_ROW_HEIGHT : MAP_ROW_HEIGHT;
}

/**
 * Posición en la onda del nodo `globalIndex`, entre -1 (izquierda) y 1 (derecha). Con este desfase
 * nunca cae en el centro: ±0.5 o ±1.
 */
export function mapWave(globalIndex: number): number {
  // Negativo al principio: el recorrido arranca a la izquierda y cruza hacia la derecha.
  return -Math.sin(Math.PI / 6 + (globalIndex * Math.PI) / 3);
}

/** Centro horizontal de un nodo: la onda recorre el ancho sin sacar el nodo actual del contenedor. */
export function mapNodeX(globalIndex: number, width: number, status: LessonStatus): number {
  const wave = mapWave(globalIndex);
  const edge = MAP_CURRENT_SIZE / 2 + 2;
  // La lección actual se arrima a su borde (como un extremo de la onda).
  const reach = status === 'current' ? Math.sign(wave) : wave;
  const amplitude = Math.max(0, Math.min(width * 0.3, width / 2 - edge));
  return Math.round(width / 2 + reach * amplitude);
}

/** Centros de los nodos de un tramo y su alto total (las filas de la lección actual son más altas). */
export function mapLayout(
  firstIndex: number,
  statuses: readonly LessonStatus[],
  width: number,
): { points: PathPoint[]; height: number } {
  let y = 0;
  const points = statuses.map((status, i): PathPoint => {
    const row = mapRowHeight(status);
    const x = mapNodeX(firstIndex + i, width, status);
    const point: PathPoint = { x, y: y + row / 2 };
    y += row;
    return point;
  });
  return { points, height: y };
}

/** Dónde empieza una unidad, en coordenadas del contenido; `unitId` null: lo que sigue a la última. */
export interface UnitTop {
  unitId: string | null;
  top: number;
}

/**
 * Unidad de la tarjeta fija (una sola a la vez): la primera se fija cuando su propia tarjeta llega
 * arriba; las siguientes la reemplazan recién cuando su comienzo llega a la tarjeta (`cardBottom`).
 */
export function pinnedUnitId(
  tops: readonly UnitTop[],
  scrollY: number,
  cardTop: number,
  cardBottom: number,
): string | null {
  const reached = tops.filter((u, i) => u.top < scrollY + (i === 0 ? cardTop : cardBottom));
  return reached.at(-1)?.unitId ?? null;
}

/**
 * Hasta dónde bajar para mostrar la lección actual a la altura `focus`. Si es de las primeras de su
 * unidad, baja un poco más: la tarjeta fija tiene que mostrar esa unidad y no la anterior.
 * `unitTop` es null en la primera unidad (su tarjeta ya está en el camino).
 */
export function lessonScrollY(
  lessonY: number,
  unitTop: number | null,
  focus: number,
  cardBottom: number,
): number {
  const centered = lessonY - focus;
  // 8 de margen: el alto de la tarjeta fija es aproximado hasta que se dibuja.
  const reachesUnit = unitTop === null ? 0 : unitTop - cardBottom + 8;
  return Math.max(0, centered, reachesUnit);
}

/** Círculo del repaso diario: el primer nodo arriba y los demás en el sentido del reloj. */
export function circleLayout(
  count: number,
  width: number,
): { points: PathPoint[]; center: PathPoint; radius: number; height: number } {
  const radius = Math.max(0, Math.min(122, (width - MAP_CURRENT_SIZE) / 2));
  const center = { x: width / 2, y: MAP_CURRENT_SIZE / 2 + radius };
  const points = Array.from({ length: count }, (_, i): PathPoint => {
    const angle = (2 * Math.PI * i) / count - Math.PI / 2;
    return {
      x: Math.round(center.x + radius * Math.cos(angle)),
      y: Math.round(center.y + radius * Math.sin(angle)),
    };
  });
  const bottom = Math.max(center.y, ...points.map((p) => p.y));
  return { points, center, radius, height: Math.round(bottom + MAP_CURRENT_SIZE / 2) };
}

/** Arco del círculo entre dos nodos seguidos. */
export function arcPath(from: PathPoint, to: PathPoint, radius: number): string {
  return `M ${from.x} ${from.y} A ${radius} ${radius} 0 0 1 ${to.x} ${to.y}`;
}

/** Curva SVG entre dos centros con tangentes verticales (tramo suave). */
export function segmentPath(from: PathPoint, to: PathPoint): string {
  const midY = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
}

/**
 * Precisión mínima (al primer intento) para 2 y 3 estrellas. La misma regla en el servidor
 * (lesson_star_totals, migración 20270220120000): cambiar las dos juntas.
 */
export const TWO_STARS_MIN_ACCURACY = 0.6;
export const THREE_STARS_MIN_ACCURACY = 0.9;

/**
 * Estrellas de una lección completada según su mejor precisión al primer intento:
 * 3 desde 90 % (la lección se vuelve dorada), 2 desde 60 %, 1 por completarla.
 */
export function lessonStars(bestAccuracy: number | null): 0 | 1 | 2 | 3 {
  if (bestAccuracy === null) return 0;
  if (bestAccuracy >= THREE_STARS_MIN_ACCURACY) return 3;
  if (bestAccuracy >= TWO_STARS_MIN_ACCURACY) return 2;
  return 1;
}

/** Tipo de lección según su id (las de consolidación se generan en content/path.ts). */
export type LessonKind = 'lesson' | 'review' | 'listening' | 'words' | 'final';

export function lessonKind(lessonId: string): LessonKind {
  if (/-rev\d+$/.test(lessonId)) return 'review';
  if (lessonId.endsWith('-listen')) return 'listening';
  if (lessonId.endsWith('-words')) return 'words';
  if (lessonId.endsWith('-final')) return 'final';
  return 'lesson';
}

/**
 * La XP que da una lección: completa la primera vez, poca al repetirla y nada si hoy ya repetiste las
 * que suman (`repeatsToday`: useLessonRepeatsToday).
 */
export function lessonXp(completed: boolean, repeatsToday: number): number {
  if (!completed) return XP.amounts.lesson_first;
  return repeatsToday < XP.dailyCaps.lesson_repeat ? XP.amounts.lesson_repeat : 0;
}
