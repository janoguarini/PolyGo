import { HAN } from '@shared/languages';
import {
  joinSyllables,
  segmentReadings,
  type ReadingDictionary,
  type ReadingSegment,
} from '@shared/readings';

import { ZH_FALLBACK_READINGS, ZH_TEXT_READINGS } from './zhFallbackReadings.generated';

/**
 * Pinyin del chino de Ranked que el curso no enseña (蛋糕), para que el pinyin se vea siempre. Sólo
 * se usa donde el diccionario del curso no encuentra nada (shared/readings.ts). Lo genera
 * scripts/build-zh-fallback-readings.ts.
 */
export const ZH_FALLBACK_DICTIONARY: ReadingDictionary = new Map(
  Object.entries(ZH_FALLBACK_READINGS),
);

/**
 * Segmentos con pinyin de un texto en chino: el diccionario del curso y el de respaldo, y si es un
 * texto de Ranked que así se leería mal (教育 con 教 jiāo del curso), su lectura en contexto.
 */
export function zhDisplaySegments(text: string, dict: ReadingDictionary): ReadingSegment[] {
  const segments = segmentReadings(text, dict, ZH_FALLBACK_DICTIONARY);
  const table = ZH_TEXT_READINGS[text];
  if (!table) return segments;
  const syllables = table.split(' ');
  let next = 0;
  return segments.map((s) => {
    const han = [...s.text].filter((ch) => HAN.test(ch)).length;
    if (han === 0) return s;
    const reading = joinSyllables(syllables.slice(next, next + han));
    next += han;
    return { ...s, reading };
  });
}
