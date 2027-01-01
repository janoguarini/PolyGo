// Tienda, colección 4 (supabase/pending/20270511120000_shop_collection_4.sql).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb, createUser, as, applySharedMirrorPending } from './harness.mjs';
import { COSMETICS } from '../../shared/cosmetics.ts';

const sql = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const UP = sql('pending/20270511120000_shop_collection_4.sql');
const DOWN = sql('rollback/20270511120000_shop_collection_4.down.sql');
const PRICES = {
  'skin-footballer': 250,
  'skin-dj': 500,
  'skin-arctic': 500,
  'skin-pirate': 850,
  'skin-viking': 850,
  'skin-cosmonaut': 850,
  'skin-pharaoh': 1300,
  'skin-phoenix': 2000,
  frame_sakura: 400,
  frame_tide: 700,
  frame_flames: 1300,
  bg_beach: 200,
  bg_underwater_city: 650,
  bg_sky_castle: 1300,
};

let db;
let user;
before(async () => {
  db = await createDb();
  await applySharedMirrorPending(db);
  user = await createUser(db, 'col4@test.dev');
  await db.query(
    `update public.profiles set username = 'col4', onboarding_completed_at = now(), avatar_id = 'skin-classic' where id = $1`,
    [user],
  );
  await db.query(
    `insert into public.poly_wallets (user_id, balance, initialized) values ($1, 20000, true)
     on conflict (user_id) do update set balance = excluded.balance`,
    [user],
  );
});

const one = async (q, params = []) => (await db.query(q, params)).rows[0];
const buy = (id, who = user) =>
  as(
    db,
    'authenticated',
    who,
    async () => (await db.query('select public.buy_cosmetic($1) as r', [id])).rows[0].r,
  );
const balance = async () =>
  (await one('select balance from public.poly_wallets where user_id = $1', [user])).balance;

test('los precios aprobados, iguales en la app y en la base', async () => {
  for (const [id, price] of Object.entries(PRICES)) {
    assert.equal(COSMETICS.find((c) => c.id === id)?.price, price, id);
    assert.equal(
      (await one('select price from public.cosmetic_items where id = $1', [id])).price,
      price,
      id,
    );
  }
});

test('la app puede preguntar qué se vende', async () => {
  const { rows } = await as(db, 'authenticated', user, () =>
    db.query(
      `select id from public.cosmetic_items where is_available and not is_retired and price is not null`,
    ),
  );
  const ids = rows.map((r) => r.id);
  for (const id of Object.keys(PRICES)) assert.ok(ids.includes(id), id);
});

test('cada uno se compra una vez a su precio y queda puesto', async () => {
  for (const [id, price] of Object.entries(PRICES)) {
    const before = await balance();
    assert.equal((await buy(id)).equipped, true, id);
    assert.equal(await balance(), before - price, id);
    await assert.rejects(buy(id), /item_owned/);
  }
  assert.deepEqual(
    await one('select avatar_id, frame_id, background_id from public.profiles where id = $1', [
      user,
    ]),
    { avatar_id: 'skin-phoenix', frame_id: 'frame_flames', background_id: 'bg_sky_castle' },
  );
});

test('volver atrás conserva lo comprado y deja de venderlo; aplicar de nuevo lo repone', async () => {
  const total = async () => (await one('select count(*)::int as n from public.cosmetic_items')).n;
  const all = await total();
  // Nadie tiene el DJ; otra persona lo compra después de reponerlo.
  await db.query(`delete from public.user_cosmetics where item_id = 'skin-dj'`);
  const other = await createUser(db, 'col4b@test.dev');
  await db.query(
    `update public.profiles set username = 'col4b', onboarding_completed_at = now(), avatar_id = 'skin-classic' where id = $1`,
    [other],
  );
  await db.query(
    `insert into public.poly_wallets (user_id, balance, initialized) values ($1, 500, true)
     on conflict (user_id) do update set balance = excluded.balance`,
    [other],
  );
  const before = await balance();
  await db.exec(DOWN);
  assert.equal(await total(), all - 1, 'sólo se borra lo que nadie tiene');
  const worn = await one('select avatar_id, frame_id from public.profiles where id = $1', [user]);
  assert.deepEqual(worn, { avatar_id: 'skin-phoenix', frame_id: 'frame_flames' });
  await assert.rejects(buy('skin-dj', other));
  await db.exec(UP);
  await db.exec(UP);
  assert.equal(await total(), all);
  assert.equal(await balance(), before);
  assert.equal((await buy('skin-dj', other)).equipped, true);
});
