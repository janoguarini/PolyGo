import type { ReadingDictionary } from '@shared/readings';

import { ZH_FALLBACK_READINGS } from './zhFallbackReadings.generated';

/**
 * Pinyin de respaldo para el chino de Ranked que el curso no enseña (蛋糕): así el pinyin se ve
 * siempre. Sólo se usa donde el diccionario del curso no encuentra nada (shared/readings.ts).
 */
export const ZH_FALLBACK_DICTIONARY: ReadingDictionary = new Map(
  Object.entries(ZH_FALLBACK_READINGS),
);
