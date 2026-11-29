// Compra de Polys con dinero real (supabase/pending/20270120130000_poly_iap.sql).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { createDb, createUser, as } from './harness.mjs';
import { POLY_PACKS } from '../../shared/polyPacks.ts';

const PENDING = join(dirname(fileURLToPath(import.meta.url)), '..', 'pending', '20270120130000_poly_iap.sql');

let db;
before(async () => {
  db = await createDb();
  await db.exec(readFileSync(PENDING, 'utf8'));
});

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
/** Como la Edge Function plus-store: rol service_role. */
const credit = (user, purchases) =>
  as(db, 'service_role', null, async () =>
    (await db.query(`select public.store_credit_poly_purchases($1, $2::jsonb) as r`, [user, JSON.stringify(purchases)])).rows[0].r,
  );
const balance = async (u) =>
  (await one(`select coalesce(max(balance), 0) as b from public.poly_wallets where user_id = $1`, [u])).b;
const buy = (id, product, store = 'app_store') => ({ id, product_id: product, source: store });

test('poly_iap_packs replica shared/polyPacks.ts', async () => {
  const { p } = await one('select public.poly_iap_packs() as p');
  assert.deepEqual(p, JSON.parse(JSON.stringify(POLY_PACKS)));
});

test('acredita lo del pack (la base decide la cantidad) y deja el registro', async () => {
  const u = await createUser(db, 'iap1@test.dev');
  const r = await credit(u, [buy('t1', 'polygo_polys_1150')]);
  assert.equal(r.polys, 1150);
  assert.equal(r.balance, 1150);
  assert.equal(await balance(u), 1150);
  const row = await one(`select amount, ref, bucket from public.poly_transactions where user_id = $1 and reason = 'iap'`, [u]);
  assert.deepEqual(row, { amount: 1150, ref: 'rc:t1', bucket: null });
});

test('el mismo pack comprado dos veces paga dos veces; la misma compra repetida, una', async () => {
  const u = await createUser(db, 'iap2@test.dev');
  await credit(u, [buy('t2a', 'polygo_polys_650'), buy('t2b', 'polygo_polys_650')]);
  assert.equal(await balance(u), 1300);
  // Reintento de la app, webhook duplicado y la misma lista otra vez: nada nuevo.
  const again = await credit(u, [buy('t2a', 'polygo_polys_650'), buy('t2b', 'polygo_polys_650')]);
  assert.equal(again.polys, 0);
  assert.deepEqual(again.credited, []);
  assert.equal(await balance(u), 1300);
});

test('una compra transferida a otra cuenta (restaurar) no se paga otra vez', async () => {
  const a = await createUser(db, 'iap3a@test.dev');
  const b = await createUser(db, 'iap3b@test.dev');
  await credit(a, [buy('t3', 'polygo_polys_200')]);
  const r = await credit(b, [buy('t3', 'polygo_polys_200')]);
  assert.equal(r.polys, 0);
  assert.equal(await balance(b), 0);
  assert.equal(await balance(a), 200);
});

test('ignora tiendas ajenas, productos desconocidos e ids raros', async () => {
  const u = await createUser(db, 'iap4@test.dev');
  const r = await credit(u, [
    buy('t4a', 'polygo_polys_5000', 'stripe'),
    buy('t4b', 'polygo_polys_99999'),
    buy("t4c'; drop table x;--", 'polygo_polys_200'),
    { id: 't4d', product_id: 'polygo_polys_200' },
    buy('t4e', 'polygo_polys_200', 'play_store'),
  ]);
  assert.equal(r.polys, 200);
  assert.equal(await balance(u), 200);
});

test('la app no puede acreditar compras ni ver la función', async () => {
  const u = await createUser(db, 'iap5@test.dev');
  await assert.rejects(
    as(db, 'authenticated', u, () =>
      db.query(`select public.store_credit_poly_purchases($1, '[{"id":"x","product_id":"polygo_polys_5000","source":"app_store"}]'::jsonb)`, [u]),
    ),
    /permission denied/,
  );
  assert.equal(await balance(u), 0);
});

test('fuera de la economía diaria: no cuenta en los topes 50 / 50 / 50', async () => {
  const u = await createUser(db, 'iap6@test.dev');
  await credit(u, [buy('t6', 'polygo_polys_2400')]);
  const { n } = await one(`select count(*)::int as n from public.poly_daily_earnings where user_id = $1`, [u]);
  assert.equal(n, 0);
  assert.equal(await balance(u), 2400);
});
