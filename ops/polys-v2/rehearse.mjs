// Ensayo local (PGlite) del paquete completo sobre la base como producción (todas las migraciones del
// repo, sin las pendientes): prechequeo → aplicar → postchequeo → reaplicar (aborta) → humo → encender →
// apagar → rollback → todo como antes. No se conecta a ninguna base remota.
//
//   node --import tsx ops/polys-v2/rehearse.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const file = (f) => readFileSync(join(HERE, f), 'utf8');
const expected = JSON.parse(file('expected.json'));

const TESTER = '41ee39d6-cce1-404b-aef7-adbf93cb6cd9';
// Base = producción ANTES de la v2: sin estas dos migraciones.
process.env.POLYGO_TEST_EXCLUDE_MIGRATIONS =
  '20270119120000_polys_economy_v2.sql,20270119120100_polys_economy_metrics.sql';
const { createDb, createUser, as } = await import('../../supabase/tests/harness.mjs');
const db = await createDb({
  beforeMigrations: async (d) => {
    await d.exec(`
      alter table auth.users add column if not exists last_sign_in_at timestamptz;
      alter table auth.users add column if not exists raw_app_meta_data jsonb;
      alter table auth.users add column if not exists email_confirmed_at timestamptz;`);
    await d.query(`insert into auth.users (id, email) values ($1, 'tester@test.dev')`, [TESTER]);
  },
});
await db.exec(`create schema if not exists supabase_migrations;
  create table if not exists supabase_migrations.schema_migrations (version text primary key, statements text[], name text);`);
await db.query(
  `insert into public.profiles (id, public_code, username, onboarding_completed_at)
   values ($1, public.generate_public_code(), 'janotester', now()) on conflict do nothing`,
  [TESTER],
);
await db.query('insert into public.user_settings (user_id) values ($1) on conflict do nothing', [TESTER]);

const q = async (sql, p = []) => (await db.query(sql, p)).rows;
const out = {};
/** Corre un archivo con varias sentencias y devuelve los resultados de cada una. */
const execFile = async (f) => (await db.exec(file(f))).map((r) => r.rows);

// Datos previos (un usuario con saldo) para comprobar que aplicar no mueve nada.
const u = await createUser(db, 'rehearsal@test.dev');
await as(db, 'authenticated', u, () => db.query(`select public.sync_polys('UTC')`));
await as(db, 'authenticated', u, () => db.query(`select public.finish_tutorial()`));

// La base local queda IGUAL a producción: las funciones verificadas con su texto exacto de prod.
const prodMd5 = { ...expected.md5 };
for (const [fn, v] of Object.entries(expected.prod_verified ?? {})) {
  await db.exec(file(v.file));
  prodMd5[fn] = v.md5;
}

// 1. Prechequeo: huellas iguales a las de producción y nada nuevo todavía.
const pre = await execFile('precheck.sql');
const md5Rows = pre[1];
for (const r of md5Rows) assert.equal(r.md5, prodMd5[r.fn], `huella de ${r.fn}`);
assert.deepEqual(Object.values(pre[2][0]), [null, null, null, null, null, false]);
const snapshot = pre[6][0];
out.precheck = { md5: 'iguales a producción (6/6)', snapshot };

// 2. Aplicar las dos migraciones.
await execFile('apply-20270119120000.sql');
await execFile('apply-20270119120100.sql');

// 3. Postchequeo: todos los «ok» en true y la foto igual.
const post = await execFile('postcheck.sql');
const failed = post[0].filter((r) => r.ok !== true).map((r) => r.check_name);
assert.deepEqual(failed, [], `postchequeo: ${failed.join(', ')}`);
assert.deepEqual(post[1][0], snapshot);
out.postcheck = `${post[0].length}/${post[0].length} ok, foto igual`;

// 4. Reaplicar aborta (guardias) y no rompe nada.
for (const f of ['apply-20270119120000.sql', 'apply-20270119120100.sql']) {
  await assert.rejects(db.exec(file(f)), /guardia/);
  await db.exec('rollback');
}
out.reapply = 'las dos abortan por guardia';

// 5. Humo: todo true y el interruptor sigue apagado.
const smoke = await execFile('smoke.sql');
const smokeChecks = smoke.filter((rows) => rows[0] && 'check_name' in rows[0]).flat();
assert.ok(smokeChecks.length >= 7);
assert.deepEqual(smokeChecks.filter((r) => r.ok !== true), []);
assert.equal(smoke.at(-1)[0].still_off, true);
out.smoke = `${smokeChecks.length}/${smokeChecks.length} ok, interruptor apagado`;

// 6. Encender (próxima medianoche de Buenos Aires) y apagar.
const act = await execFile('activate.sql');
const when = act.find((r) => r[0] && 'v2_from' in r[0])[0];
assert.ok(new Date(when.v2_from) > new Date());
await assert.rejects(db.exec(file('activate.sql')), /guardia/);
await db.exec('rollback');
await execFile('deactivate.sql');
assert.equal((await q(`select v2_from from public.poly_economy_settings`))[0].v2_from, null);
out.activate = { v2_from: when.v2_from, buenos_aires: when.v2_from_buenos_aires };

// 7. Rollback completo: funciones como antes, sin objetos nuevos, historial limpio, saldos iguales.
await execFile('rollback.sql');
const after = await q(`select
  to_regclass('public.poly_economy_settings') settings,
  to_regprocedure('public.admin_economy(date, date, jsonb)') admin_economy,
  to_regprocedure('public.poly_award(uuid, text, integer, text, text, date)') poly_award,
  (select count(*)::int from supabase_migrations.schema_migrations where version like '2027011912%') hist`);
assert.deepEqual(after[0], { settings: null, admin_economy: null, poly_award: null, hist: 0 });
const md5After = {};
for (const fn of Object.keys(expected.md5)) {
  md5After[fn] = (await q(`select md5(pg_get_functiondef($1::regprocedure)) m`, [fn]))[0].m;
}
const restored = Object.keys(prodMd5).filter((fn) => md5After[fn] === prodMd5[fn]);
const differing = Object.keys(prodMd5).filter((fn) => md5After[fn] !== prodMd5[fn]);
assert.deepEqual(differing, [], "el rollback deja las funciones exactamente como en producción");
const snap2 = (await execFile('precheck.sql'))[6][0];
assert.deepEqual(snap2, snapshot);
// Funciona como v1 después del rollback.
const r = await as(db, 'authenticated', u, async () => (await db.query(`select public.sync_polys('UTC') r`)).rows[0].r);
assert.equal(r.daily, undefined);
out.rollback = { restored_identical: restored.length, differing_text: differing, snapshot: 'igual' };

console.log(JSON.stringify(out, null, 2));
