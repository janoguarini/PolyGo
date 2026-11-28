// 20270114120000_perf_safe_time_zone + 20270115120000_safe_time_zone_fast_invalid: misma respuesta que la
// validación original (20261029021909) para toda entrada, sin recorrer pg_timezone_names nunca.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

import { createDb, as } from './harness.mjs';

let db;

before(async () => {
  db = await createDb();
  // Réplica exacta de la versión anterior, para comparar.
  await db.exec(`
    create function public._old_safe_time_zone(p_time_zone text) returns text language sql stable
    set search_path = '' as $$
      select coalesce((select name from pg_catalog.pg_timezone_names where name = p_time_zone limit 1), 'UTC');
    $$;
  `);
});

const INVALID = [
  null,
  '',
  ' ',
  'utc',
  'Utc',
  'america/argentina/buenos_aires',
  'America/Argentina/Buenos_Aires ',
  ' UTC',
  'Mars/Olympus',
  'America/',
  '/',
  'UTC+3',
  '+03',
  '-03:00',
  'EST5EDT,M3.2.0,M11.1.0',
  'GMT+0'.repeat(200),
  'x'.repeat(10_000),
  "x'; drop table x;--",
  'UTC' + String.fromCharCode(9),
  'America/Argentina/Buenos_Aires%',
  '%',
  '_',
  '../../etc/passwd',
  'Europe/Madrid' + String.fromCharCode(10) + 'America/New_York',
  '🌍',
];

test('equivale a la versión original para todas las zonas y entradas inválidas', async () => {
  const { rows } = await db.query(
    `
    with inputs as (select name as v from pg_catalog.pg_timezone_names union all select unnest($1::text[]))
    select count(*)::int n,
           count(*) filter (where public.safe_time_zone(v) is distinct from public._old_safe_time_zone(v))::int diff
    from inputs`,
    [INVALID],
  );
  assert.ok(rows[0].n > 500, `zonas cargadas: ${rows[0].n}`);
  assert.equal(rows[0].diff, 0);
});

test('la copia tiene todas las zonas del servidor', async () => {
  const { rows } = await db.query(`
    select (select count(*) from pg_catalog.pg_timezone_names)::int src,
           (select count(*) from public.time_zone_names)::int copy,
           (select count(*) from pg_catalog.pg_timezone_names p
             where not exists (select 1 from public.time_zone_names t where t.name = p.name))::int missing`);
  assert.equal(rows[0].missing, 0);
  assert.equal(rows[0].src, rows[0].copy);
});

test('la API sólo puede leer la copia', async () => {
  const read = await as(
    db,
    'authenticated',
    null,
    async () =>
      (await db.query(`select public.safe_time_zone('America/Argentina/Buenos_Aires') r`)).rows[0]
        .r,
  );
  assert.equal(read, 'America/Argentina/Buenos_Aires');
  await assert.rejects(
    as(db, 'authenticated', null, () =>
      db.query(`insert into public.time_zone_names values ('Fake/Zone')`),
    ),
  );
  await assert.rejects(as(db, 'anon', null, () => db.query(`delete from public.time_zone_names`)));
});

test('camino feliz mucho más rápido que la versión original', async () => {
  const time = async (fn) => {
    const t0 = performance.now();
    for (let i = 0; i < 20; i++)
      await db.query(`select public.${fn}('America/Argentina/Buenos_Aires')`);
    return (performance.now() - t0) / 20;
  };
  const oldMs = await time('_old_safe_time_zone');
  const newMs = await time('safe_time_zone');
  console.log(
    `safe_time_zone: original ${oldMs.toFixed(2)} ms/llamada, nueva ${newMs.toFixed(2)} ms/llamada`,
  );
  assert.ok(newMs < oldMs, `nueva ${newMs} >= original ${oldMs}`);
});

test('nunca toca pg_timezone_names: una entrada inválida cuesta lo mismo que una válida', async () => {
  const time = async (fn, arg) => {
    const t0 = performance.now();
    for (let i = 0; i < 20; i++) await db.query(`select public.${fn}($1)`, [arg]);
    return (performance.now() - t0) / 20;
  };
  const oldBad = await time('_old_safe_time_zone', 'Mars/Olympus');
  const newBad = await time('safe_time_zone', 'Mars/Olympus');
  const newOk = await time('safe_time_zone', 'America/Argentina/Buenos_Aires');
  console.log(
    `entrada inválida: original ${oldBad.toFixed(2)} ms, nueva ${newBad.toFixed(2)} ms (válida ${newOk.toFixed(2)} ms)`,
  );
  assert.ok(newBad * 5 < oldBad, `nueva ${newBad} vs original ${oldBad}`);
  const def = (
    await db.query(`select pg_get_functiondef('public.safe_time_zone(text)'::regprocedure) d`)
  ).rows[0].d;
  assert.doesNotMatch(def, /pg_timezone_names/);
});

test('refresh_time_zone_names resincroniza en los dos sentidos y es idempotente', async () => {
  // Simula una actualización de tzdata: una zona que ya no existe y otra que falta en la copia.
  await db.exec(`insert into public.time_zone_names values ('Fake/Removed_Zone')`);
  await db.exec(`delete from public.time_zone_names where name = 'America/Argentina/Buenos_Aires'`);
  assert.equal(
    (await db.query(`select public.safe_time_zone('Fake/Removed_Zone') r`)).rows[0].r,
    'Fake/Removed_Zone',
  );
  assert.equal(
    (await db.query(`select public.safe_time_zone('America/Argentina/Buenos_Aires') r`)).rows[0].r,
    'UTC',
  );

  const r1 = (await db.query(`select * from public.refresh_time_zone_names()`)).rows[0];
  assert.deepEqual(r1, { added: 1, removed: 1 });
  assert.equal(
    (await db.query(`select public.safe_time_zone('Fake/Removed_Zone') r`)).rows[0].r,
    'UTC',
  );
  assert.equal(
    (await db.query(`select public.safe_time_zone('America/Argentina/Buenos_Aires') r`)).rows[0].r,
    'America/Argentina/Buenos_Aires',
  );
  const r2 = (await db.query(`select * from public.refresh_time_zone_names()`)).rows[0];
  assert.deepEqual(r2, { added: 0, removed: 0 });
});

test('sólo service_role puede resincronizar', async () => {
  for (const role of ['anon', 'authenticated']) {
    await assert.rejects(
      as(db, role, null, () => db.query(`select * from public.refresh_time_zone_names()`)),
      /permission denied/,
    );
  }
  const r = await as(
    db,
    'service_role',
    null,
    async () => (await db.query(`select * from public.refresh_time_zone_names()`)).rows[0],
  );
  assert.deepEqual(r, { added: 0, removed: 0 });
});
