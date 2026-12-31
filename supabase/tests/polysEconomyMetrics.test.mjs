// Métricas de la economía v2 (supabase/migrations/20270119120100_polys_economy_metrics.sql).
// La base se arma como la del panel (superadmin y cuentas internas antes de las migraciones).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

import { createDb, createUser, as, applySharedMirrorPending } from './harness.mjs';
import { POLYS } from '../../shared/polys.ts';

const ADMIN = '267762e4-8145-4e48-900b-9b14ccefb59b';
const HOLA = '4540f36f-73e5-447e-95a6-8a0c1682b40d';
const TESTER = '41ee39d6-cce1-404b-aef7-adbf93cb6cd9';

let db;
let lessons;
let from;
let to;
const users = {};

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];

async function asUser(role, uid, sql, params = []) {
  await db.exec(`set role ${role}`);
  await db.query(
    `select set_config('request.jwt.claim.sub', $1, false), set_config('request.jwt.claims', $2, false)`,
    [uid ?? '', uid ? JSON.stringify({ sub: uid, role, aal: 'aal1' }) : ''],
  );
  try {
    return (await db.query(sql, params)).rows[0];
  } finally {
    await db.exec('reset role');
    await db.query(
      `select set_config('request.jwt.claim.sub', '', false), set_config('request.jwt.claims', '', false)`,
    );
  }
}

const economy = (uid) =>
  asUser('authenticated', uid, `select public.admin_economy($1, $2, '{}') as r`, [from, to]);
const sync = (u) =>
  as(
    db,
    'authenticated',
    u,
    async () => (await db.query(`select public.sync_polys('UTC') as r`)).rows[0].r,
  );

const lessonSession = (u, lessonId) =>
  db.query(
    `insert into public.learning_sessions (id, user_id, kind, lesson_id, started_at, duration_seconds,
       total_answers, first_try_total, first_try_correct, local_date)
     values (gen_random_uuid(), $1, 'lesson', $2, now(), 240, 10, 10, 10, (now() at time zone 'UTC')::date)`,
    [u, lessonId],
  );

async function battle(u, result = 'win') {
  const { id } = await one(
    `insert into public.battles (language_code, mode, is_ranked, status, protocol_version, started_at, ended_at, has_bot)
     values ('en', 'word_rush', true, 'completed', 1, now() - interval '60 seconds', now(), true) returning id`,
  );
  await db.query(
    `insert into public.battle_players (battle_id, slot, user_id, rating_before, rating_after, result, total_answers, correct_answers)
     values ($1, 1, $2, 100, 110, $3, 10, 8)`,
    [id, u, result],
  );
  await db.query(
    `insert into public.battle_players (battle_id, slot, user_id, rating_before, result, bot_name, bot_avatar_id)
     values ($1, 2, null, 100, $2, 'Bot', 'bolt')`,
    [id, result === 'win' ? 'loss' : 'win'],
  );
}

before(async () => {
  db = await createDb({
    beforeMigrations: async (d) => {
      await d.exec(`
        alter table auth.users add column if not exists last_sign_in_at timestamptz;
        alter table auth.users add column if not exists raw_app_meta_data jsonb;
        alter table auth.users add column if not exists email_confirmed_at timestamptz;
      `);
      await d.query(
        `insert into auth.users (id, email, raw_app_meta_data, email_confirmed_at, last_sign_in_at)
         values ($1, 'admin@test.dev', '{"providers":["email"]}', now(), now()),
                ($2, 'hola@test.dev', '{"providers":["email"]}', now(), now()),
                ($3, 'tester@test.dev', '{"providers":["email"]}', now(), now())`,
        [ADMIN, HOLA, TESTER],
      );
    },
  });
  await applySharedMirrorPending(db);
  lessons = (await db.query(`select id from public.lessons order by id limit 8`)).rows.map(
    (r) => r.id,
  );
  const d = await one(
    `select ((now() at time zone 'UTC')::date - 1)::text as f, ((now() at time zone 'UTC')::date + 1)::text as t`,
  );
  from = d.f;
  to = d.t;

  for (const name of ['learner', 'player', 'mixed']) {
    users[name] = await createUser(db, `${name}@test.dev`);
    await sync(users[name]);
  }
  // Creada antes que el trigger de altas: sin perfil todavía.
  for (const [id, username] of [
    [ADMIN, 'janitogap'],
    [HOLA, 'hola'],
    [TESTER, 'janotester'],
  ]) {
    await db.query(
      `insert into public.profiles (id, public_code, username, onboarding_completed_at)
       values ($1, public.generate_public_code(), $2, now()) on conflict do nothing`,
      [id, username],
    );
    await db.query(
      'insert into public.user_settings (user_id) values ($1) on conflict do nothing',
      [id],
    );
  }
  await sync(HOLA);
  await db.query(`update public.poly_economy_settings set v2_from = now() - interval '1 second'`);

  for (let i = 0; i < 5; i++) await lessonSession(users.learner, lessons[i]);
  for (let i = 0; i < 10; i++) await battle(users.player, i % 2 ? 'win' : 'loss');
  for (let i = 0; i < 2; i++) await lessonSession(users.mixed, lessons[i]);
  for (let i = 0; i < 2; i++) await battle(users.mixed);
  // Cuenta interna con actividad: no debe aparecer en las métricas.
  for (let i = 0; i < 5; i++) await lessonSession(HOLA, lessons[i]);
  for (const u of [...Object.values(users), HOLA]) await sync(u);
});

