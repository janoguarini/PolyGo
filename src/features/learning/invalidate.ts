import type { QueryClient } from '@tanstack/react-query';

/**
 * Segundos segmentos de ['learning', …] que son CONTENIDO del curso, no progreso: el camino
 * (unidades y lecciones de tu ruta) y el banco de palabras. Dependen del curso y de la ruta asignada
 * (curriculum_visible_unit_ids), nunca de las lecciones completadas, así que terminar una lección,
 * abrir un cofre o comprar un protector no los cambia. Recargarlos tras cada lección volvía a bajar el
 * banco entero (inglés: 4.244 palabras, ~2,2 MB de JSON medido el 2026-11-28) y todo el currículo.
 * Al cambiar de curso o de idioma se sigue invalidando todo ['learning'] (las claves llevan el curso).
 */
const CONTENT_SEGMENTS = new Set<unknown>(['curriculum', 'pool']);

/** Refresca progreso, resumen, palabras, dominio, misiones, polys… sin volver a bajar contenido. */
export function invalidateLearningProgress(qc: QueryClient): Promise<void> {
  return qc.invalidateQueries({
    queryKey: ['learning'],
    predicate: (query) => !CONTENT_SEGMENTS.has(query.queryKey[1]),
  });
}
