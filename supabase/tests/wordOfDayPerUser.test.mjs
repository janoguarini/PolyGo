// Palabra del día por usuario (20270131120000_word_of_day_per_user.sql): cada usuario tiene la suya,
// fija durante el día; sin sesión el orden es el de antes; el rollback vuelve a la palabra común.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb, createUser, as } from './harness.mjs';

const rollbackSql = readFileSync(
  new URL('../rollback/20270131120000_word_of_day_per_user.down.sql', import.meta.url),
  'utf8',
);

let db;
const users = [];

before(async () => {
  db = await createDb();
  for (let i = 0; i < 8; i++) users.push(await createUser(db, `wod${i}@test.dev`));
});

const wordAs = async (u, date) =>
  as(db, 'authenticated', u, async () => {
    const { rows } = await db.query(`select id from public.word_of_the_day($1::date, 'en')`, [
      date,
    ]);
    return rows[0]?.id ?? null;
  });

const anonymousWord = async (date) =>
  (await db.query(`select id from public.word_of_the_day($1::date, 'en')`, [date])).rows[0]?.id;

const legacyWord = async (date) =>
  (
    await db.query(
      `select w.id from public.words w join public.curriculum_units u on u.id = w.unit_id
        where w.is_published and u.is_published and w.language_code = 'en'
        order by md5($1::date::text || w.id) limit 1`,
      [date],
    )
  ).rows[0]?.id;

test('usuarios distintos reciben palabras distintas el mismo día', async () => {
  const words = [];
  for (const u of users) words.push(await wordAs(u, '2026-12-01'));
  assert.ok(words.every(Boolean), 'todos tienen palabra');
  assert.ok(new Set(words).size >= 4, `muy pocas palabras distintas: ${words.join(', ')}`);
});

test('la palabra de un usuario es fija durante el día y cambia con la fecha', async () => {
  const u = users[0];
  assert.equal(await wordAs(u, '2026-12-01'), await wordAs(u, '2026-12-01'));
  const week = [];
  for (let d = 1; d <= 7; d++) week.push(await wordAs(u, `2026-12-0${d}`));
  assert.ok(new Set(week).size >= 5, `casi no cambia en la semana: ${week.join(', ')}`);
});

test('sin sesión el orden es el de antes', async () => {
  for (const date of ['2026-12-01', '2026-12-02', '2026-12-03']) {
    assert.equal(await anonymousWord(date), await legacyWord(date));
  }
});

test('el rollback vuelve a la palabra común para todos', async () => {
  await db.exec(rollbackSql);
  const words = [];
  for (const u of users) words.push(await wordAs(u, '2026-12-01'));
  assert.equal(new Set(words).size, 1);
  assert.equal(words[0], await legacyWord('2026-12-01'));
});
