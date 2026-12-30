// Energía de regalo cuando no hay video (20270429120000_ad_gift.sql).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { createDb, createUser, as } from './harness.mjs';
import { LIVE_FILES, readMigration, readRollback } from './coachHelpers.mjs';

const FILE = '20270429120000_ad_gift.sql';
const TZ = 'America/Argentina/Buenos_Aires';
let db;
/** Funciones, tablas, columnas, índices y permisos: para comparar antes y después de deshacer. */
const shape = async () =>
  (
    await db.query(`
      select 'f' as k, p.oid::regprocedure::text as n, pg_get_functiondef(p.oid) || coalesce(p.proacl::text, '') as d
        from pg_proc p where p.pronamespace = 'public'::regnamespace and p.prokind = 'f'
      union all
      select 'c', c.oid::regclass::text || '.' || a.attname, format_type(a.atttypid, a.atttypmod) || coalesce(c.relacl::text, '')
        from pg_class c join pg_attribute a on a.attrelid = c.oid and a.attnum > 0 and not a.attisdropped
       where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'i')
      order by 1, 2`)
  ).rows;

before(async () => {
  db = await createDb();
  for (const file of LIVE_FILES) await db.exec(readMigration(file));
  const clean = await shape();
  await db.exec(readMigration(FILE));
  const applied = await shape();
  await db.exec(readRollback(FILE));
  assert.deepEqual(await shape(), clean, 'deshacer deja la base igual que antes');
  await db.exec(readMigration(FILE));
  await db.exec(readMigration(FILE));
  assert.deepEqual(await shape(), applied, 'volver a aplicar da lo mismo');
});

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
const mode = (m) =>
  db.query(`update public.feature_switches set mode = $1 where key = 'ad_gift'`, [m]);
const user = async (units = 1) => {
  const id = await createUser(db, `gift-${randomUUID()}@test.dev`);
  if (units !== null)
    await db.query(
      `insert into public.user_energy (user_id, units, anchor_at) values ($1, $2, now())`,
      [id, units],
    );
  return id;
};
const app = (id, sql, params) =>
  as(db, 'authenticated', id, async () => (await one(sql, params)).r);
const start = (id, tz = TZ) => app(id, 'select public.start_ad_gift($1) as r', [tz]);
const claim = (id, ticket, cause = 'googleMobileAds/internal-error', tz = TZ) =>
  app(id, 'select public.claim_ad_gift($1, $2, $3) as r', [ticket, cause, tz]);
const energy = async (id) =>
  (await one('select out_units as n from public.energy_now($1, now())', [id])).n;

test('sale apagado; con testers, sólo los probadores del Coach', async () => {
  const [a, b] = [await user(), await user()];
  assert.deepEqual(await start(a), { status: 'off' });
  await mode('testers');
  await db.query('insert into public.coach_testers (user_id) values ($1)', [a]);
  assert.equal((await start(a)).status, 'ready');
  assert.deepEqual(await start(b), { status: 'off' });
  // Un ticket pedido antes de apagarlo ya no sirve.
  const { ticket } = await start(a);
  await mode('off');
  assert.equal((await claim(a, ticket)).status, 'off');
  assert.equal(await energy(a), 1);
  await mode('on');
});

test('un regalo por día y por cuenta; no cuenta como video visto', async () => {
  const a = await user(2);
  const { ticket } = await start(a);
  assert.deepEqual(await claim(a, ticket), { status: 'granted', energy: 3 });
  assert.equal((await claim(a, ticket)).status, 'used');
  assert.equal((await start(a)).status, 'used');
  // Cambiar la zona horaria hacia atrás no da otro.
  assert.equal((await start(a, 'Pacific/Pago_Pago')).status, 'used');
  assert.equal(
    (await one('select count(*)::int n from public.ad_rewards where user_id = $1', [a])).n,
    0,
  );
  assert.equal(
    (await one('select count(*)::int n from public.ad_watch_tickets where user_id = $1', [a])).n,
    0,
  );
  assert.equal(
    (await one('select cause from public.ad_gifts where user_id = $1', [a])).cause,
    'googleMobileAds/internal-error',
  );
  // Al otro día, otra vez.
  await db.query('update public.ad_gifts set gift_day = gift_day - 1 where user_id = $1', [a]);
  assert.equal((await start(a)).status, 'ready');
});

