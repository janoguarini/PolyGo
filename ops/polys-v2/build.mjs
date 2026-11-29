// Arma los archivos de aplicación y rollback de la economía de Polys v2 a partir de las migraciones
// pendientes (así nunca se desincronizan). Calcula en una base local con TODAS las migraciones del
// repo (= producción esperada, sin las pendientes) la huella de cada función que se reemplaza; los
// archivos de aplicación abortan si la de producción es distinta.
//
//   node --import tsx ops/polys-v2/build.mjs
//
// No se conecta a ninguna base remota.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8').split(String.fromCharCode(13)).join('');

const V2 = '20270119120000';
const METRICS = '20270119120100';
const v2Sql = read(`supabase/migrations/${V2}_polys_economy_v2.sql`);
const metricsSql = read(`supabase/migrations/${METRICS}_polys_economy_metrics.sql`);
const downSql = read(`supabase/rollback/${V2}_polys_economy_v2.down.sql`);

/** Funciones que la v2 reemplaza (create or replace): su huella en producción tiene que ser ésta. */
export const REPLACED = [
  'public.poly_credit(uuid, integer, text, text)',
  'public.sync_polys(text)',
  'public.get_daily_missions(text)',
  'public.claim_mission_reward(text)',
  'public.get_friend_daily_missions(text)',
  'public.claim_friend_daily_mission(text, text)',
];

/**
 * Huellas verificadas en producción que difieren del repo sólo en algo inocuo. Cada una con su prueba:
 * el texto exacto de producción en este directorio (lo restaura rollback.sql).
 */
export const PROD_VERIFIED = {
  'public.sync_polys(text)': {
    md5: '4ed2dee19dd5202d2519d8187860ad1d',
    file: 'prod-sync_polys.sql',
    note: 'prechequeo 2026-11-29: igual al repo salvo el comentario «El bloqueo serializa…»',
  },
};

// Base de referencia = producción ANTES de la v2: sin estas dos migraciones.
process.env.POLYGO_TEST_EXCLUDE_MIGRATIONS = `${V2}_polys_economy_v2.sql,${METRICS}_polys_economy_metrics.sql`;
const { createDb } = await import('../../supabase/tests/harness.mjs');
const db = await createDb();
const md5 = {};
for (const fn of REPLACED) {
  md5[fn] = (await db.query(`select md5(pg_get_functiondef($1::regprocedure)) m`, [fn])).rows[0].m;
}
// El texto de producción guardado tiene que reproducir su huella.
for (const [fn, v] of Object.entries(PROD_VERIFIED)) {
  await db.exec(readFileSync(join(HERE, v.file), 'utf8'));
  const got = (await db.query(`select md5(pg_get_functiondef($1::regprocedure)) m`, [fn])).rows[0].m;
  if (got !== v.md5) throw new Error(`${v.file} no reproduce la huella de producción (${got})`);
}
/** Huellas aceptadas por la guardia: la del repo y, si la hay, la verificada en producción. */
const allowed = Object.fromEntries(
  REPLACED.map((fn) => [fn, [md5[fn], ...(PROD_VERIFIED[fn] ? [PROD_VERIFIED[fn].md5] : [])]]),
);
const reasons = (
  await db.query(
    `select pg_get_constraintdef(oid) d from pg_constraint where conname = 'poly_transactions_reason_check'`,
  )
).rows[0].d;
const reasonCount = (reasons.match(/'[a-z_]+'::text/g) ?? reasons.match(/\{([a-z_,]+)\}/)[1].split(',')).length;
await db.close();

const guardMd5 = REPLACED.map(
  (fn) =>
    `  if md5(pg_get_functiondef('${fn}'::regprocedure)) not in (${allowed[fn].map((m) => `'${m}'`).join(', ')}) then\n` +
    `    raise exception 'guardia: ${fn} cambió (no es la del repo ni la verificada): revisar antes de aplicar';\n  end if;`,
).join('\n');

const stripTx = (sql) => sql.replace(/^begin;\s*$/m, '').replace(/^commit;\s*$/m, '');

/** En el rollback, las funciones verificadas vuelven al texto EXACTO de producción. */
function withProdTexts(sql) {
  let out = sql;
  for (const [fn, v] of Object.entries(PROD_VERIFIED)) {
    const name = fn.slice('public.'.length, fn.indexOf('('));
    const start = out.indexOf(`create or replace function public.${name}(`);
    const end = out.indexOf('\n$$;', start);
    if (start < 0 || end < 0) throw new Error(`rollback: no encontré ${fn}`);
    const prodText = readFileSync(join(HERE, v.file), 'utf8')
      .split('\n')
      .filter((l) => !l.startsWith('-- '))
      .join('\n')
      .trim();
    out = out.slice(0, start) + `-- ${v.note}\n${prodText}` + out.slice(end + '\n$$;'.length);
  }
  return out;
}

