// Migraciones pendientes 20270221120000_ranked_pictures (columna emoji, niveles A1/A2) y
// 20270221120100_ranked_pictures_data (objetos con imagen, generados por
// scripts/build-ranked-bank-sql.ts --pictures), sobre el banco ya cargado como en producción. Ensayo
// local (PGlite): no toca Supabase.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb } from './harness.mjs';
import {
  RANKED_BANK_LANGUAGES,
  advancedWords,
  rankedBankWords,
} from '../../content/ranked-bank/index.ts';

const ROOT = new URL('..', import.meta.url);
const read = (path) => readFileSync(new URL(path, ROOT), 'utf8');
const BANK = read('pending/20270118120000_ranked_bank.sql');
const BANK_DATA = read('pending/20270118120100_ranked_bank_data.sql');
const DDL = read('pending/20270221120000_ranked_pictures.sql');
const DATA = read('pending/20270221120100_ranked_pictures_data.sql');
const DATA_DOWN = read('rollback/20270221120100_ranked_pictures_data.down.sql');
const DDL_DOWN = read('rollback/20270221120000_ranked_pictures.down.sql');

let db;
before(async () => {
  db = await createDb();
  // Como está hoy en producción: el banco avanzado cargado.
  await db.exec(BANK);
  await db.exec(BANK_DATA);
});

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
const count = async (where, params = []) =>
  Number((await one(`select count(*) n from public.ranked_bank_words where ${where}`, params)).n);

test('carga: cada idioma con su banco completo y sus objetos con emoji; recargar no duplica', async () => {
  await db.exec(DDL);
  await db.exec(DDL); // idempotente
  await db.exec(DATA); // trae su propio postcheck por idioma
  await db.exec(DATA);
  for (const language of RANKED_BANK_LANGUAGES) {
    const all = rankedBankWords(language);
    assert.equal(await count('language_code = $1 and is_published', [language]), all.length);
    assert.equal(
      await count('language_code = $1 and is_published and emoji is not null', [language]),
      all.filter((w) => w.emoji).length,
      language,
    );
  }
  const apple = await one(
    `select level, text, emoji, translations from public.ranked_bank_words where id = 'en.rb.pic.apple'`,
  );
  assert.deepEqual(apple, {
    level: 'A1',
    text: 'apple',
    emoji: '🍎',
    translations: { es: 'manzana', pt: 'maçã', it: 'mela', fr: 'pomme' },
  });
  // Una palabra que ya estaba (es «nube», B2) pasa a ser el objeto, con su mismo id.
  const nube = await one(
    `select level, emoji from public.ranked_bank_words where id = 'es.rb.b2.nube'`,
  );
  assert.deepEqual(nube, { level: 'A2', emoji: '☁️' });
  // El chino se guarda bien.
  const key = await one(
    `select text, emoji from public.ranked_bank_words where id = 'zh.rb.pic.apple'`,
  );
  assert.deepEqual(key, { text: '苹果', emoji: '🍎' });
});

test('las restricciones rechazan niveles y emojis inválidos', async () => {
  await assert.rejects(
    db.query(
      `insert into public.ranked_bank_words (id, language_code, level, text, translations, emoji)
       values ('en.rb.pic.x', 'en', 'Z9', 'x', '{"es":"x"}', '🍎')`,
    ),
  );
  await assert.rejects(
    db.query(
      `insert into public.ranked_bank_words (id, language_code, level, text, translations, emoji)
       values ('en.rb.pic.y', 'en', 'A1', 'y', '{"es":"y"}', '  ')`,
    ),
  );
});

test('reversión: datos y después estructura; el banco vuelve a como estaba', async () => {
  await db.exec(DATA_DOWN);
  for (const language of RANKED_BANK_LANGUAGES) {
    assert.equal(
      await count('language_code = $1 and is_published', [language]),
      advancedWords(language).length,
      language,
    );
  }
  assert.equal(await count(`level in ('A1', 'A2')`), 0);
  assert.equal(
    (await one(`select level from public.ranked_bank_words where id = 'es.rb.b2.nube'`)).level,
    'B2',
  );
  await db.exec(DDL_DOWN);
  const column = await one(
    `select count(*) n from information_schema.columns
     where table_schema = 'public' and table_name = 'ranked_bank_words' and column_name = 'emoji'`,
  );
  assert.equal(Number(column.n), 0);
});
