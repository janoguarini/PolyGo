// Cierre de las sesiones del Coach (20270406120000_coach_session_completed.sql) en PGlite.
// Rápida a propósito: en vez de todas las migraciones (cientos de MB de contenido), aplica la sección
// «3. Coach» real de 20261230120000 sobre las tablas mínimas que usa, y la migración nueva.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';

import { createDb, createUser, as } from './harness.mjs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const MIGRATION = '20270406120000_coach_session_completed.sql';

let db;

before(async () => {
  const plus = read('../migrations/20261230120000_plus_store_coach.sql');
  const from = plus.indexOf('-- ---------- 3. Coach');
  const to = plus.indexOf('-- ---------- 4. learning_start_focus_review');
  assert.ok(from > 0 && to > from, 'sección Coach de la migración original');
  db = await createDb({
    files: [MIGRATION],
    beforeMigrations: async (d) => {
      await d.exec(`
        create table public.profiles (id uuid primary key references auth.users (id));
        create table public.languages (code text primary key);
        insert into public.languages values ('en');
        create function public.has_plus(uuid) returns boolean language sql as 'select false';
      `);
      await d.exec(plus.slice(from, to));
    },
  });
});

async function learner() {
  const id = await createUser(db, `${randomUUID()}@test.dev`);
  await db.query('insert into public.profiles (id) values ($1)', [id]);
  return id;
}
const complete = (role, user, session) =>
  as(
    db,
    role,
    user,
    async () =>
      (await db.query('select public.coach_complete_session($1) as r', [session])).rows[0].r,
  );
const completedAt = async (session) =>
  (
    await db.query('select completed_at from public.coach_sessions where session_id = $1', [
      session,
    ])
  ).rows[0].completed_at;

test('guarda la hora de cierre una sola vez y sólo en la sesión propia', async () => {
  const user = await learner();
  const other = await learner();
  const session = randomUUID();
  await db.query(`select public.coach_claim_session($1, $2, 'en', '{coach-patterns}')`, [
    user,
    session,
  ]);
  assert.equal(await completedAt(session), null);

  assert.equal(await complete('authenticated', other, session), false);
  assert.equal(await completedAt(session), null);

  assert.equal(await complete('authenticated', user, session), true);
  const first = await completedAt(session);
  assert.ok(first);

  assert.equal(await complete('authenticated', user, session), true);
  assert.deepEqual(await completedAt(session), first);
  assert.equal(await complete('authenticated', user, randomUUID()), false);
});

test('la app no puede escribir completed_at a mano ni llamar sin cuenta', async () => {
  const user = await learner();
  await assert.rejects(
    as(db, 'authenticated', user, () =>
      db.query('update public.coach_sessions set completed_at = now()'),
    ),
    /permission denied/,
  );
  await assert.rejects(complete('anon', null, randomUUID()), /permission denied/);
});

test('rollback y reaplicar', async () => {
  await db.exec(read('../rollback/20270406120000_coach_session_completed.down.sql'));
  await db.exec(read(`../migrations/${MIGRATION}`));
  await db.exec(read(`../migrations/${MIGRATION}`));
});
