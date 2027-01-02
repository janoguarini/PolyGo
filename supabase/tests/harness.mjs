// Harness de pruebas SQL sin Docker: Postgres en WASM (PGlite) + stub mínimo de Supabase.
// Emula lo que las migraciones necesitan: esquema auth, auth.uid(), roles y privilegios por defecto.
// No sustituye una prueba contra un proyecto Supabase real (ver docs/TESTING.md).
import { PGlite } from '@electric-sql/pglite';
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const MIGRATIONS_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'migrations');

export const SUPABASE_STUB = `
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;
  create schema auth;
  grant usage on schema auth to anon, authenticated, service_role;
  create table auth.users (
    id uuid primary key default gen_random_uuid(),
    email text unique,
    -- Como en Supabase: options.data de signUp (la app compatible declara polygo_curriculum_api).
    raw_user_meta_data jsonb,
    created_at timestamptz not null default now()
  );
  create function auth.uid() returns uuid language sql stable as $$
    select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
  $$;
  grant execute on function auth.uid() to anon, authenticated, service_role;
  -- Storage mínimo (buckets, objetos y storage.foldername): lo que tocan las migraciones de avatares,
  -- tts y 20270206120000_security_hardening (que actualiza storage.buckets sin preguntar si existe).
  create schema storage;
  grant usage on schema storage to anon, authenticated, service_role;
  create table storage.buckets (
    id text primary key,
    name text not null,
    public boolean default false,
    file_size_limit bigint,
    allowed_mime_types text[]
  );
  create table storage.objects (
    id uuid primary key default gen_random_uuid(),
    bucket_id text references storage.buckets (id),
    name text,
    owner uuid
  );
  alter table storage.objects enable row level security;
  create function storage.foldername(name text) returns text[] language sql immutable as $$
    select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1]
  $$;
  grant usage on schema public to anon, authenticated, service_role;
  -- Igual que Supabase: privilegios amplios por defecto que las migraciones deben recortar.
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
`;

/**
 * Migraciones que se dejan afuera (POLYGO_TEST_EXCLUDE_MIGRATIONS="a.sql,b.sql"): sirve para comparar
 * una corrida contra la línea base sin mover archivos del repo.
 */
