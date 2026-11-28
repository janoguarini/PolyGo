// Ensayo local del archivo de aplicación (envoltorio + guardia) sobre la base sin la migración nueva.
import { readFileSync } from 'node:fs';
process.env.POLYGO_TEST_EXCLUDE_MIGRATIONS = '20270114120000_perf_safe_time_zone.sql';
const { createDb } = await import('../../supabase/tests/harness.mjs');
const db = await createDb();
await db.exec(`create schema if not exists supabase_migrations;
  create table if not exists supabase_migrations.schema_migrations (version text primary key, statements text[], name text);`);
const md5 = (await db.query(`select md5(pg_get_functiondef('public.safe_time_zone(text)'::regprocedure)) m`)).rows[0].m;
console.log('md5 local previo', md5);
await db.exec(readFileSync('ops/perf/apply-20270114120000.sql', 'utf8'));
const r = (await db.query(`select (select count(*) from public.time_zone_names)::int n, public.safe_time_zone('America/Argentina/Buenos_Aires') ok, public.safe_time_zone('nope') bad,
  (select count(*) from supabase_migrations.schema_migrations where version='20270114120000')::int hist`)).rows[0];
console.log(JSON.stringify(r));
try { await db.exec(readFileSync('ops/perf/apply-20270114120000.sql', 'utf8')); console.log('REAPLICAR: NO abortó (mal)'); }
catch (e) { console.log('reaplicar abortó (bien):', e.message); }
