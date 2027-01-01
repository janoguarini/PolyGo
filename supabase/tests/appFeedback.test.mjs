// Ajustes → Ayuda (20270517120000_app_feedback): cualquiera con sesión manda, sólo el superadmin lee, y los
// mensajes se van con la cuenta.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

import { as, createDb, createUser } from './harness.mjs';
import { readMigration, readRollback } from './coachHelpers.mjs';

const FILE = '20270517120000_app_feedback.sql';
const OWNER = '267762e4-8145-4e48-900b-9b14ccefb59b';
let db, ana, beto;

const run = (user, sql, params = []) =>
  as(db, 'authenticated', user, async () => (await db.query(sql, params)).rows);
const send = (user, kind, message) =>
  run(user, `select public.send_app_feedback($1, $2, 'ios', '1.1.0', 'es')`, [kind, message]);
const read = async (user, done = false) =>
  (await run(user, 'select public.admin_feedback($1) as r', [done]))[0].r;

before(async () => {
  db = await createDb({
    beforeMigrations: (raw) =>
      raw.query(`insert into auth.users (id, email) values ($1, 'owner@test.dev')`, [OWNER]),
  });
  await db.exec(readMigration(FILE));
  await db.exec(readMigration(FILE));
  await db.exec(readRollback(FILE));
  assert.equal((await db.query(`select to_regclass('public.app_feedback') as t`)).rows[0].t, null);
  await db.exec(readMigration(FILE));
  await db.query(
    `insert into admin.superadmins (user_id, label) values ($1, 'yo') on conflict do nothing`,
    [OWNER],
  );
  ana = await createUser(db, 'ana@test.dev');
  beto = await createUser(db, 'beto@test.dev');
});

test('se manda, el superadmin lo lee y lo marca como visto', async () => {
  await send(ana, 'bug', '  Se cortó el audio \n');
  await send(ana, 'idea', 'Modo para dos');
  const got = await read(OWNER);
  assert.equal(got.open, 2);
  assert.deepEqual(
    got.items.map((i) => [i.kind, i.message, i.platform, i.app_version]),
    [
      ['idea', 'Modo para dos', 'ios', '1.1.0'],
      ['bug', 'Se cortó el audio', 'ios', '1.1.0'],
    ],
  );
  const mark = (done) =>
    run(OWNER, 'select public.admin_feedback_done($1, $2)', [got.items[0].id, done]);
  await mark(true);
  assert.equal((await read(OWNER)).open, 1);
  assert.equal((await read(OWNER, true)).items[0].message, 'Modo para dos');
  await mark(false);
  assert.equal((await read(OWNER)).open, 2);
});

test('nadie más lee ni marca, y la tabla no se toca desde la app', async () => {
  await assert.rejects(read(ana), /admin_forbidden/);
  await assert.rejects(run(ana, 'select public.admin_feedback_done(1, true)'), /admin_forbidden/);
  await assert.rejects(run(ana, 'select * from public.app_feedback'), /permission denied/);
  await assert.rejects(
    as(db, 'anon', null, () => db.query(`select public.send_app_feedback('bug', 'hola')`)),
    /permission denied/,
  );
});

test('vacío, muy largo o de otro tipo no entra', async () => {
  for (const [kind, message] of [
    ['bug', '  a '],
    ['bug', null],
    ['bug', 'x'.repeat(1001)],
    ['otro', 'hola hola'],
    [null, 'hola hola'],
  ])
    await assert.rejects(send(beto, kind, message), /feedback_invalid/);
  await send(beto, 'bug', 'x'.repeat(1000));
});

test('hasta 10 por día por persona', async () => {
  for (let i = 1; i < 10; i++) await send(beto, 'idea', `idea ${i}`);
  await assert.rejects(send(beto, 'idea', 'una más'), /feedback_limit/);
  await db.query(
    `update public.app_feedback set created_at = now() - interval '25 hours' where user_id = $1`,
    [beto],
  );
  await send(beto, 'idea', 'al otro día');
});

test('borrar la cuenta borra sus mensajes', async () => {
  await db.query('delete from auth.users where id = $1', [beto]);
  const { rows } = await db.query('select distinct user_id from public.app_feedback');
  assert.deepEqual(rows, [{ user_id: ana }]);
});
