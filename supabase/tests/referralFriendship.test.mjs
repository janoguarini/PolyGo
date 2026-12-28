// Canjear un código de invitación los hace amigos (20270410120000_referral_friendship).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

import { createDb, createUser, as } from './harness.mjs';

const FILE = '20270410120000_referral_friendship';
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
/** En pending/ hasta aplicarse; después, en migrations/ (idempotente). */
const migration = () =>
  read(
    existsSync(new URL(`../pending/${FILE}.sql`, import.meta.url))
      ? `../pending/${FILE}.sql`
      : `../migrations/${FILE}.sql`,
  );

let db;
before(async () => {
  db = await createDb();
  await db.exec(`alter table auth.users add column if not exists email_confirmed_at timestamptz`);
  await db.exec(migration());
});

const rpc = (userId, sql, params = []) =>
  as(db, 'authenticated', userId, async () => (await db.query(sql, params)).rows[0]?.r);
let n = 0;
async function account(ageDays = 0) {
  n += 1;
  const id = await createUser(db, `rf${n}@test.dev`);
  await db.query(
    `update public.profiles set created_at = now() - make_interval(days => $2),
       username = $3, onboarding_completed_at = now() where id = $1`,
    [id, ageDays, `amigo${n}`],
  );
  return id;
}
const codeOf = async (u) =>
  (await db.query(`select public_code from public.profiles where id = $1`, [u])).rows[0]
    .public_code;
const claim = async (u, ref) =>
  rpc(u, 'select public.claim_referral($1) as r', [await codeOf(ref)]);
const pair = async (a, b) =>
  (
    await db.query(
      `select status from public.friendships
       where least(requester_id, addressee_id) = least($1::uuid, $2::uuid)
         and greatest(requester_id, addressee_id) = greatest($1::uuid, $2::uuid)`,
      [a, b],
    )
  ).rows.map((r) => r.status);
const friendsOf = (u) =>
  as(
    db,
    'authenticated',
    u,
    async () => (await db.query(`select user_id, state from public.get_friends_v2()`)).rows,
  );
const attributed = async (u) =>
  (await db.query(`select 1 from public.referral_attributions where invitee_id = $1`, [u])).rows
    .length === 1;

test('al canjear quedan amigos y cada uno ve al otro en su lista', async () => {
  const ref = await account(30);
  const u = await account();
  const res = await claim(u, ref);
  assert.equal(res.friends, true);
  assert.equal(res.status, 'pending');
  assert.deepEqual(await friendsOf(u), [{ user_id: ref, state: 'friends' }]);
  assert.deepEqual(await friendsOf(ref), [{ user_id: u, state: 'friends' }]);
});

test('una solicitud pendiente, en cualquier sentido, queda aceptada sin duplicar el par', async () => {
  for (const fromReferrer of [true, false]) {
    const ref = await account(30);
    const u = await account();
    const [from, to] = fromReferrer ? [ref, u] : [u, ref];
    await rpc(from, 'select public.send_friend_request($1) as r', [to]);
    assert.equal((await claim(u, ref)).friends, true);
    assert.deepEqual(await pair(u, ref), ['accepted']);
  }
});

test('con un bloqueo no hay amistad, pero la invitación cuenta', async () => {
  const ref = await account(30);
  const u = await account();
  await rpc(ref, 'select public.block_user($1) as r', [u]);
  assert.equal((await claim(u, ref)).friends, false);
  assert.deepEqual(await pair(u, ref), []);
  assert.equal(await attributed(u), true);
});

test('si uno saca al otro, sincronizar o reintentar el código no los vuelve a unir', async () => {
  const ref = await account(30);
  const u = await account();
  await claim(u, ref);
  await rpc(ref, 'select public.remove_friend($1) as r', [u]);
  await rpc(u, 'select public.sync_referral() as r');
  await rpc(ref, 'select public.get_referral_status() as r');
  await assert.rejects(claim(u, ref), /already_attributed/);
  assert.deepEqual(await pair(u, ref), ['removed']);
});

test('con la lista llena no se pasa del límite, pero la invitación cuenta', async () => {
  const ref = await account(30);
  const u = await account();
  await db.exec(`create or replace function public.friend_limit() returns integer
    language sql immutable set search_path = '' as $$ select 0 $$`);
  try {
    assert.equal((await claim(u, ref)).friends, false);
  } finally {
    await db.exec(`create or replace function public.friend_limit() returns integer
      language sql immutable set search_path = '' as $$ select 200 $$`);
  }
  assert.deepEqual(await pair(u, ref), []);
  assert.equal(await attributed(u), true);
});

test('la app no puede crear amistades con la función interna', async () => {
  const a = await account(30);
  const b = await account();
  await assert.rejects(
    rpc(b, 'select public.befriend_referrer($1, $2) as r', [b, a]),
    /permission denied/,
  );
});

test('rollback: vuelve a sólo registrar la invitación y se puede reaplicar', async () => {
  const ref = await account(30);
  const u = await account();
  await db.exec(read(`../rollback/${FILE}.down.sql`));
  assert.equal((await claim(u, ref)).friends, undefined);
  assert.deepEqual(await pair(u, ref), []);
  await db.exec(migration());
  assert.equal((await claim(await account(), ref)).friends, true);
});
