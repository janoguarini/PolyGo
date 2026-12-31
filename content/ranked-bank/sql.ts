/**
 * SQL de carga del banco de Ranked avanzado (tablas de supabase/pending/20270118120000_ranked_bank.sql).
 * Lo escribe scripts/build-ranked-bank-sql.ts; aplicarlo requiere autorización aparte. Sin begin/commit
 * propio: se aplica dentro del envoltorio estándar (begin + lock_timeout + archivo + historial + commit).
 * Idempotente: on conflict actualiza la fila; lo que ya no está en el contenido se despublica.
 */
import {
  FIRST_BANK_LANGUAGES,
  advancedWords,
  rankedBankSentences,
  rankedBankWords,
  type RankedBankLanguage,
  type RankedBankWord,
} from './index';

const lit = (s: string) => `'${s.replace(/'/g, "''")}'`;
const textArray = (items: readonly string[]) =>
  items.length === 0 ? `'{}'::text[]` : `array[${items.map(lit).join(', ')}]::text[]`;
const json = (value: unknown) => `${lit(JSON.stringify(value))}::jsonb`;

const emojiLit = (w: RankedBankWord) => (w.emoji ? lit(w.emoji) : 'null');

/** Upsert de palabras (con su emoji, si es un objeto con imagen). */
function upsertWordsSql(language: RankedBankLanguage, words: readonly RankedBankWord[]): string {
  const rows = words.map(
    (w) =>
      `  (${lit(w.id)}, ${lit(language)}, ${lit(w.level)}, ${lit(w.text)}, ${json(w.translations)}, ${emojiLit(w)}, true)`,
  );
  return `insert into public.ranked_bank_words (id, language_code, level, text, translations, emoji, is_published) values
${rows.join(',\n')}
on conflict (id) do update set level = excluded.level, text = excluded.text,
  translations = excluded.translations, emoji = excluded.emoji, is_published = true;
`;
}

function wordsSql(language: RankedBankLanguage): string {
  return `${upsertWordsSql(language, rankedBankWords(language))}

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
  languages: readonly RankedBankLanguage[] = FIRST_BANK_LANGUAGES,
): string {
  const header = `-- Generado por scripts/build-ranked-bank-sql.ts desde content/ranked-bank/ — no editar a mano.
-- Datos del banco de Ranked avanzado (tablas de 20270118120000_ranked_bank.sql). Idiomas: ${languages.join(', ')}.
`;
  return [
    header,
    ...languages.flatMap((l) => [wordsSql(l), sentencesSql(l), postcheckSql(l)]),
  ].join('\n');
}

/** Objetos con imagen de un idioma tal como quedan en el banco (con las filas fusionadas). */
const picturesOf = (language: RankedBankLanguage) =>
  rankedBankWords(language).filter((w) => w.emoji);

/** Filas del vocabulario avanzado que pasan a ser objetos con imagen (mismo id). */
const mergedOf = (language: RankedBankLanguage) => {
  const ids = new Set(picturesOf(language).map((w) => w.id));
  return advancedWords(language).filter((w) => ids.has(w.id));
};

/**
 * Carga de los objetos con imagen (pictures.ts) sobre el banco ya cargado: upsert de esas filas, sin
 * tocar el resto. Va después de 20270221120000_ranked_pictures.sql (columna emoji y niveles A1/A2).
 * Postcheck: cada idioma queda con todo su banco publicado y con sus objetos con emoji.
 */
export function rankedPicturesSql(
  languages: readonly RankedBankLanguage[] = FIRST_BANK_LANGUAGES,
): string {
  const header = `-- Generado por scripts/build-ranked-bank-sql.ts --pictures desde content/ranked-bank/ — no editar a mano.
-- Objetos con imagen de Ranked (microjuego «Imagen»). Idiomas: ${languages.join(', ')}.
-- Reversión: supabase/rollback/20270221120100_ranked_pictures_data.down.sql.
`;
  return [
    header,
    ...languages.flatMap((l) => [
      upsertWordsSql(l, picturesOf(l)),
      `do $$
begin
  if (select count(*) from public.ranked_bank_words where language_code = ${lit(l)} and is_published and emoji is not null) <> ${picturesOf(l).length}
     or (select count(*) from public.ranked_bank_words where language_code = ${lit(l)} and is_published) <> ${rankedBankWords(l).length} then
    raise exception 'ranked_pictures (${l}): cantidades inesperadas';
  end if;
end
$$;
`,
    ]),
  ].join('\n');
}

/**
 * Reversión de rankedPicturesSql: borra los objetos nuevos y devuelve las filas fusionadas a su versión
 * del vocabulario avanzado (sin emoji).
 */
export function rankedPicturesRollbackSql(
  languages: readonly RankedBankLanguage[] = FIRST_BANK_LANGUAGES,
): string {
  const header = `-- Generado por scripts/build-ranked-bank-sql.ts --pictures desde content/ranked-bank/ — no editar a mano.
-- Reversión de 20270221120100_ranked_pictures_data.sql: borra los objetos nuevos y devuelve las filas
-- fusionadas a su versión del vocabulario avanzado (sin emoji).
`;
  return [
    header,
    `delete from public.ranked_bank_words where id like '%.rb.pic.%';
`,
    ...languages.flatMap((l) => {
      const merged = mergedOf(l);
      return merged.length ? [upsertWordsSql(l, merged)] : [];
    }),
  ].join('\n');
}

/** Alemán y japonés: todo su banco (palabras avanzadas, objetos con imagen y frases) en una carga. */
export const deJaBankSql = (): string =>
  [
    `-- Generado por scripts/build-ranked-bank-sql.ts --de-ja desde content/ranked-bank/ — no editar a mano.
-- Banco de Ranked de alemán y japonés. Requiere 20270221120000_ranked_pictures.sql (columna emoji). Sin
-- efecto hasta 20270503120100_ranked_de_ja.sql, que les abre Ranked. Idempotente.
-- Reversión: supabase/rollback/20270503120000_ranked_bank_de_ja.down.sql.
`,
    ...(['de', 'ja'] as const).flatMap((l) => [wordsSql(l), sentencesSql(l), postcheckSql(l)]),
  ].join('\n');

export const deJaBankRollbackSql =
  (): string => `-- Reversión de 20270503120000_ranked_bank_de_ja.sql: borra el banco de alemán y japonés. Antes, la de
-- 20270503120100_ranked_de_ja.sql (cierra Ranked en esos idiomas).
delete from public.ranked_bank_words where language_code in ('de', 'ja');
delete from public.ranked_bank_sentences where language_code in ('de', 'ja');
`;
