/**
 * Controles del banco de Ranked de un idioma, para correr mientras se escribe.
 * Uso: npx tsx scripts/ranked-bank-check.ts de
 */
import {
  RANKED_BANK_LANGUAGES,
  rankedBankSentences,
  rankedBankWords,
  type RankedBankLanguage,
} from '../content/ranked-bank';
import { rankedBankProblems } from '../content/ranked-bank/checks';

const language = process.argv[2] as RankedBankLanguage;
if (!RANKED_BANK_LANGUAGES.includes(language)) {
  console.error(`Uso: ranked-bank-check.ts <${RANKED_BANK_LANGUAGES.join('|')}>`);
  process.exit(1);
}
const byLevel = (items: readonly { level: string }[]) =>
  Object.entries(Object.groupBy(items, (i) => i.level))
    .map(([level, list]) => `${level} ${list!.length}`)
    .join(', ');
console.log(`Palabras: ${byLevel(rankedBankWords(language))}`);
console.log(`Frases: ${byLevel(rankedBankSentences(language)) || 'ninguna'}`);
const problems = rankedBankProblems(language);
console.log(problems.length ? problems.join('\n') : '0 problemas');
process.exitCode = problems.length ? 1 : 0;
