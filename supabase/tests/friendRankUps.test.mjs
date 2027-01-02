// Subidas de rango en la actividad de amigos (20270519120000_friend_rank_ups): las mismas que muestra la app.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

import { getRank, TIERS } from '../../shared/ranking.ts';
import { as, createDb, createUser } from './harness.mjs';
import { applyAndRehearse, LIVE_FILES, readMigration } from './coachHelpers.mjs';

let db;
let n = 0;

before(async () => {
  db = await createDb();
  for (const f of [
    ...LIVE_FILES,
    '20270116120000_ranked_ladder_v2.sql',
    '20270429120000_ad_gift.sql',
    '20270430120000_push_delivery.sql',
    '20270510120000_streak_lock_alert.sql',
    '20270516120000_friend_cheers.sql',
    '20270411120000_ranked_elo_curve.sql',
    '20270518120000_friend_cheer_push.sql',
  ])
    await db.exec(readMigration(f));
  await db.exec(
    `update public.feature_switches set mode = 'on' where key in ('friend_cheers', 'friend_cheer_push')`,
  );
  await applyAndRehearse(db, '20270519120000_friend_rank_ups.sql');
  await db.exec(readMigration('20270520120000_rank_round_numbers.sql'));
});

const rows = (user, sql, params = []) =>
  as(db, 'authenticated', user, async () => (await db.query(sql, params)).rows);
async function player() {
  const name = `ru${++n}`;
  const id = await createUser(db, `${name}@test.dev`);
  await db.query(
    'update public.profiles set username = $2, onboarding_completed_at = now() where id = $1',
    [id, name],
  );
  return id;
}
async function friends() {
  const [me, pal] = [await player(), await player()];
  await db.query(
    `insert into public.friendships (requester_id, addressee_id, status, responded_at)
     values ($1, $2, 'accepted', now())`,
    [me, pal],
  );
  return [me, pal];
}
const battle = (user, from, to) =>
  db.query(
    `with b as (insert into public.battles (language_code)
       select target_language from public.profiles where id = $1 returning id, language_code)
     insert into public.rating_history (user_id, language_code, battle_id, reason, rating_before, rating_after)
     select $1, b.language_code, b.id, 'battle', $2, $3 from b`,
    [user, from, to],
  );
const ups = async (me) =>
  (await rows(me, 'select * from public.get_friend_feed()'))
    .filter((e) => e.kind === 'rank_up')
    .map((e) => e.value2)
    .sort((a, b) => a - b);

test('los escalones son los de shared/ranking.ts, punto por punto', async () => {
  const { rows: steps } = await db.query(
    'select r, public.rank_step(r) as step from generate_series(0, 3600) r order by r',
  );
  for (const { r, step } of steps) assert.equal(step, getRank(r).stepMin, `rating ${r}`);
});

test('entrar a cualquier rango aparece, y se puede felicitar', async () => {
  const [me, pal] = await friends();
  const into = TIERS.slice(1).map((t) => t.minRating);
  for (const at of into) await battle(pal, at - 8, at + 6);
  assert.deepEqual(
    await ups(me),
    into.map((at) => at + 6),
  );
  const gold = (await rows(me, 'select * from public.get_friend_feed()')).find(
    (e) => e.value2 === 706,
  );
  await rows(me, 'select public.send_friend_cheer($1, $2)', [pal, gold.event_key]);
  const { rows: push } = await db.query(
    'select value from public.friend_cheers_to_push($1, 0, now())',
    [pal],
  );
  assert.deepEqual(push, [{ value: 706 }], 'y cuenta para el aviso al teléfono');
});

test('una división nueva aparece; cruzar 100 puntos sin subir, bajar o no moverse, no', async () => {
  const [me, pal] = await friends();
  await battle(pal, 490, 510);
  await battle(pal, 1095, 1110);
  await battle(pal, 760, 740);
  await battle(pal, 900, 900);
  assert.deepEqual(await ups(me), [510]);
});

test('desde la app nadie llama a rank_step', async () => {
  const [me] = await friends();
  await assert.rejects(rows(me, 'select public.rank_step(500)'), /permission denied/);
});