const applyV2 = `-- Aplicación en producción de ${V2}_polys_economy_v2 (guardia + migración + historial).
-- GENERADO por ops/polys-v2/build.mjs: no editar a mano. Ver ops/polys-v2/README.md.
-- Deja la economía v2 APAGADA (poly_economy_settings.v2_from = null): nadie nota el cambio.
begin;
do $guard$ begin
${guardMd5}
  if to_regclass('public.poly_economy_settings') is not null or to_regclass('public.poly_daily_earnings') is not null then
    raise exception 'guardia: la v2 ya está (al menos en parte) aplicada';
  end if;
  if exists (select 1 from information_schema.columns
             where table_schema = 'public' and table_name = 'poly_transactions' and column_name in ('bucket', 'day', 'requested')) then
    raise exception 'guardia: poly_transactions ya tiene columnas de la v2';
  end if;
  if (select count(*) from regexp_matches(pg_get_constraintdef((select oid from pg_constraint where conname = 'poly_transactions_reason_check')), '''[a-z_]+''::text', 'g')) <> ${reasonCount}
     and (select cardinality(string_to_array((regexp_match(pg_get_constraintdef((select oid from pg_constraint where conname = 'poly_transactions_reason_check')), '\\{([a-z_,]+)\\}'))[1], ','))) <> ${reasonCount} then
    raise exception 'guardia: el check de motivos de Polys no tiene los ${reasonCount} motivos esperados';
  end if;
  if exists (select 1 from supabase_migrations.schema_migrations where version = '${V2}') then
    raise exception 'guardia: versión ${V2} ya registrada';
  end if;
  if to_regprocedure('public.friend_challenge_progress(uuid, text, timestamptz)') is null
     or to_regprocedure('public.local_day_start(text)') is null
     or to_regprocedure('public.safe_time_zone(text)') is null then
    raise exception 'guardia: falta una función de la que depende la v2';
  end if;
end $guard$;

${v2Sql.trim()}

insert into supabase_migrations.schema_migrations (version, name) values ('${V2}', 'polys_economy_v2');
commit;
`;

const applyMetrics = `-- Aplicación en producción de ${METRICS}_polys_economy_metrics (guardia + migración + historial).
-- GENERADO por ops/polys-v2/build.mjs: no editar a mano. Requiere ${V2} aplicada.
begin;
do $guard$ begin
  if not exists (select 1 from supabase_migrations.schema_migrations where version = '${V2}')
     or to_regprocedure('public.poly_daily_config()') is null then
    raise exception 'guardia: primero hay que aplicar ${V2}';
  end if;
  if to_regprocedure('admin.assert_superadmin(text, jsonb)') is null
     or to_regprocedure('admin.filtered_users(jsonb, boolean)') is null then
    raise exception 'guardia: falta el panel Superadmin';
  end if;
  if to_regprocedure('public.admin_economy(date, date, jsonb)') is not null then
    raise exception 'guardia: admin_economy ya existe';
  end if;
  if exists (select 1 from supabase_migrations.schema_migrations where version = '${METRICS}') then
    raise exception 'guardia: versión ${METRICS} ya registrada';
  end if;
end $guard$;

${metricsSql.trim()}

insert into supabase_migrations.schema_migrations (version, name) values ('${METRICS}', 'polys_economy_metrics');
commit;
`;

const rollback = `-- Rollback completo de la economía de Polys v2 (métricas + v2) en producción.
-- GENERADO por ops/polys-v2/build.mjs: no editar a mano. Ver ops/polys-v2/README.md.
--
-- ANTES, lo inmediato y sin DDL: ops/polys-v2/deactivate.sql (v2_from = null). Esto deshace además
-- las funciones, tablas y columnas. Saldos e historial de Polys quedan intactos.
begin;
do $guard$ begin
  if to_regclass('public.poly_economy_settings') is null then
    raise exception 'guardia: la v2 no está aplicada';
  end if;
  if (select v2_from from public.poly_economy_settings where id) is not null then
    raise exception 'guardia: primero apagar la v2 (deactivate.sql)';
  end if;
end $guard$;

drop function if exists public.admin_economy(date, date, jsonb);

${withProdTexts(stripTx(downSql)).trim()}

delete from supabase_migrations.schema_migrations where version in ('${V2}', '${METRICS}');
commit;
`;

writeFileSync(join(HERE, `apply-${V2}.sql`), applyV2);
writeFileSync(join(HERE, `apply-${METRICS}.sql`), applyMetrics);
writeFileSync(join(HERE, 'rollback.sql'), rollback);
writeFileSync(
  join(HERE, 'expected.json'),
  JSON.stringify({ generated: new Date().toISOString(), md5, allowed, prod_verified: PROD_VERIFIED, reason_check: reasons, reason_count: reasonCount }, null, 2) +
    '\n',
);
console.log(JSON.stringify({ md5, reasonCount }, null, 2));
