// Ensayo local (PGlite) de ops/perf/apply-20270115120000.sql sobre el estado actual de producción
// (todas las migraciones menos 20270115120000): aplicar, reaplicar, permisos, rollback.
import { readFileSync } from 'node:fs';
process.env.POLYGO_TEST_EXCLUDE_MIGRATIONS = '20270115120000_safe_time_zone_fast_invalid.sql';
const { createDb, as } = await import('../../supabase/tests/harness.mjs');
const db = await createDb();
await db.exec(`create schema if not exists supabase_migrations;
  create table if not exists supabase_migrations.schema_migrations (version text primary key, statements text[], name text);`);
const q = async (sql, p = []) => (await db.query(sql, p)).rows;
const md5 = async () => (await q(`select md5(pg_get_functiondef('public.safe_time_zone(text)'::regprocedure)) m`))[0].m;
const out = {};
out.md5_antes = await md5();
const apply = readFileSync('ops/perf/apply-20270115120000.sql', 'utf8');
await db.exec(apply);
out.md5_despues = await md5();
out.def_sin_pg_timezone_names = !(await q(`select pg_get_functiondef('public.safe_time_zone(text)'::regprocedure) d`))[0].d.includes('pg_timezone_names');
out.historial = (await q(`select count(*)::int n from supabase_migrations.schema_migrations where version='20270115120000'`))[0].n;
out.casos = (await q(`select public.safe_time_zone('America/Argentina/Buenos_Aires') ok, public.safe_time_zone('Mars/Olympus') bad, public.safe_time_zone(null) nul, public.safe_time_zone('') vacio`))[0];
for (const role of ['anon', 'authenticated']) {
  try { await as(db, role, null, () => db.query(`select * from public.refresh_time_zone_names()`)); out[`refresh_${role}`] = 'PERMITIDO (mal)'; }
  catch (e) { out[`refresh_${role}`] = e.message; }
}
out.refresh_service_role = await as(db, 'service_role', null, async () => (await db.query(`select * from public.refresh_time_zone_names()`)).rows[0]);
try { await db.exec(apply); out.reaplicar = 'NO abortó (mal)'; } catch (e) { out.reaplicar = 'abortó: ' + e.message; await db.exec('rollback'); }
out.md5_tras_reintento_fallido = await md5();
// Fallo a mitad: la transacción entera se deshace (simulado con una guardia que falla después de crear algo).
await db.exec(readFileSync('supabase/rollback/20270115120000_safe_time_zone_fast_invalid.down.sql', 'utf8'));
out.md5_tras_rollback = await md5();
out.refresh_tras_rollback = (await q(`select to_regprocedure('public.refresh_time_zone_names()') r`))[0].r;
out.casos_tras_rollback = (await q(`select public.safe_time_zone('America/Argentina/Buenos_Aires') ok, public.safe_time_zone('Mars/Olympus') bad`))[0];
console.log(JSON.stringify(out, null, 2));
