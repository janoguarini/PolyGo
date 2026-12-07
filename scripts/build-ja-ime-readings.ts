import { writeFileSync } from 'node:fs';

import { jaExtraReadings } from '../content/ja-course';

/**
 * Lecturas de nombres, lugares y apoyo con kanji del curso de japonés (las `readings` de cada unidad,
 * que no están en el banco de palabras) para el teclado japonés de la app (japaneseIme.ts).
 * Correr con `npm run content:ja-ime` al cambiar las unidades: el test japaneseIme.test.ts avisa.
 */
const OUT = 'src/features/learning/jaExtraReadings.generated.ts';
const body = Object.entries(jaExtraReadings())
  .map(([text, romaji]) => `  [${JSON.stringify(text)}, ${JSON.stringify(romaji)}],`)
  .join('\n');
writeFileSync(
  OUT,
  `// Generado por scripts/build-ja-ime-readings.ts (npm run content:ja-ime). No editar a mano.\n\n` +
    `/** Nombres, lugares y apoyo con kanji del curso de japonés: texto → romaji. */\n` +
    `export const JA_EXTRA_READINGS: ReadonlyMap<string, string> = new Map([\n${body}\n]);\n`,
);
console.log(`${OUT}: ${Object.keys(jaExtraReadings()).length} lecturas`);
