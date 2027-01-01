// Felicitar a un amigo (20270516120000_friend_cheers): apagado no cambia nada, un logro se felicita una sola
// vez, la base no acepta logros inventados y la fila de quien las recibe.
import { test, before, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

import { as, createDb, createUser } from './harness.mjs';
import { LIVE_FILES, readMigration, readRollback } from './coachHelpers.mjs';

const FILE = '20270516120000_friend_cheers.sql';
let db;
let n = 0;

before(async () => {
  db = await createDb();
  for (const f of [...LIVE_FILES, '20270429120000_ad_gift.sql']) await db.exec(readMigration(f));
  // Aplicar, aplicar otra vez, deshacer y volver a aplicar.
  await db.exec(readMigration(FILE));
  await db.exec(readMigration(FILE));
  await db.exec(readRollback(FILE));
  assert.equal((await db.query(`select to_regclass('public.friend_cheers') as t`)).rows[0].t, null);
  await db.exec(readMigration(FILE));
});

const mode = (m) =>
  db.query(`update public.feature_switches set mode = $1 where key = 'friend_cheers'`, [m]);
beforeEach(() => mode('on'));

const rows = (user, sql, params = []) =>
  as(db, 'authenticated', user, async () => (await db.query(sql, params)).rows);
const feed = (u) => rows(u, 'select * from public.get_friend_feed()');
const old = (u) => rows(u, 'select * from public.get_friend_activity()');
const cheer = (u, to, key) => rows(u, 'select public.send_friend_cheer($1, $2)', [to, key]);
const received = async (u) => (await rows(u, 'select public.get_received_cheers() as r'))[0].r;
const thank = (u, id) => rows(u, 'select public.thank_friend_cheers($1)', [id]);

async function player() {
  const name = `fc${++n}`;
  const id = await createUser(db, `${name}@test.dev`);
  await db.query(
    'update public.profiles set username = $2, onboarding_completed_at = now() where id = $1',
    [id, name],
  );
  return id;
}
const link = (a, b) =>
  db.query(
    `insert into public.friendships (requester_id, addressee_id, status, responded_at)
     values ($1, $2, 'accepted', now())`,
    [a, b],
  );
const rankUp = (user, from = 395, to = 412) =>
  db.query(
    `with b as (insert into public.battles (language_code)
       select target_language from public.profiles where id = $1 returning id, language_code)
     insert into public.rating_history (user_id, language_code, battle_id, reason, rating_before, rating_after)
     select $1, b.language_code, b.id, 'battle', $2, $3 from b`,
    [user, from, to],
  );
const reviews = (user, count) =>
  db.query(
    `insert into public.learning_sessions (id, user_id, kind, started_at, duration_seconds, total_answers,
       first_try_total, first_try_correct, local_date)
     select gen_random_uuid(), $1, 'review', now(), 60, 25, 25, 20, current_date
     from generate_series(1, $2)`,
    [user, count],
  );
const medal = (user) =>
  db.query(
    `insert into public.user_achievements (user_id, achievement_id)
     select $1, id from public.achievements where is_active order by position limit 1
     on conflict do nothing`,
    [user],
  );
const keyOf = async (u, kind) => (await feed(u)).find((e) => e.kind === kind)?.event_key;

test('apagado: las mismas filas de siempre, sin clave; no se puede felicitar ni hay nada recibido', async () => {
  const [me, pal] = [await player(), await player()];
  await link(me, pal);
  await rankUp(pal);
  const key = await keyOf(me, 'rank_up');
  await cheer(me, pal, key);
  await mode('off');
  const now = await feed(me);
  assert.deepEqual(
    now.map(({ event_key, cheered, thanked, ...e }) => e),
    await old(me),
  );
  assert.ok(now.length > 0 && now.every((e) => e.event_key === null && !e.cheered && !e.thanked));
  await assert.rejects(cheer(me, pal, key), /cheers_off/);
  assert.equal(await received(pal), null);
});

test('felicitar una vez, recibirla, agradecer y que quien felicitó lo vea', async () => {
  const [me, pal] = [await player(), await player()];
  await link(me, pal);
  await rankUp(pal);
  const key = await keyOf(me, 'rank_up');
  assert.equal(await received(pal), null);
  await cheer(me, pal, key);
  await cheer(me, pal, key);
  const { rows: saved } = await db.query(
    'select kind, value from public.friend_cheers where from_user = $1',
    [me],
  );
  assert.deepEqual(saved, [{ kind: 'rank_up', value: 412 }]);
  const row = (await feed(me)).find((e) => e.kind === 'rank_up');
  assert.deepEqual([row.cheered, row.thanked], [true, false]);
  const got = await received(pal);
  assert.equal(got.people, 1);
  assert.equal(got.kind, 'rank_up');
  assert.equal(got.faces[0].user_id, me);
  await thank(pal, got.last_id);
  assert.equal(await received(pal), null);
  assert.equal((await feed(me)).find((e) => e.kind === 'rank_up').thanked, true);
});

test('repasos y amistad nueva no llevan clave; un logro inventado, propio o de un extraño no entra', async () => {
  const [me, pal, other] = [await player(), await player(), await player()];
  await link(me, pal);
  await reviews(pal, 1);
  await rankUp(pal);
  await rankUp(other);
  await rankUp(me);
  const list = await feed(me);
  for (const kind of ['reviews_week', 'new_friend'])
    assert.equal(list.find((e) => e.kind === kind).event_key, null);
  const key = list.find((e) => e.kind === 'rank_up').event_key;
  await assert.rejects(cheer(me, pal, 'streak:365:2027-01-01'), /cheer_gone/);
  await assert.rejects(cheer(me, other, key), /cheer_gone/);
  await assert.rejects(cheer(me, me, key), /cheer_gone/);
  await assert.rejects(cheer(me, pal, null), /cheer_gone/);
});

test('las victorias de la semana siguen siendo el mismo logro aunque suban', async () => {
  const key = async (v, at) =>
    (
      await db.query('select public.friend_event_key($1, $2, null, null, $3) as k', [
        'wins_week',
        v,
        at,
      ])
    ).rows[0].k;
  assert.equal(await key(3, '2026-12-28T00:10:00Z'), await key(20, '2027-01-03T23:50:00Z'));
  assert.notEqual(await key(3, '2027-01-03T23:50:00Z'), await key(3, '2027-01-04T00:10:00Z'));
});

test('varias personas: cuántas son y las dos últimas; agradecer no tapa la que entró después', async () => {
  const pal = await player();
  const fans = [await player(), await player(), await player()];
  for (const f of fans) await link(f, pal);
  await rankUp(pal);
  await medal(pal);
  const key = await keyOf(fans[0], 'rank_up');
  const medalKey = await keyOf(fans[0], 'achievement');
  assert.match(medalKey, /^achievement:./);
  await cheer(fans[0], pal, key);
  await cheer(fans[0], pal, medalKey);
  await cheer(fans[1], pal, key);
  const first = await received(pal);
  assert.equal(first.people, 2);
  assert.deepEqual(
    first.faces.map((f) => f.user_id),
    [fans[1], fans[0]],
  );
  await cheer(fans[2], pal, key);
  await thank(pal, first.last_id);
  const then = await received(pal);
  assert.equal(then.people, 1);
  assert.equal(then.faces[0].user_id, fans[2]);
});

test('dejar de ser amigos, bloquear o que pase una semana la saca; borrar la cuenta la borra', async () => {
  const [a, b, c, pal] = [await player(), await player(), await player(), await player()];
  for (const f of [a, b, c]) await link(f, pal);
  await rankUp(pal);
  const key = await keyOf(a, 'rank_up');
  for (const f of [a, b, c]) await cheer(f, pal, key);
  assert.equal((await received(pal)).people, 3);
  await rows(pal, 'select public.remove_friend($1)', [a]);
  await rows(pal, 'select public.block_user($1)', [b]);
  assert.equal((await received(pal)).people, 1);
  await db.query(
    `update public.friend_cheers set created_at = now() - interval '8 days' where from_user = $1`,
    [c],
  );
  assert.equal(await received(pal), null);
  await db.query('delete from auth.users where id = $1', [c]);
  assert.equal(
    (await db.query('select 1 from public.friend_cheers where from_user = $1', [c])).rows.length,
    0,
  );
});

test('sin sesión no se puede, y la app no lee ni escribe la tabla', async () => {
  const me = await player();
  for (const sql of [
    'select * from public.get_friend_feed()',
    'select public.get_received_cheers()',
    'select public.thank_friend_cheers(1)',
  ])
    await assert.rejects(
      as(db, 'anon', null, () => db.query(sql)),
      /permission denied/,
    );
  await assert.rejects(rows(me, 'select * from public.friend_cheers'), /permission denied/);
  await assert.rejects(
    rows(me, `select public.friend_event_key('streak', 7, null, null, now())`),
    /permission denied/,
  );
});

test('probadores: sólo ellos ven el botón', async () => {
  const [me, pal, out] = [await player(), await player(), await player()];
  await link(me, pal);
  await link(out, pal);
  await rankUp(pal);
  await db.query('insert into public.coach_testers (user_id) values ($1)', [me]);
  await mode('testers');
  assert.ok(await keyOf(me, 'rank_up'));
  assert.equal(await keyOf(out, 'rank_up'), null);
});
