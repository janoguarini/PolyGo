// Ensayo local (PGlite): aplicar el paquete, postchequeo, reaplicar aborta. node --import tsx ops/poly-iap/rehearse.mjs
import { readFileSync } from 'node:fs';
// La migración ya está en supabase/migrations/: se excluye para partir del estado previo (el de producción).
process.env.POLYGO_TEST_EXCLUDE_MIGRATIONS = '20270120130000_poly_iap.sql';
const { createDb } = await import('../../supabase/tests/harness.mjs');

const db = await createDb();
await db.exec(`create schema supabase_migrations;
  create table supabase_migrations.schema_migrations (version text primary key, name text);`);
const apply = readFileSync('ops/poly-iap/apply-20270120130000.sql', 'utf8');
await db.exec(apply);
const { rows } = await db.query(readFileSync('ops/poly-iap/postcheck.sql', 'utf8'));
for (const r of rows) console.log(r.ok ? 'OK ' : 'MAL', r.check_name);
try {
  await db.exec(apply);
  console.log('MAL reaplicar no abortó');
} catch (e) {
  console.log('OK  reaplicar aborta:', e.message.split('\n')[0]);
  await db.exec('rollback');
}
console.log(rows.every((r) => r.ok) ? `POSTCHEQUEO ${rows.length}/${rows.length}` : 'POSTCHEQUEO CON FALLAS');
