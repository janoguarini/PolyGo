/**
 * Escribe el SQL de carga del banco de Ranked avanzado (content/ranked-bank/sql.ts).
 * Uso: node --import tsx scripts/build-ranked-bank-sql.ts [salida.sql]
 *   (por defecto supabase/pending/20270118120100_ranked_bank_data.sql; con la columna emoji, así que
 *   requiere 20270221120000_ranked_pictures.sql aplicada)
 * Objetos con imagen: node --import tsx scripts/build-ranked-bank-sql.ts --pictures
 *   escribe supabase/pending/20270221120100_ranked_pictures_data.sql y su reversión en
 *   supabase/rollback/20270221120100_ranked_pictures_data.down.sql.
 * Alemán y japonés: node --import tsx scripts/build-ranked-bank-sql.ts --de-ja
 *   escribe supabase/pending/20270503120000_ranked_bank_de_ja.sql y su reversión.
 * Sólo escribe archivos locales: no se conecta a ninguna base. Si los controles encuentran problemas,
 * no escribe nada.
 */
import { writeFileSync } from 'node:fs';

import { RANKED_BANK_LANGUAGES } from '../content/ranked-bank';
import { rankedBankProblems } from '../content/ranked-bank/checks';
import {
  deJaBankRollbackSql,
  deJaBankSql,
  rankedBankSql,
  rankedPicturesRollbackSql,
  rankedPicturesSql,
} from '../content/ranked-bank/sql';

const problems = RANKED_BANK_LANGUAGES.flatMap((l) => rankedBankProblems(l));
if (problems.length) {
  console.error(`El banco tiene ${problems.length} problemas:\n${problems.join('\n')}`);
  process.exit(1);
}

if (process.argv.includes('--pictures')) {
  const data = 'supabase/pending/20270221120100_ranked_pictures_data.sql';
  const down = 'supabase/rollback/20270221120100_ranked_pictures_data.down.sql';
  writeFileSync(data, rankedPicturesSql(), 'utf8');
  writeFileSync(down, rankedPicturesRollbackSql(), 'utf8');
  console.log(`Escritos ${data} y ${down}`);
} else if (process.argv.includes('--de-ja')) {
  const file = '20270503120000_ranked_bank_de_ja';
  writeFileSync(`supabase/pending/${file}.sql`, deJaBankSql(), 'utf8');
  writeFileSync(`supabase/rollback/${file}.down.sql`, deJaBankRollbackSql(), 'utf8');
  console.log(`Escrito supabase/pending/${file}.sql y su reversión`);
} else {
  const out = process.argv[2] ?? 'supabase/pending/20270118120100_ranked_bank_data.sql';
  writeFileSync(out, rankedBankSql(), 'utf8');
  console.log(`Escrito ${out}`);
}
