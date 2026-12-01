// Energía por video (migración 20270126120000_ad_energy_rewards.sql) en PGlite: lo que hace la Edge
// Function admob-ssv después de verificar la firma de Google (grant_ad_energy con service_role).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { createDb, createUser, as } from './harness.mjs';
import { AD_ENERGY } from '../../shared/admobSsv.ts';

let db;
const UNIT = 'ca-app-pub-6557649928705174/4446039596';

before(async () => {
  db = await createDb();
});

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
const grant = (user, tx = randomUUID()) =>
  as(
    db,
    'service_role',
    null,
    async () =>
      (await one('select public.grant_ad_energy($1, $2, $3, $4) as r', [user, tx, UNIT, 'energy']))
        .r,
  );
const energy = async (user) =>
  (await one('select out_units from public.energy_now($1, now())', [user])).out_units;
const setEnergy = (user, units) =>
  db.query(
    `insert into public.user_energy (user_id, units, anchor_at) values ($1, $2, now())
     on conflict (user_id) do update set units = excluded.units, anchor_at = excluded.anchor_at`,
    [user, units],
  );
const status = (user) =>
  as(
    db,
    'authenticated',
    user,
    async () => (await one('select public.get_ad_energy_status() as r')).r,
  );
const newUser = (tag) => createUser(db, `ad-${tag}-${Date.now()}-${Math.random()}@test.dev`);

test('ad_energy_config() replica shared/admobSsv.ts', async () => {
  const cfg = (await one('select public.ad_energy_config() as c')).c;
  assert.deepEqual(cfg, { daily_limit: AD_ENERGY.dailyLimit, units: AD_ENERGY.units });
});

test('un video suma 1 de energía; la misma transacción no suma dos veces', async () => {
  const user = await newUser('ok');
  await setEnergy(user, 2);
  const tx = randomUUID();
  const first = await grant(user, tx);
  assert.equal(first.status, 'granted');
  assert.equal(await energy(user), 3);
  assert.equal((await grant(user, tx)).status, 'duplicate');
  assert.equal(await energy(user), 3);
  assert.deepEqual(await status(user), { limit: 1000, used: 1, remaining: 999 });
});

test('con la energía llena no suma (y no gasta un video del día)', async () => {
  const user = await newUser('full');
  const r = await grant(user);
  assert.equal(r.status, 'full');
  assert.equal(await energy(user), 5);
  assert.deepEqual(await status(user), { limit: 1000, used: 0, remaining: 1000 });
});

test('sin límite diario práctico: todos los videos dan premio mientras falte energía', async () => {
  const user = await newUser('limit');
  await setEnergy(user, 0);
  for (let i = 0; i < 5; i++) assert.equal((await grant(user)).status, 'granted');
  assert.equal(await energy(user), 5);
  assert.equal((await grant(user)).status, 'full');
  await setEnergy(user, 0);
  assert.equal((await grant(user)).status, 'granted');
  assert.deepEqual(await status(user), { limit: 1000, used: 6, remaining: 994 });
});

test('Plus y «Sin publicidad» no reciben energía por video', async () => {
  for (const ent of ['plus', 'ad_free']) {
    const user = await newUser(ent);
    await setEnergy(user, 1);
    await db.query(
      `insert into public.user_entitlements (user_id, entitlement, source) values ($1, $2, 'manual')`,
      [user, ent],
    );
    assert.equal((await grant(user)).status, ent);
    assert.equal(
      (await one('select units from public.user_energy where user_id = $1', [user])).units,
      1,
    );
  }
});

test('la app no puede darse energía ni ver los videos de otros', async () => {
  const user = await newUser('app');
  await setEnergy(user, 1);
  await assert.rejects(
    as(db, 'authenticated', user, () =>
      db.query('select public.grant_ad_energy($1, $2, $3, $4)', [
        user,
        randomUUID(),
        UNIT,
        'energy',
      ]),
    ),
  );
  await assert.rejects(
    as(db, 'authenticated', user, () =>
      db.query(
        `insert into public.ad_rewards (transaction_id, user_id, placement, ad_unit, granted, reason)
         values ('x', $1, 'energy', 'u', true, 'granted')`,
        [user],
      ),
    ),
  );
  const other = await newUser('other');
  await setEnergy(other, 1);
  await grant(other);
  const visible = await as(
    db,
    'authenticated',
    user,
    async () => (await one('select count(*)::int n from public.ad_rewards')).n,
  );
  assert.equal(visible, 0);
});

test('una cuenta inexistente no recibe nada', async () => {
  await assert.rejects(grant(randomUUID()), /unknown_user/);
});
