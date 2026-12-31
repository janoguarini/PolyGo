import { jaTokenReading, jaTokens } from '../shared/japanese';
import { jaReadings } from './ja-course';
import { jaBankReadings } from './ranked-bank';

/**
 * Romaji de lo que el banco de Ranked muestra y la app no sabe leer sola: palabras con kanji que el curso
 * no enseña y kana que suena distinto de como se escribe (わけではない, wakedewanai). Para verlo encima
 * (src/features/learning/jaRankedReadings.generated.ts). Que cada palabra se lea siempre igual lo controla
 * content/ranked-bank/checks.ts.
 */
export function jaRankedReadings(): Record<string, string> {
  const course = jaReadings();
  const out = new Map<string, string>();
  for (const [text, romaji] of jaBankReadings()) {
    const parts = romaji.trim().split(/\s+/);
    jaTokens(text).forEach((token, i) => {
      if (!course.has(token) && jaTokenReading(token, () => null) !== parts[i])
        out.set(token, parts[i]!);
    });
  }
  return Object.fromEntries([...out].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
}
