/**
 * Todas las palabras inglesas del curso de inglés (A1–B2, content/en-src): lo que se enseña, sin la
 * capa de apoyo en el idioma de la persona (mapSupport la vacía), sin ids, notas internas ni IPA.
 * Sirve para comprobar que ninguna palabra «colada» de otro idioma (en.l1_leak) es también inglesa.
 *
 * Sólo para tests: shared/ (lo que va a la Edge Function) nunca importa content/.
 */
import { flatEnglish } from '../../../content/en-src/flat';
import { mapSupport } from '../../../content/en-src/support';
import { words } from '../../errorPatterns';

const SKIP_KEYS = new Set(['type', 'kind', 'notes', 'ipa']);

let cache: Map<string, string> | null = null;

/** Palabra → un texto del curso donde aparece (para el mensaje del test). */
export function englishCourseWords(): ReadonlyMap<string, string> {
  if (cache) return cache;
  const found = new Map<string, string>();
  const walk = (v: unknown, key = ''): void => {
    if (typeof v === 'string') {
      if (/id$/i.test(key) || SKIP_KEYS.has(key)) return;
      for (const w of words(v, 'en')) if (!found.has(w)) found.set(w, v);
    } else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k);
  };
  for (const u of flatEnglish()) walk(mapSupport(u.unit, () => ''));
  cache = found;
  return found;
}

/** Las palabras de `leak` que también aparecen en el inglés del curso (debería ser []). */
export const englishCollisions = (leak: ReadonlySet<string>): string[] => {
  const english = englishCourseWords();
  return [...leak].filter((w) => english.has(w)).map((w) => `${w} ← ${english.get(w)}`);
};
