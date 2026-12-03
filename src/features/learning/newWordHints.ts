import type { Exercise } from '@shared/exercises';

/**
 * «Palabra nueva: tócala para ver qué significa» (lecciones A1). Para alguien que arranca un idioma
 * sin saber nada: la primera vez que una palabra que nunca vio aparece sola en un ejercicio de elegir
 * su traducción (translation_choice), puede tocarla y ver el significado. Sólo en esa primera
 * aparición: después ya la conoce y el ejercicio vuelve a ser una pregunta.
 *
 * Devuelve los ids de los ejercicios que llevan la ayuda. `seen`: palabras que el usuario ya vio en
 * alguna sesión (user_word_progress); null = todavía no se sabe, y entonces no se marca ninguna.
 */
export function pickNewWordHints(
  exercises: readonly Exercise[],
  seen: ReadonlySet<string> | null,
): Set<string> {
  const hints = new Set<string>();
  if (!seen) return hints;
  const shown = new Set<string>();
  for (const e of [...exercises].sort((a, b) => a.position - b.position)) {
    if (e.payload.type !== 'translation_choice' || !e.answer) continue;
    // Si la palabra ya tuvo su ayuda en un ejercicio anterior de la lección, ésta es una pregunta.
    const fresh = e.wordIds.filter((id) => !seen.has(id) && !shown.has(id));
    for (const id of e.wordIds) shown.add(id);
    if (fresh.length > 0) hints.add(e.id);
  }
  return hints;
}
