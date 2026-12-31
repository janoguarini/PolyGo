// Ranked en alemán y japonés (supabase/pending/20270503120000_ranked_bank_de_ja.sql y
// 20270503120100_ranked_de_ja.sql), probado en PGlite sobre todas las migraciones + las publicaciones de
// los dos cursos. Cubre: guardas (sin banco o sin cursos abiertos no se aplica), carga del banco, rating
// inicial de quien ya estudia, idempotencia, nada existente cambia, una partida con ELO, y la reversión.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';

import { createDb, createUser, as } from './harness.mjs';
import { LANGUAGES } from '../../shared/languages.ts';
import { computeRatingChange, isPlaced } from '../../shared/ranking.ts';
import { rankedBankSentences, rankedBankWords } from '../../content/ranked-bank/index.ts';
import { deJaBankSql } from '../../content/ranked-bank/sql.ts';

const read = (path) =>
  readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const BANK = read('pending/20270503120000_ranked_bank_de_ja.sql');
const BANK_DOWN = read('rollback/20270503120000_ranked_bank_de_ja.down.sql');
const ENABLE = read('pending/20270503120100_ranked_de_ja.sql');
const ENABLE_DOWN = read('rollback/20270503120100_ranked_de_ja.down.sql');

let db;
const users = {};
const rows = async (sql, params = []) => (await db.query(sql, params)).rows;
const one = async (sql, params = []) => (await rows(sql, params))[0];
const server = (sql, params = []) =>
  as(db, 'service_role', null, async () => (await db.query(sql, params)).rows);
const ratingOf = (user, language) =>
  one('select * from public.player_ratings where user_id = $1 and language_code = $2', [
    user,
    language,
  ]);
const snapshot = async () => ({
  languages: await rows('select * from public.languages order by code'),
  ratings: await rows('select * from public.player_ratings order by user_id, language_code'),
  history: await rows('select * from public.rating_history order by id'),
  bank: await rows(
    `select language_code, count(*)::int n from public.ranked_bank_words group by 1 order by 1`,
  ),
});

let n = 0;
async function onboard(language) {
  n += 1;
  const u = await createUser(db, `rdj${n}@test.dev`);
  await as(db, 'authenticated', u, () =>
    db.query(`select public.complete_onboarding($1, 'bolt', $2, 'A1', 10::smallint)`, [
      `rdj_user_${n}`,
      language,
    ]),
  );
  return u;
}

before(async () => {
  db = await createDb();
  for (const file of [
    '20270116120000_ranked_ladder_v2.sql',
    '20270118120000_ranked_bank.sql',
    '20270221120000_ranked_pictures.sql',
    '20270307120000_publish_de_a1_a2.sql',
    '20270309120100_publish_de_b1.sql',
    '20270310120100_publish_ja_a1_a2.sql',
    '20270312120100_publish_ja_b1.sql',
  ])
    await db.exec(read(`pending/${file}`));
});

test('sin el banco cargado no se aplica', async () => {
  await assert.rejects(db.exec(ENABLE), /falta el banco/);
});

test('el archivo del banco está al día y carga todo, también dos veces', async () => {
  assert.equal(BANK, deJaBankSql(), 'correr build-ranked-bank-sql.ts --de-ja');
  await db.exec(BANK);
  await db.exec(BANK);
  for (const language of ['de', 'ja']) {
    for (const [table, items] of [
      ['ranked_bank_words', rankedBankWords(language)],
      ['ranked_bank_sentences', rankedBankSentences(language)],
    ]) {
      const { c } = await one(
        `select count(*)::int c from public.${table} where language_code = $1 and is_published`,
        [language],
      );
      assert.equal(c, items.length, `${language} ${table}`);
    }
  }
  const apple = await one(`select * from public.ranked_bank_words where id = 'ja.rb.pic.apple'`);
  assert.equal(apple.text, 'りんご');
  assert.equal(apple.translations.pt, 'maçã');
});

test('con los cursos cerrados no se aplica; el banco solo no abre nada', async () => {
  await assert.rejects(db.exec(ENABLE), /no están disponibles/);
  await db.exec(read('pending/20270321120000_enable_de_ja.sql'));
  const open = await rows(
    `select code from public.languages where code in ('de', 'ja') and ranked_available`,
  );
  assert.deepEqual(open, []);
});