const EXCLUDED = new Set(
  (process.env.POLYGO_TEST_EXCLUDE_MIGRATIONS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
);

const EXTRA_PENDING = (process.env.POLYGO_TEST_EXTRA_PENDING ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

/**
 * Base con todas las migraciones, o sólo con `files` (nombres de supabase/migrations/, en ese orden)
 * para probar cómo una migración trata datos que ya existían. `beforeMigrations(db)` corre después del
 * stub de Supabase y antes de la primera migración.
 */
export async function createDb({ files: only, beforeMigrations } = {}) {
  const db = new PGlite();
  await db.exec(SUPABASE_STUB);
  // Para preparar datos que una migración espera encontrar (p. ej. una cuenta con un UID fijo).
  if (beforeMigrations) await beforeMigrations(db);
  const files =
    only ??
    readdirSync(MIGRATIONS_DIR)
      .filter((f) => f.endsWith('.sql') && !EXCLUDED.has(f))
      .sort();
  for (const file of files) {
    try {
      await db.exec(readFileSync(join(MIGRATIONS_DIR, file), 'utf8'));
    } catch (err) {
      throw new Error(`Migración ${file} falló: ${err.message}`);
    }
  }
  // Regresión con migraciones pendientes encima (POLYGO_TEST_EXTRA_PENDING="a.sql,b.sql", de
  // supabase/pending/): las pruebas de siempre corren contra la base como quedaría al aplicarlas.
  if (!only) {
    for (const file of EXTRA_PENDING) {
      try {
        await db.exec(readFileSync(join(MIGRATIONS_DIR, '..', 'pending', file), 'utf8'));
      } catch (err) {
        throw new Error(`Pendiente ${file} falló: ${err.message}`);
      }
    }
  }
  return db;
}

/** Crea un usuario en auth.users (dispara el trigger de alta). */
export async function createUser(db, email) {
  const { rows } = await db.query('insert into auth.users (email) values ($1) returning id', [
    email,
  ]);
  return rows[0].id;
}

/** Ejecuta fn con el rol y el JWT simulados; siempre restaura el rol. */
export async function as(db, role, userId, fn) {
  await db.exec(`set role ${role}`);
  await db.query(`select set_config('request.jwt.claim.sub', $1, false)`, [userId ?? '']);
  try {
    return await fn();
  } finally {
    await db.exec('reset role');
    await db.query(`select set_config('request.jwt.claim.sub', '', false)`);
  }
}

/**
 * Migraciones de supabase/pending/ que cambian espejos SQL de shared/ (fórmulas, umbrales): los tests
 * que comparan la base con shared/ las aplican encima. Son idempotentes, así que siguen valiendo
 * cuando la migración pasa a supabase/migrations/.
 */
export const SHARED_MIRROR_PENDING = [
  '20270116120000_ranked_ladder_v2.sql',
  '20270117120000_ranked_level_mix.sql',
  '20270411120000_ranked_elo_curve.sql',
  '20270412120000_level_rewards.sql',
  '20270420120000_coach_results.sql',
];

/**
 * Los exclusivos del cofre del Coach: de cada archivo, sólo la parte del catálogo (lo demás necesita el plan
 * y los bancos de Ranked, que coachHelpers.mjs arma completo).
 */
const CHEST_CATALOGS = {
  '20270427120000_coach_chest.sql': '-- ---------- la entrega ----------',
  '20270504120000_coach_rewards.sql': '-- ---------- los premios ----------',
};

const SHOP_COLLECTION_4 = '20270511120000_shop_collection_4.sql';

const ROUND_NUMBERS = '20270520120000_rank_round_numbers.sql';
/** Los números de la escalera (shared/ranking.ts), sin la actividad de amigos, que necesita otras migraciones. */
export const roundNumbersMirror = () =>
  readFileSync(join(MIGRATIONS_DIR, '..', 'pending', ROUND_NUMBERS), 'utf8').split(
    '-- ---------- actividad de amigos y avisos ----------',
  )[0];

/** Sólo la escalera de hoy (shared/ranking.ts), para las pruebas que no necesitan el resto. */
export async function applyRankScale(db) {
  for (const file of ['20270116120000_ranked_ladder_v2.sql', '20270411120000_ranked_elo_curve.sql'])
    await db.exec(readFileSync(join(MIGRATIONS_DIR, '..', 'pending', file), 'utf8'));
  await db.exec(roundNumbersMirror());
}

export async function applySharedMirrorPending(db) {
  for (const file of SHARED_MIRROR_PENDING) {
    // Ya aplicada por la corrida (POLYGO_TEST_EXTRA_PENDING): no repetirla (no todas son idempotentes).
    if (EXTRA_PENDING.includes(file)) continue;
    await db.exec(readFileSync(join(MIGRATIONS_DIR, '..', 'pending', file), 'utf8'));
  }
  for (const [file, end] of Object.entries(CHEST_CATALOGS)) {
    if (EXTRA_PENDING.includes(file)) continue;
    await db.exec(readFileSync(join(MIGRATIONS_DIR, '..', 'pending', file), 'utf8').split(end)[0]);
  }
  // Después del cofre del Coach: las posiciones del catálogo siguen ese orden.
  if (!EXTRA_PENDING.includes(SHOP_COLLECTION_4))
    await db.exec(readFileSync(join(MIGRATIONS_DIR, '..', 'pending', SHOP_COLLECTION_4), 'utf8'));
  if (!EXTRA_PENDING.includes(ROUND_NUMBERS)) await db.exec(roundNumbersMirror());
}

/**
 * Reabre el Ranked viejo (puntaje informado por el teléfono) SÓLO en esta base desechable, como lo deja
 * supabase/rollback/20270206120000_security_hardening.down.sql: interruptor abierto y EXECUTE para la
 * app. En producción está cerrado desde 2026-12-01 (Ranked y amistosos van por el servidor de partidas);
 * los tests que lo usan prueban que esos cuerpos siguen sanos por si hubiera que reabrirlo.
 */
export async function reopenLegacyRankedForTests(db) {
  await db.exec(`
    update public.ranked_legacy_switch set client_scoring_open = true, changed_at = now(),
      note = 'tests: ruta vieja reabierta en la base desechable' where not client_scoring_open;
    grant execute on function public.start_bot_match() to authenticated;
    grant execute on function public.finish_bot_match(uuid, integer, integer, integer, boolean) to authenticated;
    grant execute on function public.join_human_queue() to authenticated;
    grant execute on function public.leave_human_queue() to authenticated;
    grant execute on function public.finish_human_match(uuid, integer, integer, integer, boolean) to authenticated;
  `);
}
