// Avatares de idioma por rango (20270508120000_course_skins_diamond): Diamante en el Ranked de ese idioma.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { applyRankScale, as, createDb, createUser } from './harness.mjs';
import { COURSE_SKIN_REWARDS, COURSE_SKIN_TIER } from '../../shared/cosmeticRewards.ts';
import { TIERS } from '../../shared/ranking.ts';

const NAME = '20270508120000_course_skins_diamond';
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const UP = read(`../pending/${NAME}.sql`);
const DOWN = read(`../rollback/${NAME}.down.sql`);
const DIAMOND = TIERS.find((t) => t.id === COURSE_SKIN_TIER).minRating;

let db;
const call = async (user, args) =>
  (
    await as(db, 'authenticated', user, () =>
      db.query(`select public.sync_cosmetic_rewards(${args}) as r`),
    )
  ).rows[0].r;
const fresh = (user) => call(user, 'p_course_by_rank => true');
const old = (user) => call(user, '');
const rate = (user, language, rating, peak) =>
  db.query(
    `insert into public.player_ratings (user_id, language_code, rating, peak_rating) values ($1, $2, $3, $4)
     on conflict (user_id, language_code) do update set rating = excluded.rating, peak_rating = excluded.peak_rating`,
    [user, language, rating, peak],
  );

before(async () => {
  db = await createDb();
  await applyRankScale(db);
  await db.exec(UP);
});

test('la regla de la base es la de shared/', async () => {
  const r = (await db.query('select public.cosmetic_reward_rules() r')).rows[0].r;
  assert.equal(r.courseTier, COURSE_SKIN_TIER);
  assert.deepEqual(r.course, JSON.parse(JSON.stringify(COURSE_SKIN_REWARDS)));
});

test('Diamante en un idioma da sólo el avatar de ese idioma, una vez, y no se pierde al bajar', async () => {
  const u = await createUser(db, 'skin_rank@test.dev');
  await rate(u, 'fr', DIAMOND - 1, DIAMOND - 1);
  let r = await fresh(u);
  assert.deepEqual(r.granted, []);
  assert.equal(r.progress.course_ratings['skin-french'], DIAMOND - 1);
  assert.equal(r.progress.course_ratings['skin-italian'], 0);

  await rate(u, 'fr', DIAMOND, DIAMOND);
  assert.deepEqual((await fresh(u)).granted, ['skin-french']);
  await rate(u, 'fr', 900, DIAMOND);
  r = await fresh(u);
  assert.deepEqual(r.granted, []);
  assert.equal(r.progress.course_ratings['skin-french'], DIAMOND);
  await as(db, 'authenticated', u, () =>
    db.query("select public.equip_cosmetic('skin', 'skin-french')"),
  );
});

test('12 unidades: ya no alcanza en la app nueva; las apps 1.0.x siguen como siempre', async () => {
  const u = await createUser(db, 'skin_units@test.dev');
  await db.query(
    "update public.curriculum_units set is_published = true where course_code = 'fr-from-es' and level = 'A2'",
  );
  await db.query(
    `update public.lessons set is_published = true
     where unit_id in (select id from public.curriculum_units where course_code = 'fr-from-es' and level = 'A2')`,
  );
  await db.query(
    `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy, first_completed_at, last_completed_at)
     select $1, l.id, 1, 1, 1, now(), now() from public.lessons l
     join public.curriculum_units c on c.id = l.unit_id
     where c.course_code = 'fr-from-es' and c.level = 'A2' and l.is_published`,
    [u],
  );
  assert.deepEqual((await fresh(u)).granted, []);
  const r = await old(u);
  assert.deepEqual(r.granted, ['skin-french']);
  assert.equal(r.progress.course_units['skin-french'], 12);
  assert.equal(r.progress.course_totals['skin-french'], 12);
});

test('los marcos de racha se entregan igual con las dos formas', async () => {
  for (const [name, sync] of [
    ['fresh', fresh],
    ['old', old],
  ]) {
    const u = await createUser(db, `skin_streak_${name}@test.dev`);
    await db.query(
      `insert into public.user_daily_activity (user_id, activity_date, sessions_completed, answers, correct_answers, seconds_spent)
       select $1, (now() at time zone 'UTC')::date - g, 1, 1, 1, 60 from generate_series(0, 29) g on conflict do nothing`,
      [u],
    );
    const r = await sync(u);
    assert.deepEqual(r.granted, ['frame_streak_30'], name);
    assert.equal(r.progress.best_streak, 30);
  }
});

test('sin sesión no se puede llamar; la vuelta atrás deja las 12 unidades y lo ganado', async () => {
  await assert.rejects(
    as(db, 'anon', null, () => db.query('select public.sync_cosmetic_rewards()')),
    /permission denied/,
  );
  const count = async () =>
    (await db.query("select count(*)::int n from public.user_cosmetics where source = 'course'"))
      .rows[0].n;
  const before = await count();
  assert.equal(before, 2);
  await db.exec(DOWN);
  const u = await createUser(db, 'skin_down@test.dev');
  await assert.rejects(fresh(u), /does not exist/);
  assert.ok((await old(u)).progress.course_units);
  assert.equal(await count(), before);
  await db.exec(UP);
  assert.ok((await fresh(u)).progress.course_ratings);
});
