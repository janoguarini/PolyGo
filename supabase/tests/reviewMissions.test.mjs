// Las misiones de repasar cuentan la práctica libre (20270507120000_review_missions_practice): las puede
// hacer cualquiera, sin Plus.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';

import { as, createDb, createUser } from './harness.mjs';

const NAME = '20270507120000_review_missions_practice';
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const UP = read(`../pending/${NAME}.sql`);
const DOWN = read(`../rollback/${NAME}.down.sql`);
const TZ = 'America/Argentina/Buenos_Aires';

let db;
const one = async (user, sql, params = []) =>
  (await as(db, 'authenticated', user, () => db.query(`select ${sql} as r`, params))).rows[0].r;
const practice = (user, id = randomUUID()) =>
  one(user, 'public.consume_practice_energy($1::uuid)', [id]);
const words = async (user) =>
  (await one(user, 'public.get_friend_daily_missions($1)', [TZ])).challenges.find(
    (c) => c.id === 'review_20',
  );
const claim = (user) => one(user, "public.claim_friend_daily_mission('review_20', $1)", [TZ]);
const reviews = async (user) =>
  (
    await db.query(
      "select public.poly_mission_metric($1, 'review', (now() at time zone $2)::date, $2) n",
      [user, TZ],
    )
  ).rows[0].n;

before(async () => {
  db = await createDb();
});

test('antes, sin Plus era imposible', async () => {
  const u = await createUser(db, 'mision_antes@test.dev');
  await db.exec(DOWN);
  await practice(u);
  await practice(u);
  assert.equal((await words(u)).progress, 0);
  assert.equal(await reviews(u), 0);
});

test('sin Plus: dos prácticas la completan y se cobra una sola vez', async () => {
  await db.exec(UP);
  const u = await createUser(db, 'mision_gratis@test.dev');
  assert.equal((await words(u)).progress, 0);
  await assert.rejects(claim(u), /challenge_incomplete/);

  const first = randomUUID();
  await practice(u, first);
  await practice(u, first); // un reintento del mismo cobro no suma
  assert.equal((await words(u)).progress, 10);
  assert.equal(await reviews(u), 1);

  await practice(u);
  assert.equal((await words(u)).progress, 20);
  assert.equal((await claim(u)).polys, 10);
  assert.equal((await words(u)).claimed, true);
  await assert.rejects(claim(u), /already_claimed/);
});

test('se suma a los repasos guardados; lo de ayer y lo de otra persona no cuentan', async () => {
  const u = await createUser(db, 'mision_mixta@test.dev');
  const other = await createUser(db, 'mision_otra@test.dev');
  await practice(other);
  await practice(u);
  await db.query(
    "update public.practice_energy_charges set charged_at = now() - interval '26 hours' where user_id = $1",
    [u],
  );
  assert.equal((await words(u)).progress, 0);
  assert.equal(await reviews(u), 0);

  await practice(u);
  await db.query(
    `insert into public.learning_sessions (id, user_id, kind, started_at, duration_seconds, total_answers, first_try_total, first_try_correct, local_date)
     values (gen_random_uuid(), $1, 'review', now(), 60, 6, 6, 6, (now() at time zone $2)::date)`,
    [u, TZ],
  );
  assert.equal((await words(u)).progress, 16);
  assert.equal(await reviews(u), 2);
});

test('la vuelta atrás y volver a aplicar no cambian nada más', async () => {
  const defs = async () =>
    (
      await db.query(
        `select proname, md5(prosrc) h, proacl::text a from pg_proc
         where pronamespace = 'public'::regnamespace order by oid`,
      )
    ).rows;
  const applied = await defs();
  await db.exec(DOWN);
  const back = await defs();
  assert.deepEqual(
    applied.filter((f, i) => f.h !== back[i].h || f.a !== back[i].a).map((f) => f.proname),
    ['friend_challenge_progress', 'poly_mission_metric'],
  );
  await db.exec(UP);
  assert.deepEqual(await defs(), applied);
});
