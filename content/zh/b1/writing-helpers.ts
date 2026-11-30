import type { WritingRequirement } from '../../../shared/writing';
import { zhPatterns } from '../writing';

/**
 * Atajos de las tareas de escritura del chino B1 (docs/ZH_B1.md), como los del A1/A2
 * (content/zh/writing.ts): cada requisito acepta caracteres y pinyin separado por palabras, con
 * marcas, con números o sin tonos. Cada modelo trae su pinyin (`modelReading`).
 */

export const pattern = (
  id: string,
  label: string,
  alternatives: [hanzi: string, pinyin: string][],
  optional = false,
): WritingRequirement => ({
  id,
  label,
  kind: 'pattern',
  patterns: alternatives.flatMap(([h, p]) => zhPatterns(h, p)),
  ...(optional ? { optional: true } : {}),
});

export const common = (minSentences: number, optional = false): WritingRequirement[] => [
  {
    id: 'sentences',
    label: `Escribes al menos ${minSentences} oraciones`,
    kind: 'min_sentences',
    min: minSentences,
    ...(optional ? { optional: true } : {}),
  },
  {
    id: 'punctuation',
    label: 'Terminas con 。, ！ o ？ (o con punto)',
    kind: 'end_punctuation',
    ...(optional ? { optional: true } : {}),
  },
];

/** Base de las tareas del B1: textos más largos que en el A2 (600). */
export const b1 = { language: 'zh', allowInvented: true as const, maxChars: 800 };

export const howTo =
  'Puedes escribir en caracteres o en pinyin separado por palabras (con marcas, con números o sin tonos).';