test('seguridad: anon no puede, un usuario común y las internas reciben admin_forbidden', async () => {
  await assert.rejects(
    asUser('anon', null, `select public.admin_economy($1, $2, '{}') as r`, [from, to]),
    /permission denied/,
  );
  for (const uid of [users.learner, HOLA, TESTER]) {
    await assert.rejects(economy(uid), /admin_forbidden/);
  }
  const fn = await one(
    `select p.prosecdef, p.proconfig from pg_proc p where p.oid = 'public.admin_economy(date, date, jsonb)'::regprocedure`,
  );
  assert.equal(fn.prosecdef, true);
  assert.ok(fn.proconfig.some((c) => c === 'search_path=""' || c === 'search_path='));
});

test('métricas: perfiles, topes y flujo, sin cuentas internas', async () => {
  const { r } = await economy(ADMIN);
  assert.equal(r.active, true);
  const s = r.summary;
  assert.equal(s.users, 3, 'learner, player y mixed; hola queda afuera');
  assert.equal(s.user_days, 3);

  const byProfile = Object.fromEntries(r.profiles.map((p) => [p.profile, p]));
  assert.equal(Number(byProfile.lessons_only.avg_lessons), 50);
  assert.equal(Number(byProfile.ranked_only.avg_ranked), 50);
  assert.ok(byProfile.both, 'mixed usó los dos modos');
  assert.equal(Number(byProfile.both.avg_lessons), 20);
  assert.equal(Number(byProfile.both.avg_ranked), 12);

  // 1 de 3 usuarios-día llegó a 50 de lecciones; 1 de 3 a 50 de Ranked; nadie a 150.
  assert.equal(Number(s.pct_cap.lessons), 33.3);
  assert.equal(Number(s.pct_cap.ranked), 33.3);
  assert.equal(Number(s.pct_cap.total), 0);
  assert.equal(Number(s.pct_both_modes), 33.3);
  // 10 partidas del jugador: 5 × 6 + 5 × 5 = 55 → 5 recortadas.
  assert.ok(Number(s.clipped_polys) >= 5);

  assert.equal(r.flow.spent, 0);
  assert.ok(r.flow.generated_budgets >= 50 + 50 + 32);
  assert.equal(r.balance.now.wallets, 3);
  assert.ok(Number(r.per_minute.lesson_minutes) > 0);
  assert.ok(Number(r.per_minute.ranked_minutes) > 0);
  assert.equal(r.daily.length, 3);
});

test('gastos: una compra aparece en spent y en gastado / generado', async () => {
  const u = users.player;
  // Regalo de bienvenida (100, fuera de los topes) y saldo para que alcance el protector (1.500).
  const price = POLYS.prices.streakFreeze;
  await as(db, 'authenticated', u, () => db.query(`select public.finish_tutorial()`));
  await db.query(
    `update public.poly_wallets set balance = greatest(balance, $2) where user_id = $1`,
    [u, price],
  );
  await as(db, 'authenticated', u, () => db.query(`select public.buy_streak_freeze()`));
  // La caché de auditoría no afecta al resultado: los datos se leen en cada llamada.
  const { r } = await economy(ADMIN);
  assert.equal(r.flow.spent, price);
  assert.ok(r.flow.spent_over_generated > 0);
  assert.ok(r.flow.by_reason.some((x) => x.reason === 'shop_freeze' && x.polys === -price));
  assert.ok(r.flow.generated_outside >= 100, 'la bienvenida cuenta fuera de los topes');
  assert.equal(r.summary.user_days, 3, 'lo de fuera de los topes no cambia lo que se mide por día');
});

test('con la v2 apagada responde igual, marcada como inactiva', async () => {
  await db.query(`update public.poly_economy_settings set v2_from = null`);
  const { r } = await economy(ADMIN);
  assert.equal(r.active, false);
  assert.equal(r.v2_from, null);
});
