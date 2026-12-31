// Premios por nivel (20270412120000_level_rewards): espejo de shared/levelRewards.ts y entregas.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb, createUser, as, applySharedMirrorPending } from './harness.mjs';
import { COSMETICS } from '../../shared/cosmetics.ts';
import { LEVEL_ITEMS, levelReward } from '../../shared/levelRewards.ts';

let db;
let veteran;
const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
let n = 0;
async function player(level) {
  n += 1;
  const id = await createUser(db, `lvl${n}@test.dev`);
  await db.query(
    `update public.profiles set username = $2, onboarding_completed_at = now() where id = $1`,
    [id, `lvl${n}`],
  );
  await setLevel(id, level);
  return id;
}
const setLevel = (id, level) =>
  db.query(
    `insert into public.player_xp (user_id, level, initialized) values ($1, $2, true)
     on conflict (user_id) do update set level = excluded.level`,
    [id, level],
  );
const sync = (u) =>
  as(
    db,
    'authenticated',
    u,
    async () => (await db.query('select public.sync_level_rewards() as r')).rows[0].r,
  );
const polys = async (u) =>
  (
    await one(
      `select coalesce(sum(amount), 0)::int n from public.poly_transactions where user_id = $1 and reason = 'level_up'`,
      [u],
    )
  ).n;
const items = async (u) =>
  (
    await db.query(
      `select item_id from public.user_cosmetics where user_id = $1 and source = 'level' order by 1`,
      [u],
    )
  ).rows.map((r) => r.item_id);

before(async () => {
  db = await createDb();
  veteran = await player(16);
  await applySharedMirrorPending(db);
});

test('espejo: level_reward = levelReward, y cada premio existe en el catálogo', async () => {
  for (let l = 0; l <= 102; l++) {
    assert.deepEqual(
      (await one('select public.level_reward($1) as r', [l])).r,
      levelReward(l),
      `nivel ${l}`,
    );
  }
  const fromCatalog = COSMETICS.filter((c) => c.source === 'level')
    .map((c) => c.id)
    .sort();
  assert.deepEqual(Object.values(LEVEL_ITEMS).sort(), fromCatalog);
});

test('quien ya tenía nivel: marcos y fondos sí, Polys de niveles viejos no; lo nuevo se paga', async () => {
  assert.deepEqual(await items(veteran), ['bg_level_15', 'frame_level_10']);
  assert.deepEqual(await sync(veteran), { legacy_level: 16, granted: [] });
  assert.equal(await polys(veteran), 0);
  await setLevel(veteran, 17);
  assert.deepEqual(await sync(veteran), {
    legacy_level: 16,
    granted: [{ level: 17, polys: 20, energy: false, item: null }],
  });
  assert.equal(await polys(veteran), 20);
});

test('jugador nuevo: varios niveles juntos, una sola vez cada uno', async () => {
  const u = await player(10);
  const r = await sync(u);
  assert.equal(r.legacy_level, 1);
  assert.deepEqual(
    r.granted.map((g) => g.level),
    [2, 3, 4, 5, 6, 7, 8, 9, 10],
  );
  assert.equal(await polys(u), 9 * 20);
  assert.deepEqual(await items(u), ['frame_level_10']);
  assert.deepEqual((await sync(u)).granted, []);
  assert.equal(await polys(u), 180);
  await as(db, 'authenticated', u, () =>
    db.query(`select public.equip_cosmetic('frame', 'frame_level_10')`),
  );
});

test('energía: la llena además de los 20 Polys; con Plus, 20 Polys más', async () => {
  const u = await player(10);
  await sync(u);
  await db.query(
    `insert into public.user_energy (user_id, units, anchor_at) values ($1, 1, now())
     on conflict (user_id) do update set units = 1, anchor_at = now()`,
    [u],
  );
  await setLevel(u, 11);
  assert.deepEqual((await sync(u)).granted, [{ level: 11, polys: 20, energy: true, item: null }]);
  assert.equal((await one('select out_units n from public.energy_now($1, now())', [u])).n, 5);

  const p = await player(10);
  await sync(p);
  await db.query(
    `insert into public.user_entitlements (user_id, entitlement, source) values ($1, 'plus', 'manual')`,
    [p],
  );
  await setLevel(p, 11);
  assert.deepEqual((await sync(p)).granted, [{ level: 11, polys: 40, energy: false, item: null }]);
});

test('arriba del 100 no hay más premios; sin XP no falla', async () => {
  const u = await player(130);
  assert.equal((await sync(u)).granted.length, 99);
  assert.equal(await polys(u), 99 * 20);
  const fresh = await createUser(db, 'sinxp@test.dev');
  assert.deepEqual(await sync(fresh), { legacy_level: 1, granted: [] });
});

test('permisos: la app no escribe entregas ni ve las de otros, y no puede comprar ni ponerse lo ajeno', async () => {
  const u = await player(1);
  await assert.rejects(
    as(db, 'authenticated', u, () =>
      db.query(`insert into public.player_level_rewards (user_id, level) values ($1, 50)`, [u]),
    ),
    /permission denied/,
  );
  const rows = await as(
    db,
    'authenticated',
    u,
    async () => (await db.query('select * from public.player_level_rewards')).rows,
  );
  assert.equal(rows.length, 0);
  await assert.rejects(
    as(db, 'authenticated', u, () => db.query(`select public.buy_cosmetic('frame_level_50')`)),
    /item_not_for_sale/,
  );
  await assert.rejects(
    as(db, 'authenticated', u, () =>
      db.query(`select public.equip_cosmetic('frame', 'frame_level_50')`),
    ),
    /item_not_owned|locked/,
  );
  await assert.rejects(
    as(db, 'anon', null, () => db.query('select public.sync_level_rewards()')),
    /permission denied/,
  );
});

test('rollback: saca los premios y conserva los Polys', async () => {
  const before = await polys(veteran);
  await db.exec(
    readFileSync(
      new URL('../rollback/20270412120000_level_rewards.down.sql', import.meta.url),
      'utf8',
    ),
  );
  assert.equal(await polys(veteran), before);
  assert.equal(
    (await one(`select count(*)::int n from public.cosmetic_items where source = 'level'`)).n,
    0,
  );
});
