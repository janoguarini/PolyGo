/**
 * Pinyin de respaldo para el chino que la app muestra fuera del curso (Ranked: banco de palabras,
 * frases, imágenes y Word Rush). El diccionario de la app sólo conoce el vocabulario del curso y a
 * Ranked le faltaba pinyin («蛋糕» sin nada encima). Se genera una vez con pinyin-pro (sólo para este
 * script, no entra a la app) y se guarda en src/features/learning/zhFallbackReadings.generated.ts.
 *
 * - Sólo entra lo que el diccionario del curso no sabe leer: lo del curso no cambia.
 * - Cada texto se separa en palabras con su contexto (银行 yínháng, 不行 bùxíng).
 * - Las palabras sueltas del banco (蛋糕) entran enteras.
 *
 * Uso: npm run content:zh-readings (después de cambiar el banco de Ranked). El test
 * src/features/learning/__tests__/zhFallbackReadings.test.ts avisa si algo quedó sin pinyin.
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { OutputFormat, pinyin, segment } from 'pinyin-pro';

import { HAN } from '../shared/languages';
import { readingDictionary, segmentReadings } from '../shared/readings';
import { zhCourseDictionary, zhRankedTexts } from '../content/zh-ranked-texts';

const OUT = join(__dirname, '../src/features/learning/zhFallbackReadings.generated.ts');

const isAllHan = (s: string) => s.length > 0 && [...s].every((ch) => HAN.test(ch));
const syllablesOf = (text: string) => pinyin(text, { type: 'array', toneType: 'symbol' });

export function buildFallbackReadings(): Record<string, string> {
  const dict = readingDictionary(zhCourseDictionary());
  const out = new Map<string, string>();
  const add = (hanzi: string, reading: string) => {
    if (!isAllHan(hanzi) || dict.has(hanzi) || out.has(hanzi)) return;
    out.set(hanzi, reading.replace(/\s+/g, ''));
  };

  for (const text of zhRankedTexts()) {
    // Posiciones que el curso no sabe leer.
    const unread = new Set<number>();
    let at = 0;
    for (const s of segmentReadings(text, dict)) {
      if (s.reading === null) for (let k = 0; k < s.text.length; k++) unread.add(at + k);
      at += s.text.length;
    }
    if (![...unread].some((k) => HAN.test(text[k]!))) continue;

    // Palabra suelta del banco: entera.
    if (isAllHan(text) && text.length <= 4) add(text, syllablesOf(text).join(''));

    // Frase: palabras separadas con su contexto; si una cruza algo que el curso ya lee, por carácter.
    const perChar = syllablesOf(text);
    const charLevel = perChar.length === text.length;
    let pos = 0;
    for (const token of segment(text, { format: OutputFormat.AllSegment, segmentit: 2 })) {
      const from = pos;
      pos += token.origin.length;
      if (!isAllHan(token.origin)) continue;
      const indexes = Array.from({ length: token.origin.length }, (_, k) => from + k);
      if (indexes.every((k) => unread.has(k))) add(token.origin, token.result);
      else if (charLevel) for (const k of indexes) if (unread.has(k)) add(text[k]!, perChar[k]!);
    }
  }
  return Object.fromEntries([...out].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
}

if (require.main === module) {
  const readings = buildFallbackReadings();
  const body = Object.entries(readings)
    .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
    .join('\n');
  writeFileSync(
    OUT,
    `// Generado por scripts/build-zh-fallback-readings.ts (npm run content:zh-readings). No editar a mano.\n` +
      `/** Pinyin de respaldo del chino de Ranked que el curso no enseña (ver el script). */\n` +
      `export const ZH_FALLBACK_READINGS: Readonly<Record<string, string>> = {\n${body}\n};\n`,
  );
  console.log(`${Object.keys(readings).length} lecturas → ${OUT}`);
}