test('abre los dos idiomas y da el rating inicial a quien ya estudiaba; lo demás no cambia', async () => {
  users.de = await onboard('de');
  users.ja = await onboard('ja');
  users.en = await onboard('en');
  await db.query(
    `insert into public.user_courses (user_id, course_code) values ($1, 'ja-from-es')`,
    [users.en],
  );
  assert.equal(await ratingOf(users.de, 'de'), undefined);
  const prev = await snapshot();
  await db.exec(ENABLE);
  const after = await snapshot();
  assert.deepEqual(
    after.languages,
    prev.languages.map((l) =>
      ['de', 'ja'].includes(l.code) ? { ...l, ranked_available: true } : l,
    ),
  );
  for (const l of LANGUAGES.filter((x) => ['de', 'ja'].includes(x.code))) {
    const row = after.languages.find((x) => x.code === l.code);
    assert.deepEqual([row.content_status, row.ranked_available], [l.status, l.ranked]);
  }
  for (const [user, language] of [
    [users.de, 'de'],
    [users.ja, 'ja'],
    [users.en, 'ja'],
  ])
    assert.equal((await ratingOf(user, language)).rating, 100);
  assert.equal(after.ratings.length, prev.ratings.length + 3);
  assert.deepEqual(after.history.slice(0, prev.history.length), prev.history);
  assert.equal(after.history.length, prev.history.length + 3);
  assert.ok(after.history.slice(-3).every((h) => h.reason === 'initial'));
  await db.exec(ENABLE);
  assert.deepEqual(await snapshot(), after, 'idempotente');
});

test('quien llega después recibe su rating solo; en japonés no se pide escribir', async () => {
  users.de2 = await onboard('de');
  users.ja2 = await onboard('ja');
  assert.equal((await ratingOf(users.de2, 'de')).rating, 100);
  assert.equal((await ratingOf(users.ja2, 'ja')).rating, 100);
  assert.deepEqual(
    await one(
      `select public.rush_writing_for(900, 'ja') ja, public.rush_writing_for(900, 'zh') zh, public.rush_writing_for(900, 'de') de`,
    ),
    { ja: false, zh: false, de: true },
  );
});

for (const language of ['de', 'ja'])
  test(`una partida en ${language}: el ELO se mueve sólo ahí`, async () => {
    const [winner, loser] = [users[language], users[`${language}2`]];
    const other = await rows(
      'select * from public.player_ratings where language_code <> $1 order by user_id, language_code',
      [language],
    );
    const id = randomUUID();
    await server('select public.start_battle($1, $2, $3, $4, 3::smallint)', [
      id,
      language,
      winner,
      loser,
    ]);
    const ctx = await server(
      'select * from public.battle_settlement_context_v2($1, 24) order by slot',
      [id],
    );
    const players = ctx.map((p, i) => ({
      slot: i + 1,
      score: i ? 200 : 900,
      correct: i ? 2 : 9,
      answered: 10,
      result: i ? 'loss' : 'win',
      forfeited: false,
      rating_before: p.rating,
      games_played_before: p.games_played,
      rating_after: computeRatingChange({
        rating: p.rating,
        opponentRating: ctx[1 - i].rating,
        outcome: i ? 'loss' : 'win',
        placed: isPlaced({ wins: p.wins }),
      }).after,
    }));
    await server(`select public.settle_battle($1, 'completed', $2::jsonb)`, [
      id,
      JSON.stringify(players),
    ]);
    assert.equal((await ratingOf(winner, language)).rating, players[0].rating_after);
    assert.ok((await ratingOf(winner, language)).rating > 100);
    assert.equal((await ratingOf(loser, language)).games_played, 1);
    assert.deepEqual(
      await rows(
        'select * from public.player_ratings where language_code <> $1 order by user_id, language_code',
        [language],
      ),
      other,
    );
  });

test('reversión: cierra Ranked, conserva los ratings y borra el banco', async () => {
  const { ratings } = await snapshot();
  await db.exec(ENABLE_DOWN);
  await db.exec(BANK_DOWN);
  const after = await snapshot();
  assert.deepEqual(after.ratings, ratings);
  assert.ok(
    after.languages
      .filter((l) => ['de', 'ja'].includes(l.code))
      .every((l) => !l.ranked_available && l.content_status === 'available'),
  );
  assert.deepEqual(after.bank, []);
  assert.equal((await one(`select public.rush_writing_for(900, 'ja') v`)).v, true);
});
