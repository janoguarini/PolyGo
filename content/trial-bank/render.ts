import { buildTrialBanks } from './select';

/** Texto de content/trial-bank/banks.generated.ts (lo escribe el script y lo compara la prueba). */
export function renderTrialBanks(): string {
  const banks = buildTrialBanks();
  // Una línea por palabra o frase: se puede revisar en un diff sin que el archivo pese de más.
  const rows = (list: readonly unknown[]) => list.map((r) => `${JSON.stringify(r)},`);
  return [
    '// GENERADO por scripts/build-trial-bank.ts (npm run content:trial). No editar a mano.',
    '// Muestra de lo que sale en una Ranked con el rating inicial (content/trial-bank/select.ts).',
    "import type { TrialBank } from './types';",
    '',
    'export const TRIAL_BANKS: Readonly<Record<string, TrialBank>> = {',
    ...Object.entries(banks).flatMap(([target, b]) => [
      `${target}: {`,
      `sources: ${JSON.stringify(b.sources)},`,
      'words: [',
      ...rows(b.words),
      '],',
      'sentences: [',
      ...rows(b.sentences),
      '],',
      ...(b.readings ? [`readings: ${JSON.stringify(b.readings)},`] : []),
      '},',
    ]),
    '};',
    '',
  ].join('\n');
}