test('dos toques a la vez dan una sola', async () => {
  const a = await user(1);
  const { ticket } = await start(a);
  const got = await Promise.all([claim(a, ticket), claim(a, ticket)]);
  assert.deepEqual(got.map((r) => r.status).sort(), ['granted', 'used']);
  assert.equal(await energy(a), 2);
  // Aunque el candado fallara, la base no guarda dos regalos del mismo día.
  await assert.rejects(
    db.query(
      `insert into public.ad_gifts (user_id, gift_day) select user_id, gift_day from public.ad_gifts where user_id = $1`,
      [a],
    ),
    /ad_gifts_one_per_day/,
  );
});

test('sin Plus, sin «Sin publicidad» y con la energía por debajo del máximo', async () => {
  for (const ent of ['plus', 'ad_free']) {
    const a = await user(1);
    const { ticket } = await start(a);
    await db.query(
      `insert into public.user_entitlements (user_id, entitlement, source) values ($1, $2, 'manual')`,
      [a, ent],
    );
    assert.equal((await start(a)).status, ent);
    assert.equal((await claim(a, ticket)).status, ent);
  }
  assert.equal((await start(await user(5))).status, 'full');
  assert.equal((await start(await user(null))).status, 'full');
  const b = await user(4);
  const { ticket } = await start(b);
  await db.query('update public.user_energy set units = 5 where user_id = $1', [b]);
  assert.equal((await claim(b, ticket)).status, 'full');
  assert.equal(await energy(b), 5);
});

test('ticket ajeno, inventado, vencido o sin sesión: nada', async () => {
  const [a, b] = [await user(), await user()];
  const { ticket } = await start(a);
  assert.equal((await claim(b, ticket)).status, 'invalid');
  assert.equal((await claim(a, randomUUID())).status, 'invalid');
  await db.query(
    `update public.ad_gifts set created_at = now() - interval '61 minutes' where id = $1`,
    [ticket],
  );
  assert.equal((await claim(a, ticket)).status, 'invalid');
  assert.equal(await energy(a), 1);
  await assert.rejects(
    as(db, 'anon', null, () => db.query('select public.start_ad_gift()')),
    /permission denied/,
  );
  for (const sql of [
    'select * from public.ad_gifts',
    'select * from public.feature_switches',
    `select public.add_energy_units('${a}', 1)`,
    `select public.feature_on('ad_gift', '${a}')`,
  ])
    await assert.rejects(
      as(db, 'authenticated', a, () => db.query(sql)),
      /permission denied/,
    );
});

test('el regalo no toca los videos: ni los empareja con Google ni frena la cuenta', async () => {
  const a = await user(0);
  const { ticket } = await start(a);
  assert.equal((await claim(a, ticket)).status, 'granted');
  // Un aviso de Google después del regalo suma como siempre: no lo toma por «ya canjeado».
  const google = await as(
    db,
    'service_role',
    null,
    async () =>
      (await one(`select public.grant_ad_energy($1, $2, 'unit', 'energy') as r`, [a, randomUUID()]))
        .r,
  );
  assert.deepEqual(google, { status: 'granted', energy: 2 });
  // Y un video visto con la app también.
  const watch = await app(a, 'select public.start_ad_watch() as r', []);
  await db.query(
    `update public.ad_watch_tickets set created_at = now() - interval '30 seconds' where id = $1`,
    [watch],
  );
  assert.equal((await app(a, 'select public.claim_ad_energy($1) as r', [watch])).status, 'granted');
});
