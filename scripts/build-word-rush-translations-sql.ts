/**
 * Ranked compartido (docs/RANKED_SHARED_POOL.md): escribe el SQL de las consignas del banco de Word Rush
 * por idioma de apoyo (content/word-rush/sql.ts → wordRushSentenceTranslationsSql).
 * Uso: node --import tsx scripts/build-word-rush-translations-sql.ts [salida.sql]
 *   (por defecto supabase/pending/20270110120100_word_rush_sentence_translations.sql)
 * Sólo escribe un archivo local: no se conecta a ninguna base.
 */
import { writeFileSync } from 'node:fs';

import {
  esWordRushFrenchSql,
  esWordRushSupportSql,
  wordRushSentenceTranslationsSql,
} from '../content/word-rush/sql';

if (process.argv.includes('--es-pt')) {
  // Lusófonos (es-from-pt): sólo las consignas en portugués del banco de español.
  const out = 'supabase/pending/20270322120300_word_rush_es_pt.sql';
  writeFileSync(out, esWordRushSupportSql('pt'), 'utf8');
  console.log(`Escrito ${out}`);
} else if (process.argv.includes('--es-it')) {
  // Italohablantes (es-from-it): sólo las consignas en italiano del banco de español.
  const out = 'supabase/pending/20270328120300_word_rush_es_it.sql';
  writeFileSync(out, esWordRushSupportSql('it'), 'utf8');
  console.log(`Escrito ${out}`);
} else if (process.argv.includes('--es-fr')) {
  // Francófonos (es-from-fr): sólo las consignas en francés del banco de español.
  const out = 'supabase/pending/20270321120100_word_rush_es_fr.sql';
  writeFileSync(out, esWordRushFrenchSql(), 'utf8');
  console.log(`Escrito ${out}`);
} else {
  const out =
    process.argv[2] ?? 'supabase/pending/20270110120100_word_rush_sentence_translations.sql';
  writeFileSync(out, wordRushSentenceTranslationsSql(), 'utf8');
  console.log(`Escrito ${out}`);
}
