/**
 * SQL de carga del banco de Ranked avanzado (tablas de supabase/pending/20270118120000_ranked_bank.sql).
 * Lo escribe scripts/build-ranked-bank-sql.ts; aplicarlo requiere autorización aparte. Sin begin/commit
 * propio: se aplica dentro del envoltorio estándar (begin + lock_timeout + archivo + historial + commit).
 * Idempotente: on conflict actualiza la fila; lo que ya no está en el contenido se despublica.
 */
import {
  RANKED_BANK_LANGUAGES,
  rankedBankSentences,
  rankedBankWords,
  type RankedBankLanguage,
} from './index';

const lit = (s: string) => `'${s.replace(/'/g, "''")}'`;
const textArray = (items: readonly string[]) =>
  items.length === 0 ? `'{}'::text[]` : `array[${items.map(lit).join(', ')}]::text[]`;
const json = (value: unknown) => `${lit(JSON.stringify(value))}::jsonb`;

function wordsSql(language: RankedBankLanguage): string {
  const rows = rankedBankWords(language).map(
    (w) =>
      `  (${lit(w.id)}, ${lit(language)}, ${lit(w.level)}, ${lit(w.text)}, ${json(w.translations)}, true)`,
  );
  return `insert into public.ranked_bank_words (id, language_code, level, text, translations, is_published) values
${rows.join(',\n')}
on conflict (id) do update set level = excluded.level, text = excluded.text,
  translations = excluded.translations, is_published = true;

update public.ranked_bank_words set is_published = false
where language_code = ${lit(language)} and id <> all (${textArray(rankedBankWords(language).map((w) => w.id))});
`;
}

function sentencesSql(language: RankedBankLanguage): string {
  const all = rankedBankSentences(language);
  const rows = all.map(
    (s) =>
      `  (${lit(s.id)}, ${lit(language)}, ${lit(s.level)}, ${textArray(s.tokens)}, ${lit(s.answer)}, ${textArray(s.acceptedAnswers)}, ${json(s.translations)}, true)`,
  );
  return `insert into public.ranked_bank_sentences (id, language_code, level, tokens, answer, accepted_answers, translations, is_published) values
${rows.join(',\n')}
on conflict (id) do update set level = excluded.level, tokens = excluded.tokens, answer = excluded.answer,
  accepted_answers = excluded.accepted_answers, translations = excluded.translations, is_published = true;

update public.ranked_bank_sentences set is_published = false
where language_code = ${lit(language)} and id <> all (${textArray(all.map((s) => s.id))});
`;
}

function postcheckSql(language: RankedBankLanguage): string {
  const words = rankedBankWords(language).length;
  const sentences = rankedBankSentences(language).length;
  return `do $$
begin
  if (select count(*) from public.ranked_bank_words where language_code = ${lit(language)} and is_published) <> ${words}
     or (select count(*) from public.ranked_bank_sentences where language_code = ${lit(language)} and is_published) <> ${sentences} then
    raise exception 'ranked_bank_data (${language}): cantidades inesperadas';
  end if;
end
$$;
`;
}

export function rankedBankSql(
  languages: readonly RankedBankLanguage[] = RANKED_BANK_LANGUAGES,
): string {
  const header = `-- Generado por scripts/build-ranked-bank-sql.ts desde content/ranked-bank/ — no editar a mano.
-- Datos del banco de Ranked avanzado (tablas de 20270118120000_ranked_bank.sql). Idiomas: ${languages.join(', ')}.
`;
  return [
    header,
    ...languages.flatMap((l) => [wordsSql(l), sentencesSql(l), postcheckSql(l)]),
  ].join('\n');
}
