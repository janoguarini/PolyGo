import { writeFileSync } from 'node:fs';

import { jaExtraReadings } from '../content/ja-course';
import { jaRankedReadings } from '../content/ja-ranked-readings';

/**
 * Lecturas de nombres, lugares, apoyo con kanji y número + contador del curso de japonés (las `readings`
 * de cada unidad, que no están en el banco de palabras) para el romaji encima (jaReadings.ts) y el
 * teclado japonés (japaneseIme.ts) de la app.
 * Y, aparte, las del banco de Ranked (sólo para el romaji: no entran al teclado).
 * Correr con `npm run content:ja-ime` al cambiar las unidades o el banco: los tests japaneseIme.test.ts y
 * jaReadings.test.ts avisan.
 */
const OUT = 'src/features/learning/jaExtraReadings.generated.ts';
const RANKED_OUT = 'src/features/learning/jaRankedReadings.generated.ts';
const rows = (readings: Record<string, string>) =>
  Object.entries(readings)
    .map(([text, romaji]) => `  [${JSON.stringify(text)}, ${JSON.stringify(romaji)}],`)
    .join('\n');
writeFileSync(
  OUT,
  `// Generado por scripts/build-ja-ime-readings.ts (npm run content:ja-ime). No editar a mano.\n\n` +
    `/** Nombres, lugares, apoyo con kanji y número + contador del curso de japonés: texto → romaji. */\n` +
    `export const JA_EXTRA_READINGS: ReadonlyMap<string, string> = new Map([\n${rows(jaExtraReadings())}\n]);\n`,
);
writeFileSync(
  RANKED_OUT,
  `// Generado por scripts/build-ja-ime-readings.ts (npm run content:ja-ime). No editar a mano.\n\n` +
    `/** Palabras con kanji del banco de Ranked que el curso no enseña: texto → romaji. */\n` +
    `export const JA_RANKED_READINGS: ReadonlyMap<string, string> = new Map([\n${rows(jaRankedReadings())}\n]);\n`,
);
console.log(`${OUT}: ${Object.keys(jaExtraReadings()).length} lecturas`);
console.log(`${RANKED_OUT}: ${Object.keys(jaRankedReadings()).length} lecturas`);
