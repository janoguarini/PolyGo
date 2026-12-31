import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { createDb, createUser, as } from './harness.mjs';
import { ENERGY } from '../../shared/energy.ts';

// Práctica libre gasta energía como una lección (20270216120000_practice_energy).
let db;

before(async () => {
  db = await createDb();
});

const rpc = (u, sql, params = []) =>
  as(db, 'authenticated', u, async () => (await db.query(sql, params)).rows[0]?.r);
const energy = async (u) => (await rpc(u, 'select public.get_energy() as r')).energy;
const practice = (u, id = randomUUID()) =>
  rpc(u, 'select public.consume_practice_energy($1) as r', [id]);

test('terminar una práctica gasta lo mismo que una lección', async () => {
  const u = await createUser(db, 'practice_spend@test.dev');
  const r = await practice(u);
  assert.equal(r.duplicate, false);
  assert.equal(r.energy_left, ENERGY.max - ENERGY.lessonCost);
  assert.equal(await energy(u), ENERGY.max - ENERGY.lessonCost);
});

test('reintentar la misma sesión no cobra dos veces', async () => {
  const u = await createUser(db, 'practice_retry@test.dev');
  const id = randomUUID();
  await practice(u, id);
  const again = await practice(u, id);
  assert.equal(again.duplicate, true);
  assert.equal(await energy(u), ENERGY.max - ENERGY.lessonCost);
});

test('el id de sesión de otra persona no le cobra a nadie más', async () => {
  const a = await createUser(db, 'practice_a@test.dev');
  const b = await createUser(db, 'practice_b@test.dev');
  const id = randomUUID();
  await practice(a, id);
  const r = await practice(b, id);
  assert.equal(r.duplicate, true);
  assert.equal(await energy(b), ENERGY.max);
});

test('sin energía: no_energy y no queda registrada (puede cobrarse después de recargar)', async () => {
  const u = await createUser(db, 'practice_empty@test.dev');
  for (let i = 0; i < ENERGY.max / ENERGY.lessonCost; i++) await practice(u);
  assert.equal(await energy(u), 0);
  const id = randomUUID();
  await assert.rejects(practice(u, id), /no_energy/);
  const { n } = (
    await db.query(
      'select count(*)::int n from public.practice_energy_charges where session_id = $1',
      [id],
    )
  ).rows[0];
  assert.equal(n, 0);
});

test('con Plus no gasta', async () => {
  const u = await createUser(db, 'practice_plus@test.dev');
  await db.query(
    `insert into public.user_entitlements (user_id, entitlement, source, expires_at)
     values ($1, 'plus', 'manual', now() + interval '30 days')`,
    [u],
  );
  for (let i = 0; i < ENERGY.max + 2; i++) {
    const r = await practice(u);
    assert.equal(r.energy_left, null);
  }
});

test('anónimo no puede llamarla; la tabla no se lee desde la app', async () => {
  await assert.rejects(
    as(db, 'anon', null, () =>
      db.query('select public.consume_practice_energy($1)', [randomUUID()]),
    ),
    /permission denied/,
  );
  const u = await createUser(db, 'practice_rls@test.dev');
  await assert.rejects(
    as(db, 'authenticated', u, () => db.query('select * from public.practice_energy_charges')),
    /permission denied/,
  );
});
