// Ensayo local (PGlite) del paquete: base como producción (todas las migraciones), aplicar, postchequeo,
// reaplicar aborta, rollback. node --import tsx ops/catalog-c3/rehearse.mjs
import { readFileSync } from 'node:fs';
// La migración ya está en supabase/migrations/: se excluye para partir del estado previo (el de producción).
process.env.POLYGO_TEST_EXCLUDE_MIGRATIONS = '20270121120000_catalog_rewards.sql';
const { createDb } = await import('../../supabase/tests/harness.mjs');

const db = await createDb();
await db.exec(`create schema supabase_migrations;
  create table supabase_migrations.schema_migrations (version text primary key, name text);
`);
// La base de pruebas tiene una sola temporada (la de las migraciones); producción: «Temporada Beta» id 1.
const { rows: seasons } = await db.query('select id, name from public.seasons order by id');
console.log('temporadas locales:', JSON.stringify(seasons));
if (seasons.length === 1 && seasons[0].name !== 'Temporada Beta')
  await db.query(`update public.seasons set name = 'Temporada Beta' where id = $1`, [seasons[0].id]);
const apply = readFileSync('ops/catalog-c3/apply-20270121120000.sql', 'utf8');
await db.exec(apply);
const { rows } = await db.query(readFileSync('ops/catalog-c3/postcheck.sql', 'utf8'));
for (const r of rows) console.log(r.ok ? 'OK ' : 'MAL', r.check_name, r.detalle);
const ok = rows.every((r) => r.ok);
try {
  await db.exec(apply);
  console.log('MAL reaplicar no abortó');
} catch (e) {
  console.log('OK  reaplicar aborta:', e.message.split('\n')[0]);
  await db.exec('rollback');
}
await db.exec(readFileSync('supabase/rollback/20270121120000_catalog_rewards.down.sql', 'utf8'));
const { rows: after } = await db.query(`select count(*)::int c from public.cosmetic_items where is_available and position between 37 and 46`);
console.log(after[0].c === 0 ? 'OK ' : 'MAL', 'rollback apaga lo nuevo');
console.log(ok ? `POSTCHEQUEO ${rows.length}/${rows.length}` : 'POSTCHEQUEO CON FALLAS');
