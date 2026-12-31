// Agregar amigos (20270509120000_friend_suggestions): amigos en común y búsqueda en cualquier parte del nombre.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { as, createDb, createUser } from './harness.mjs';

const NAME = '20270509120000_friend_suggestions';
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const UP = read(`../pending/${NAME}.sql`);
const DOWN = read(`../rollback/${NAME}.down.sql`);

let db;
const id = {};
const rpc = (user, sql, params = []) =>
  as(db, 'authenticated', user, async () => (await db.query(sql, params)).rows);
const suggest = async (u) =>
  (await rpc(id[u], 'select * from public.get_friend_suggestions()')).map((r) => [
    r.username,
    r.mutual,
  ]);
const search = async (q) =>
  (await rpc(id.yo, 'select username from public.search_players($1)', [q])).map((r) => r.username);
const link = (a, b, status = 'accepted') =>
  db.query(
    `insert into public.friendships (requester_id, addressee_id, status, responded_at)
     values ($1, $2, $3, case when $3 = 'pending' then null else now() end)`,
    [id[a], id[b], status],
  );

before(async () => {
  db = await createDb();
  await db.exec(UP);
  const names = ['yo', 'ana', 'beto', 'dos', 'uno', 'pedida', 'rechazo', 'bloqueo', 'cami'];
  for (const n of [...names, 'lejos', 'Martín G', 'Gmartin', 'martin']) {
    id[n] = await createUser(db, `sug${Object.keys(id).length}@test.dev`);
    await db.query(
      'update public.profiles set username = $2, onboarding_completed_at = now() where id = $1',
      [id[n], n],
    );
  }
  for (const f of ['ana', 'beto', 'cami']) await link('yo', f);
  for (const f of ['dos', 'uno', 'pedida', 'rechazo', 'bloqueo']) await link('ana', f);
  await link('dos', 'beto');
  await link('dos', 'lejos');
  await link('ana', 'beto');
  await link('yo', 'pedida', 'pending');
  await link('rechazo', 'yo', 'declined');
  await rpc(id.bloqueo, 'select public.block_user($1)', [id.yo]);
});

test('amigos de mis amigos, primero con más en común; ni amigos, ni pedidos, ni rechazos, ni bloqueos', async () => {
  assert.deepEqual(await suggest('yo'), [
    ['dos', 2],
    ['uno', 1],
  ]);
});

test('sin sesión no se puede', async () => {
  assert.deepEqual(await suggest('lejos'), [
    ['ana', 1],
    ['beto', 1],
  ]);
  await assert.rejects(
    as(db, 'anon', null, () => db.query('select * from public.get_friend_suggestions()')),
    /permission denied/,
  );
});

test('buscar: exacto, después los que empiezan así, después los que lo tienen en el medio', async () => {
  assert.deepEqual(await search('MARTÍN'), ['martin', 'Martín G', 'Gmartin']);
  assert.deepEqual(await search('m'), []);
  assert.deepEqual(await search('%%'), []);
  assert.ok(!(await search('bloqueo')).length);
});

test('la vuelta atrás deja la búsqueda de antes y saca las sugerencias', async () => {
  await db.exec(DOWN);
  assert.deepEqual(await search('martin'), ['martin', 'Martín G']);
  await assert.rejects(suggest('yo'), /does not exist/);
  await db.exec(UP);
});
