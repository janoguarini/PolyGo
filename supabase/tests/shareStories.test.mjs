// Historias de logros: qué paga la base al compartir (20270501120000_share_stories).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

import { isStreakShareMilestone, shareRef } from '../../shared/share.ts';
import { applyAndRehearse, readMigration, readRollback } from './coachHelpers.mjs';
import { createDb, createUser, as, applySharedMirrorPending } from './harness.mjs';

const FILE = '20270501120000_share_stories.sql';
let db;
let n = 0;
before(async () => {
  db = await createDb();
  await applySharedMirrorPending(db);
});

const user = () => createUser(db, `stories_${++n}@test.dev`);
const call = (fn, u, kind, ref) =>
  as(
    db,
    'authenticated',
    u,
    async () => (await db.query(`select public.${fn}($1, $2) as r`, [kind, ref])).rows[0].r,
  );
const claim = (u, kind, ref) => call('claim_share_reward', u, kind, ref);
const open = (u, kind, ref) => call('share_reward_open', u, kind, ref);
const rejects = (p, code) => assert.rejects(p, (e) => new RegExp(code).test(String(e.message)));
const paid = (r) => r.granted.reduce((sum, g) => sum + g.amount, 0);

async function withStreak(days) {
  const u = await user();
  await db.query(
    `insert into public.user_daily_activity (user_id, activity_date, sessions_completed, answers, correct_answers, seconds_spent)
     select $1, (now() at time zone 'UTC')::date - g, 1, 1, 1, 60 from generate_series(0, $2::int - 1) g`,
    [u, days],
  );
  return u;
}
async function battle(u, { ranked = true, result = 'win', language = 'en' } = {}) {
  const { id } = (
    await db.query(
      `insert into public.battles (language_code, mode, is_ranked, status, protocol_version, started_at, ended_at)
       values ($1, 'word_rush', $2, 'completed', 1, now(), now()) returning id`,
      [language, ranked],
    )
  ).rows[0];
  await db.query(
    `insert into public.battle_players (battle_id, slot, user_id, rating_before, rating_after, result)
     values ($1, 1, $2, 100, $3, $4)`,
    [id, u, ranked ? 126 : null, result],
  );
  if (ranked)
    await db.query(
      `insert into public.rating_history (user_id, language_code, season_id, battle_id, reason, rating_before, rating_after)
       values ($1, $2, (select id from public.seasons where status = 'active'), $3, 'battle', 100, 126)`,
      [u, language, id],
    );
}

test('se aplica, se deshace igual y se vuelve a aplicar', async () => {
  const before = await withStreak(3);
  await rejects(claim(before, 'streak', 'streak:3'), 'not_achieved');
  await applyAndRehearse(db, FILE);
});

test('la regla de los días es la misma que la de la app', async () => {
  const { rows } = await db.query(
    'select d, public.share_streak_milestone(d) as ok from generate_series(0, 4000) d',
  );
  for (const { d, ok } of rows) assert.equal(ok, isStreakShareMilestone(d), `día ${d}`);
});

test('racha: lo de siempre y lo nuevo pagan una vez; lo demás, nada', async () => {
  const u = await withStreak(1100);
  for (const d of [7, 14, 30, 50, 100, 365, 400, 500, 3, 350, 450, 730, 1095]) {
    const ref = shareRef({ kind: 'streak', days: d, language: 'en' });
    assert.equal(await open(u, 'streak', ref), true, ref);
    assert.equal(paid(await claim(u, 'streak', ref)), 20, ref);
    assert.equal(paid(await claim(u, 'streak', ref)), 0, `${ref} otra vez`);
    assert.equal(await open(u, 'streak', ref), false, ref);
  }
  for (const d of [45, 366, 1]) {
    await rejects(claim(u, 'streak', `streak:${d}`), 'not_achieved');
    assert.equal(await open(u, 'streak', `streak:${d}`), false);
  }
  // Un logro que no alcanzó.
  await rejects(claim(await withStreak(2), 'streak', 'streak:3'), 'not_achieved');
});

test('el mismo logro escrito con ceros adelante no vale: no se cobra dos veces', async () => {
  const u = await withStreak(400);
  const total = async () =>
    Number(
      (
        await db.query(
          `select coalesce(sum(amount), 0) as n from public.poly_transactions where user_id = $1 and reason = 'share'`,
          [u],
        )
      ).rows[0].n,
    );
  const tries = ['streak:07', 'streak:007', 'streak:0007', 'streak:00007', 'streak:0', 'streak: 7'];
  for (const ref of tries) {
    await rejects(claim(u, 'streak', ref), 'invalid_share');
    assert.equal(await open(u, 'streak', ref), false, ref);
  }
  assert.equal(await total(), 0);
  assert.equal(paid(await claim(u, 'streak', 'streak:7')), 20);
  for (const ref of tries) await rejects(claim(u, 'streak', ref), 'invalid_share');
  assert.equal(await total(), 20);
});

test('sobre una función distinta de la esperada no toca nada', async () => {
  const def = async () =>
    (
      await db.query(
        `select pg_get_functiondef('public.claim_share_reward(text,text)'::regprocedure) as d`,
      )
    ).rows[0].d;
  const good = await def();
  assert.equal(good.split("'^streak:([1-9][0-9]{0,4})$'").length, 2);
  // La de antes, con el patrón de la racha dos veces: ¿cuál habría que cambiar?
  await db.exec(readRollback(FILE));
  const before = await def();
  const twice = before.replace('days integer;', () => "days integer; -- '^streak:([0-9]{1,5})$'");
  assert.notEqual(twice, before);
  await db.exec(twice);
  await rejects(db.exec(readMigration(FILE)), 'no es la que se esperaba');
  assert.equal(await def(), twice);
  await db.exec(before);
  await db.exec(readMigration(FILE));
  assert.equal(await def(), good);
});

test('primera victoria: una vez por cuenta, con una Ranked ganada de verdad', async () => {
  const u = await user();
  const ref = shareRef({ kind: 'win', language: 'en' });
  assert.equal(ref, 'win:first');
  await rejects(claim(u, 'win', ref), 'not_achieved');
  await battle(u, { ranked: false }); // amistoso o práctica
  await rejects(claim(u, 'win', ref), 'not_achieved');
  await battle(u, { result: 'loss' });
  await rejects(claim(u, 'win', ref), 'not_achieved');
  await battle(u);
  assert.equal(paid(await claim(u, 'win', ref)), 20);
  await battle(u, { language: 'fr' });
  assert.equal(paid(await claim(u, 'win', ref)), 0);
  await rejects(claim(u, 'win', 'win:fr'), 'invalid_share');
  await rejects(claim(u, 'win', null), 'invalid_share');
});

test('sin sesión no se puede preguntar ni cobrar', async () => {
  for (const fn of ['share_reward_open', 'claim_share_reward'])
    await assert.rejects(
      as(db, 'anon', null, () => db.query(`select public.${fn}('win', 'win:first')`)),
    );
});
