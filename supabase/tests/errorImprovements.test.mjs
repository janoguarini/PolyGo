// Historial de errores mejorados (migración 20270125120000_error_improvements.sql) en PGlite, con la
// función real del repaso espaciado (apply_word_result): fallar, pasar los controles a sus tiempos y
// llegar al dominio anota una mejora; volver a fallar no borra nada y volver a mejorar suma otra.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

import { createDb, createUser, as } from './harness.mjs';

let db;
let word;
const DAY = 86_400_000;

before(async () => {
  db = await createDb();
  word = (await db.query('select id, language_code from public.words order by id limit 1')).rows[0];
  assert.ok(word, 'hace falta al menos una palabra cargada');
});

const apply = (user, correct, at) =>
  db.query('select public.apply_word_result($1, $2, $3, $4)', [user, word.id, correct, at]);
const progress = async (user) =>
  (
    await db.query(
      'select stage, incorrect_count, mastered_at from public.user_word_progress where user_id = $1 and word_id = $2',
      [user, word.id],
    )
  ).rows[0];
const improvements = async (user) =>
  (
    await db.query(
      'select word_id, language_code, mistakes, improved_at from public.error_improvements where user_id = $1 order by improved_at',
      [user],
    )
  ).rows;

/** Acierta cada control cuando vence (next_review_at) hasta llegar al dominio. */
async function passChecks(user) {
  for (let i = 0; i < 6; i++) {
    const p = await progress(user);
    if (p.mastered_at) return;
    const next = (
      await db.query(
        'select next_review_at from public.user_word_progress where user_id = $1 and word_id = $2',
        [user, word.id],
      )
    ).rows[0].next_review_at;
    await apply(user, true, new Date(new Date(next).getTime() + 60_000).toISOString());
  }
}

test('al mejorar un error se anota una vez, con su fecha, idioma y errores', async () => {
  const user = await createUser(db, `ei-${Date.now()}@test.dev`);
  const t0 = new Date(Date.now() - 30 * DAY);
  await apply(user, false, t0.toISOString());
  assert.equal((await progress(user)).stage, 0);
  assert.deepEqual(await improvements(user), []);

  await passChecks(user);
  const p = await progress(user);
  assert.ok(p.mastered_at, 'llegó al dominio');
  const rows = await improvements(user);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].word_id, word.id);
  assert.equal(rows[0].language_code, word.language_code);
  assert.equal(rows[0].mistakes, 1);
  assert.equal(new Date(rows[0].improved_at).getTime(), new Date(p.mastered_at).getTime());

  // Un acierto más (mantenimiento) no vuelve a anotar.
  await passChecks(user);
  assert.equal((await improvements(user)).length, 1);
});

test('si lo vuelve a fallar, la mejora queda guardada; si vuelve a mejorar, suma otra', async () => {
  const user = await createUser(db, `ei2-${Date.now()}@test.dev`);
  await apply(user, false, new Date(Date.now() - 60 * DAY).toISOString());
  await passChecks(user);
  assert.equal((await improvements(user)).length, 1);

  const p = await progress(user);
  await apply(user, false, new Date(new Date(p.mastered_at).getTime() + DAY).toISOString());
  assert.equal((await progress(user)).mastered_at, null, 'el fallo borra mastered_at');
  assert.equal((await improvements(user)).length, 1, 'pero el historial no se pierde');

  await passChecks(user);
  const rows = await improvements(user);
  assert.equal(rows.length, 2);
  assert.equal(rows[1].mistakes, 2);
});

test('una palabra que nunca se falló no cuenta como error mejorado', async () => {
  const user = await createUser(db, `ei3-${Date.now()}@test.dev`);
  await apply(user, true, new Date(Date.now() - 30 * DAY).toISOString());
  await passChecks(user);
  assert.ok((await progress(user)).mastered_at);
  assert.deepEqual(await improvements(user), []);
});

test('cada uno lee sólo sus mejoras y nadie escribe desde la app', async () => {
  const owner = await createUser(db, `ei4-${Date.now()}@test.dev`);
  const other = await createUser(db, `ei5-${Date.now()}@test.dev`);
  await apply(owner, false, new Date(Date.now() - 30 * DAY).toISOString());
  await passChecks(owner);
  const read = (user) =>
    as(
      db,
      'authenticated',
      user,
      async () =>
        (await db.query('select count(*)::int n from public.error_improvements')).rows[0].n,
    );
  assert.equal(await read(owner), 1);
  assert.equal(await read(other), 0);
  await assert.rejects(
    as(db, 'authenticated', owner, () =>
      db.query(
        `insert into public.error_improvements (user_id, word_id, language_code, mistakes)
         values ($1, $2, $3, 1)`,
        [owner, word.id, word.language_code],
      ),
    ),
  );
});
