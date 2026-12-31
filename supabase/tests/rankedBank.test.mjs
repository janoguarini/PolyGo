// Migraciones pendientes 20270118120000_ranked_bank (tablas) y 20270118120100_ranked_bank_data (filas,
// generadas por scripts/build-ranked-bank-sql.ts). Ensayo local (PGlite): no toca Supabase. Ese archivo
// carga el vocabulario avanzado (advancedWords); los objetos con imagen van aparte (rankedPictures).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb, as } from './harness.mjs';
import {
  FIRST_BANK_LANGUAGES,
  rankedBankSentences,
  advancedWords as rankedBankWords,
} from '../../content/ranked-bank/index.ts';

const ROOT = new URL('..', import.meta.url);
const read = (path) => readFileSync(new URL(path, ROOT), 'utf8');
const TABLES = read('pending/20270118120000_ranked_bank.sql');
const DATA = read('pending/20270118120100_ranked_bank_data.sql');
const ROLLBACK = read('rollback/20270118120000_ranked_bank.down.sql');

let db;
before(async () => {
  db = await createDb();
});

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];

test('tablas: se crean, cargan todas las filas del contenido y recargar no duplica', async () => {
  await db.exec(TABLES);
  await db.exec(TABLES); // idempotente
  await db.exec(DATA);
  await db.exec(DATA); // recargar: mismas filas
  const words = rankedBankWords('en');
  const sentences = rankedBankSentences('en');
  assert.equal(
    Number(
      (
        await one(
          `select count(*) n from public.ranked_bank_words where is_published and language_code = 'en'`,
        )
      ).n,
    ),
    words.length,
  );
  assert.equal(
    Number(
      (
        await one(
          `select count(*) n from public.ranked_bank_sentences where is_published and language_code = 'en'`,
        )
      ).n,
    ),
    sentences.length,
  );
  const sample = words.find((w) => w.level === 'IDIOM');
  const row = await one(
    'select level, text, translations from public.ranked_bank_words where id = $1',
    [sample.id],
  );
  assert.deepEqual(row, { level: 'IDIOM', text: sample.text, translations: sample.translations });
  const s = sentences[0];
  const srow = await one('select tokens, answer from public.ranked_bank_sentences where id = $1', [
    s.id,
  ]);
  assert.deepEqual(srow, { tokens: s.tokens, answer: s.answer });
});

test('los seis idiomas: cada uno con todas sus filas; el chino se guarda bien', async () => {
  for (const language of FIRST_BANK_LANGUAGES) {
    const n = async (table) =>
      Number(
        (
          await one(
            `select count(*) n from public.${table} where is_published and language_code = $1`,
            [language],
          )
        ).n,
      );
    assert.equal(await n('ranked_bank_words'), rankedBankWords(language).length, language);
    assert.equal(await n('ranked_bank_sentences'), rankedBankSentences(language).length, language);
  }
  const zh = rankedBankSentences('zh')[0];
  const row = await one(
    'select tokens, answer, translations from public.ranked_bank_sentences where id = $1',
    [zh.id],
  );
  // La carga original sólo trae español; los otros idiomas llegaron con migraciones posteriores.
  assert.deepEqual(row, {
    tokens: zh.tokens,
    answer: zh.answer,
    translations: { es: zh.translations.es },
  });
  assert.doesNotMatch(row.answer, / /);
});

test('las restricciones rechazan filas rotas', async () => {
  await assert.rejects(
    db.query(`insert into public.ranked_bank_words (id, language_code, level, text, translations)
              values ('en.rb.c1.x', 'en', 'Z9', 'x', '{"es":"x"}')`),
  );
  await assert.rejects(
    db.query(`insert into public.ranked_bank_sentences (id, language_code, level, tokens, answer, translations)
              values ('en.rb.c1-s.x', 'en', 'C1', array['a','b'], 'a b', '{"es":"x"}')`),
  );
});

test('acceso: sólo el servidor lee; la app (anon / authenticated) no ve nada', async () => {
  for (const role of ['anon', 'authenticated']) {
    await assert.rejects(
      as(db, role, role === 'authenticated' ? '00000000-0000-0000-0000-000000000001' : null, () =>
        db.query('select count(*) from public.ranked_bank_words'),
      ),
      /permission denied/,
    );
  }
  const n = await as(db, 'service_role', null, async () =>
    Number((await db.query('select count(*) n from public.ranked_bank_words')).rows[0].n),
  );
  assert.ok(n > 0);
  await assert.rejects(
    as(db, 'service_role', null, () =>
      db.query(`delete from public.ranked_bank_words where id like 'en.rb.%'`),
    ),
    /permission denied/,
  );
});

test('reversión: borra las tablas', async () => {
  await db.exec(ROLLBACK);
  assert.equal((await one(`select to_regclass('public.ranked_bank_words') r`)).r, null);
  assert.equal((await one(`select to_regclass('public.ranked_bank_sentences') r`)).r, null);
});
