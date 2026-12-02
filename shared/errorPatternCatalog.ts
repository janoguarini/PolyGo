/**
 * Lo que el Coach le dice a la persona sobre cada patrón, en SU idioma (el `source` del curso). Las
 * explicaciones las escribimos nosotros una vez; el ejemplo es siempre el error REAL de la persona,
 * de ahí sale la sensación de que el Coach «te lee».
 *
 * Primero los textos propios del curso (su kit: coachKit<Target><Source>.ts), después los genéricos
 * en su idioma (coachText.ts).
 */
import { coachKit, type CoachCourse } from './coachKits';
import { coachText, type PatternCopy } from './coachText';
import type { PatternSummary } from './errorPatterns';

export type { PatternCopy } from './coachText';

export function describePattern(s: PatternSummary, course: CoachCourse): PatternCopy {
  const copy = coachKit(course)?.catalog[s.pattern] ?? coachText(course.source).generic[s.pattern];
  return copy
    ? copy(s, course.target)
    : { title: coachText(course.source).fallbackTitle, explain: '' };
}

/** ¿Hay texto para este patrón en este curso? (los tests lo exigen para todo lo que emiten las reglas) */
export const hasPatternCopy = (pattern: string, course: CoachCourse): boolean =>
  Boolean(coachKit(course)?.catalog[pattern] ?? coachText(course.source).generic[pattern]);

/** «Te pasó 1 vez» / «3 veces». */
export const timesLabel = (n: number, source: string) => coachText(source).times(n);
