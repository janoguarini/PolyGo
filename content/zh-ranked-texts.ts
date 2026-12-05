import { HAN } from '../shared/languages';
import { CURRICULUM_PATH } from './index';
import { advancedWords, pictureWords, rankedBankSentences, rankedBankWords } from './ranked-bank';
import { wordRushSentences } from './word-rush';
import { ZH_B1_PATH, ZH_PATH } from './zh-course';

/** Palabras del curso de chino (A1–B1): de acá sale el diccionario de lecturas de la app. */
export function zhCourseDictionary() {
  return [...CURRICULUM_PATH.filter((p) => p.language === 'zh'), ...ZH_PATH, ...ZH_B1_PATH].flatMap(
    (p) => p.unit.words,
  );
}

/**
 * Todo el texto en chino que Ranked puede mostrar: banco de palabras y frases, imágenes, palabras
 * avanzadas y Word Rush (scripts/build-zh-fallback-readings.ts le pone pinyin de respaldo).
 */
export function zhRankedTexts(): string[] {
  const texts = new Set<string>();
  const walk = (v: unknown) => {
    if (typeof v === 'string') {
      if (HAN.test(v)) texts.add(v);
    } else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(rankedBankWords('zh'));
  walk(rankedBankSentences('zh'));
  walk(pictureWords('zh'));
  walk(advancedWords('zh'));
  walk(wordRushSentences('zh'));
  return [...texts].sort();
}
