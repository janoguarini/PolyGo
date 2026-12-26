import type { Exercise, ExerciseType } from '@shared/exercises';

import type { UnitSummary } from '@/features/learning/curriculum';
import { lessonKind } from '@/features/learning/path';

/**
 * Prueba para saltar al nivel siguiente: 12 preguntas de las últimas lecciones de todo el nivel (una por
 * unidad, repartidas del principio al final). Hay 3 corazones: cada error gasta uno y sin corazones termina.
 * Lógica pura: las preguntas se bajan en api.ts.
 */
export const SKIP_QUESTIONS = 12;
export const SKIP_HEARTS = 3;
/** Últimas lecciones de cada unidad de las que salen las preguntas (lo más avanzado de la unidad). */
const LESSONS_PER_UNIT = 3;

/** Tipos con una sola respuesta clara: una respuesta abierta podría rechazar algo que está bien. */
export const SKIP_TYPES = ['fill_blank', 'order_words', 'translation_choice'] as const;
/** Tipo que se busca en cada posición (si la unidad no lo tiene, cualquier otro de SKIP_TYPES). */
const TYPE_ORDER: readonly ExerciseType[] = [
  'translation_choice',
  'fill_blank',
  'order_words',
  'fill_blank',
];

type SourceUnit = Pick<UnitSummary, 'id' | 'position'> & { lessons: readonly { id: string }[] };

/** Lecciones de las que salen las preguntas, por unidad. */
export function skipSources(units: readonly SourceUnit[]): string[][] {
  return [...units]
    .sort((a, b) => a.position - b.position)
    .map((u) =>
      u.lessons
        .filter((l) => lessonKind(l.id) === 'lesson')
        .slice(-LESSONS_PER_UNIT)
        .map((l) => l.id),
    )
    .filter((ids) => ids.length > 0);
}

function shuffle<T>(list: readonly T[], random: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

const usable = (e: Exercise) => {
  const p = e.payload;
  if (p.type === 'fill_blank' || p.type === 'translation_choice') {
    // Sin opciones con notas entre paréntesis («negación (is not…)»): enseñan, no miden.
    return (
      p.options.length >= 3 &&
      p.options.includes(e.answer) &&
      !p.options.some((o) => /[()]/.test(o))
    );
  }
  return p.type === 'order_words' && p.tokens.length >= 3;
};

/**
 * Elige las preguntas al azar (cada intento es distinto), en el orden del camino. Con más unidades que
 * preguntas, sortea cuáles; con menos, da otra vuelta. [] = el nivel no alcanza para una prueba justa.
 */
export function pickSkipQuestions(
  sources: readonly (readonly string[])[],
  exercises: readonly Exercise[],
  random: () => number = Math.random,
): Exercise[] {
  const pools = sources.map((ids) =>
    shuffle(
      exercises.filter((e) => e.lessonId !== null && ids.includes(e.lessonId) && usable(e)),
      random,
    ),
  );
  const picked: { unit: number; exercise: Exercise }[] = [];
  const answers = new Set<string>();
  let slot = 0;
  for (let found = true; found && picked.length < SKIP_QUESTIONS;) {
    found = false;
    for (const unit of shuffle([...pools.keys()], random)) {
      if (picked.length === SKIP_QUESTIONS) break;
      // La misma respuesta no se pregunta dos veces.
      const free = pools[unit]!.filter((e) => !answers.has(e.answer));
      const wanted = TYPE_ORDER[slot % TYPE_ORDER.length];
      const exercise = free.find((e) => e.type === wanted) ?? free[0];
      if (!exercise) continue;
      found = true;
      slot++;
      answers.add(exercise.answer);
      picked.push({ unit, exercise });
    }
  }
  if (picked.length < SKIP_QUESTIONS) return [];
  return picked.sort((a, b) => a.unit - b.unit).map((p) => p.exercise);
}

/** Estado de la prueba con las respuestas dadas (true = acierto). */
export function skipOutcome(answers: readonly boolean[]) {
  const errors = answers.filter((ok) => !ok).length;
  const failed = errors >= SKIP_HEARTS;
  const finished = failed || answers.length >= SKIP_QUESTIONS;
  return {
    correct: answers.length - errors,
    hearts: Math.max(0, SKIP_HEARTS - errors),
    finished,
    passed: finished && !failed,
  };
}
