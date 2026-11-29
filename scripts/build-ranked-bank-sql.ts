/**
 * Escribe el SQL de carga del banco de Ranked avanzado (content/ranked-bank/sql.ts).
 * Uso: node --import tsx scripts/build-ranked-bank-sql.ts [salida.sql]
 *   (por defecto supabase/pending/20270118120100_ranked_bank_data.sql)
 * Sólo escribe un archivo local: no se conecta a ninguna base. Si los controles encuentran problemas,
 * no escribe nada.
 */
import { writeFileSync } from 'node:fs';

import { RANKED_BANK_LANGUAGES } from '../content/ranked-bank';
import { rankedBankProblems } from '../content/ranked-bank/checks';
import { rankedBankSql } from '../content/ranked-bank/sql';

const out = process.argv[2] ?? 'supabase/pending/20270118120100_ranked_bank_data.sql';

const problems = RANKED_BANK_LANGUAGES.flatMap((l) => rankedBankProblems(l));
if (problems.length) {
  console.error(`El banco tiene ${problems.length} problemas:\n${problems.join('\n')}`);
  process.exit(1);
}

writeFileSync(out, rankedBankSql(), 'utf8');
console.log(`Escrito ${out}`);
