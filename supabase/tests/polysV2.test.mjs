// Economía de Polys v2 (supabase/migrations/20270119120000_polys_economy_v2.sql).
// La v2 arranca apagada (como quedó en producción) y el test la prende.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { createDb, createUser, as, applySharedMirrorPending } from './harness.mjs';
import { POLYS_DAILY, comboCandidates } from '../../shared/polysDaily.ts';

const ROLLBACK = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'rollback',
  '20270119120000_polys_economy_v2.down.sql',
);

let db;
let lessons;

before(async () => {
  db = await createDb();
  await applySharedMirrorPending(db);
  lessons = (await db.query(`select id from public.lessons order by id limit 12`)).rows.map(
    (r) => r.id,
  );
});

const TZ = 'UTC';
const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
const today = async (tz = TZ) =>
  (await one(`select (now() at time zone $1)::date::text as d`, [tz])).d;

let n = 0;
async function player(prefix = 'v2') {
  n += 1;
  const email = `${prefix}_${n}@test.dev`;
  const id = await createUser(db, email);
  await db.query(
    `update public.profiles set username = $2, onboarding_completed_at = now() where id = $1`,
    [id, `${prefix}${n}`],
  );
  return id;
}

const rpc = (userId, sql, params = []) =>
  as(db, 'authenticated', userId, async () => (await db.query(sql, params)).rows[0]?.r);
const sync = (u, tz = TZ) => rpc(u, 'select public.sync_polys($1) as r', [tz]);
const daily = (u, tz = TZ) => rpc(u, 'select public.get_poly_daily($1) as r', [tz]);
const missions = (u) => rpc(u, 'select public.get_daily_missions($1) as r', [TZ]);
const balance = async (u) =>
  (
    await one(`select coalesce(max(balance), 0) as b from public.poly_wallets where user_id = $1`, [
      u,
    ])
  ).b;

const activate = () =>
  db.query(`update public.poly_economy_settings set v2_from = now() - interval '1 second'`);
const deactivate = () => db.query(`update public.poly_economy_settings set v2_from = null`);

/** Sesión de lección (como la deja submit_learning_session). */
const lessonSession = (u, lessonId, { day, perfect = true } = {}) =>
  db.query(
    `insert into public.learning_sessions (id, user_id, kind, lesson_id, started_at, duration_seconds,
       total_answers, first_try_total, first_try_correct, local_date)
     values (gen_random_uuid(), $1, 'lesson', $2, now(), 60, 10, 10, $3, coalesce($4::date, (now() at time zone 'UTC')::date))`,
    [u, lessonId, perfect ? 10 : 7, day ?? null],
  );
const reviewSession = (u) =>
  db.query(
    `insert into public.learning_sessions (id, user_id, kind, lesson_id, started_at, duration_seconds,
       total_answers, first_try_total, first_try_correct, local_date)
     values (gen_random_uuid(), $1, 'review', null, now(), 60, 10, 10, 8, (now() at time zone 'UTC')::date)`,
    [u],
  );

/**
 * Partida ranked terminada ahora. opponent: uuid de otro jugador o null (bot).
 * Por defecto: válida, ganada, 10 respuestas, 60 s.
 */
async function battle(
  u,
  {
    result = 'win',
    forfeited = false,
    answers = 10,
    seconds = 60,
    opponent = null,
    ranked = true,
    endedAgo = 0,
  } = {},
) {
  const { id } = await one(
    `insert into public.battles (language_code, mode, is_ranked, status, protocol_version, started_at, ended_at, has_bot)
     values ('en', 'word_rush', $1, $2, 1, now() - make_interval(secs => $3::int + $5::int), now() - make_interval(secs => $5::int), $4)
     returning id`,
    [ranked, forfeited ? 'forfeited' : 'completed', seconds, opponent === null, endedAgo],
  );
  await db.query(
    `insert into public.battle_players (battle_id, slot, user_id, rating_before, rating_after, result, forfeited, total_answers, correct_answers)
     values ($1, 1, $2, 100, 110, $3, $4, $5, $5)`,
    [id, u, result, forfeited, answers],
  );
  const other = result === 'win' ? 'loss' : result === 'loss' ? 'win' : 'draw';
  if (opponent === null) {
    await db.query(
      `insert into public.battle_players (battle_id, slot, user_id, rating_before, result, bot_name, bot_avatar_id)
       values ($1, 2, null, 100, $2, 'Bot', 'bolt')`,
      [id, other],
    );
  } else {
    await db.query(
      `insert into public.battle_players (battle_id, slot, user_id, rating_before, result, total_answers)
       values ($1, 2, $2, 100, $3, 10)`,
      [id, opponent, other],
    );
  }
  return id;
}

const ledger = (u, reason) =>
  db
    .query(
      `select ref, amount, requested, bucket, day::text from public.poly_transactions
       where user_id = $1 and reason = $2 order by id`,
      [u, reason],
    )
    .then((r) => r.rows);

// ---------------------------------------------------------------------------

test('poly_daily_config replica shared/polysDaily.ts', async () => {
  const { c } = await one('select public.poly_daily_config() as c');
  assert.deepEqual(c, JSON.parse(JSON.stringify(POLYS_DAILY)));
});

test('apagada por defecto: todo como v1', async () => {
  const { v } = await one('select v2_from as v from public.poly_economy_settings');
  assert.equal(v, null);
  const u = await player('off');
  await sync(u);
  assert.deepEqual(await daily(u), { active: false });
  assert.equal((await missions(u)).version, 1);
  await battle(u);
  const r = await sync(u);
  // Victoria v1 (3); según la misión que tocó, también una misión v1 (5). Nada de v2.
  const got = r.granted.map((g) => [g.reason, g.amount]);
  assert.ok(got.some(([reason, amount]) => reason === 'ranked_win' && amount === 3));
  assert.ok(got.every(([reason]) => ['ranked_win', 'mission'].includes(reason)));
  assert.equal(r.daily, undefined);
});

test('activación sin premios retroactivos', async () => {
  const u = await player('retro');
  await sync(u);
  await lessonSession(u, lessons[0]);
  await battle(u, { endedAgo: 60 });
  // Claramente antes de la activación.
  await db.query(
    `update public.learning_sessions set completed_at = now() - interval '1 minute', started_at = now() - interval '2 minutes' where user_id = $1`,
    [u],
  );
  await activate();
  const r = await sync(u);
  // Lo hecho antes de v2_from no paga con las reglas nuevas (sólo pudo pagar v1, y v1 ya no corre).
  assert.ok(!r.granted.some((g) => ['lesson', 'ranked_match'].includes(g.reason)));
  assert.equal((await missions(u)).version, 2);
});

test('lecciones: 10 por lección nueva, tope 50, repetir no paga, la 6.ª queda contada con 0', async () => {
  const u = await player('les');
  await sync(u);
  for (let i = 0; i < 6; i++) await lessonSession(u, lessons[i]);
  await lessonSession(u, lessons[0]); // repetida
  await sync(u);
  const rows = await ledger(u, 'lesson');
  assert.equal(rows.length, 6, 'una fila por lección nueva, ninguna por la repetida');
  assert.deepEqual(
    rows.map((r) => r.amount),
    [10, 10, 10, 10, 10, 0],
  );
  assert.ok(rows.every((r) => r.bucket === 'lessons' && r.requested === 10));
  const d = await daily(u);
  assert.equal(d.lessons.earned, 50);
  assert.equal(d.lessons.cap, 50);

  // Al día siguiente esa 6.ª lección no se vuelve a pagar (ya está contada).
  await sync(u);
  assert.equal((await ledger(u, 'lesson')).length, 6);
});

test('repasos: 5 cada uno, máx. 2 por día, dentro del presupuesto de lecciones', async () => {
  const u = await player('rev');
  await sync(u);
  for (let i = 0; i < 3; i++) await reviewSession(u);
  await sync(u);
  assert.deepEqual(
    (await ledger(u, 'review')).map((r) => r.amount),
    [5, 5, 0],
  );
  for (let i = 0; i < 5; i++) await lessonSession(u, lessons[i]);
  await sync(u);
  // 10 de repasos + 40 de lecciones (la 5.ª recortada a 0) = 50.
  assert.deepEqual(
    (await ledger(u, 'lesson')).map((r) => r.amount),
    [10, 10, 10, 10, 0],
  );
  assert.equal((await daily(u)).lessons.earned, 50);
});

test('Ranked: 5 + 1 por victoria, tope 50 con recorte parcial', async () => {
  const u = await player('rk');
  await sync(u);
  for (let i = 0; i < 9; i++) {
    await battle(u, { result: 'win' });
    await sync(u); // como la app: después de cada partida
  }
  const rows = await ledger(u, 'ranked_match');
  // 8 × 6 = 48, la 9.ª pedía 6 y entran 2.
  assert.deepEqual(
    rows.map((r) => [r.amount, r.requested]),
    [...Array(8).fill([6, 6]), [2, 6]],
  );
  assert.equal((await daily(u)).ranked.earned, 50);
  await battle(u, { result: 'loss' });
  await sync(u);
  assert.equal((await ledger(u, 'ranked_match')).at(-1).amount, 0);
});

test('Ranked sólo perdiendo también llega a 50', async () => {
  const u = await player('rkl');
  await sync(u);
  for (let i = 0; i < 10; i++) await battle(u, { result: 'loss' });
  await sync(u);
  assert.equal((await daily(u)).ranked.earned, 50);
});

test('Ranked: partidas inválidas no pagan', async () => {
  const u = await player('inv');
  const rival = await player('rival');
  await sync(u);
  await battle(u, { forfeited: true, result: 'loss' }); // abandoné
  await battle(u, { answers: 2 }); // casi no jugué
  await battle(u, { seconds: 10, opponent: rival }); // el rival se fue al toque
  await battle(u, { ranked: false }); // amistoso / bot fuera del cupo
  await sync(u);
  assert.deepEqual(await ledger(u, 'ranked_match'), []);
});

test('Ranked: máx. 3 partidas pagas por día contra el mismo rival humano', async () => {
  const u = await player('same');
  const rival = await player('same_rival');
  const other = await player('other_rival');
  await sync(u);
  for (let i = 0; i < 5; i++) await battle(u, { opponent: rival });
  await battle(u, { opponent: other });
  await sync(u);
  assert.equal((await ledger(u, 'ranked_match')).length, 4);
});

/** Cumple todas las metas de las misiones del día. */
async function completeMissions(u) {
  const { missions: list } = await missions(u);
  const need = {};
  for (const m of list)
    for (const g of m.goals) need[g.metric] = Math.max(need[g.metric] ?? 0, g.target);
  const lessonsNeeded = Math.max(need.lessons ?? 0, need.perfect ?? 0);
  for (let i = 0; i < lessonsNeeded; i++) await lessonSession(u, lessons[i]);
  for (let i = 0; i < (need.review ?? 0); i++) await reviewSession(u);
  if (need.minutes)
    await db.query(
      `insert into public.user_daily_activity (user_id, activity_date, sessions_completed, answers, correct_answers, seconds_spent)
       values ($1, (now() at time zone 'UTC')::date, 1, 10, 10, $2)
       on conflict (user_id, activity_date) do update set seconds_spent = excluded.seconds_spent`,
      [u, need.minutes * 60],
    );
  const matches = Math.max(need.ranked_play ?? 0, need.ranked_win ?? 0);
  for (let i = 0; i < matches; i++) await battle(u, { result: 'win' });
  return list;
}

test('misiones: aprender 10 + competir 10 + combinada 30 = 50; el cofre sigue pagando aparte', async () => {
  const u = await player('mis');
  await sync(u);
  const list = await completeMissions(u);
  assert.deepEqual(
    list.map((m) => [m.slot, m.reward]),
    [
      ['learn', 10],
      ['compete', 10],
      ['combo', 30],
    ],
  );
  await sync(u);
  const state = await missions(u);
  assert.ok(state.all_done);
  const rows = await ledger(u, 'mission');
  assert.deepEqual(rows.map((r) => r.amount).sort(), [10, 10, 30]);
  assert.equal((await daily(u)).missions.earned, 50);

  const before = await balance(u);
  const chest = await rpc(u, 'select public.claim_mission_reward($1) as r', [TZ]);
  assert.ok(chest.polys >= 10, 'el cofre da Polys');
  assert.equal(await balance(u), before + chest.polys);
  // El cofre no cuenta en lo que ve el usuario.
  assert.equal((await daily(u)).missions.earned, 50);
});

test('misiones: rotación determinista y la combinada domina a las otras dos', async () => {
  const cfg = POLYS_DAILY.missions;
  const { rows } = await db.query(
    `select m from generate_series(0, 299) g,
       lateral (select public.poly_daily_missions_for(md5(g::text)::uuid, current_date + (g % 30)) as m) x`,
  );
  const seen = new Set();
  for (const { m } of rows) {
    const [learn, compete, combo] = m;
    seen.add(combo.id);
    const L = cfg.learn.find((t) => t.id === learn.id);
    const C = cfg.compete.find((t) => t.id === compete.id);
    const ids = comboCandidates(L, C).map((t) => t.id);
    assert.ok(ids.includes(combo.id), `${combo.id} domina a ${learn.id} y ${compete.id}`);
  }
  assert.equal(seen.size, cfg.combo.length, 'todas las combinadas aparecen');
  const again = await one(
    `select public.poly_daily_missions_for(md5('7')::uuid, current_date) as m`,
  );
  const first = await one(
    `select public.poly_daily_missions_for(md5('7')::uuid, current_date) as m`,
  );
  assert.deepEqual(again.m, first.m);
});

test('máximo del día: 150 en lo que ve el usuario; idempotente', async () => {
  const u = await player('max');
  await sync(u);
  await completeMissions(u);
  for (let i = 0; i < 6; i++) await lessonSession(u, lessons[6 + i]);
  for (let i = 0; i < 12; i++) await battle(u, { result: i % 2 ? 'win' : 'loss' });
  await sync(u);
  const d = await daily(u);
  assert.deepEqual(
    [d.lessons.earned, d.ranked.earned, d.missions.earned, d.total.earned, d.total.cap],
    [50, 50, 50, 150, 150],
  );
  const b = await balance(u);
  for (let i = 0; i < 5; i++) await sync(u);
  assert.equal(await balance(u), b);
  const { s } = await one(
    `select sum(amount)::int as s from public.poly_transactions where user_id = $1 and bucket is not null`,
    [u],
  );
  assert.equal(s, 150);
});

test('el contador del día no se puede pasar ni aunque se escriba directo', async () => {
  const u = await player('chk');
  await sync(u);
  await db.query(
    `insert into public.poly_daily_earnings (user_id, day, lessons) values ($1, current_date, 50)`,
    [u],
  );
  await assert.rejects(
    db.query(`update public.poly_daily_earnings set lessons = 51 where user_id = $1`, [u]),
  );
  await db.query(
    `update public.poly_daily_earnings set ranked = 50, missions = 50 where user_id = $1`,
    [u],
  );
  const got = await one(
    `select public.poly_award($1, 'ranked', 6, 'ranked_match', 'x', current_date) as g`,
    [u],
  );
  assert.equal(got.g, 0);
});

test('zona horaria: el día queda fijo en el registro y cambiar de zona no duplica presupuestos', async () => {
  const u = await player('tz');
  await sync(u);
  for (let i = 0; i < 10; i++) await battle(u);
  await sync(u, 'Pacific/Kiritimati'); // UTC+14
  const first = await ledger(u, 'ranked_match');
  await sync(u, 'Etc/GMT+12'); // UTC−12
  await sync(u, 'Pacific/Kiritimati');
  const after = await ledger(u, 'ranked_match');
  assert.deepEqual(after, first, 'nada se recalcula ni se vuelve a pagar');
  const { s } = await one(
    `select sum(amount)::int as s from public.poly_transactions where user_id = $1 and reason = 'ranked_match'`,
    [u],
  );
  assert.ok(s <= 50);
});

test('seguridad: la app no puede acreditar ni escribir presupuestos; poly_credit rechaza motivos con presupuesto', async () => {
  const u = await player('sec');
  await sync(u);
  await assert.rejects(
    rpc(u, `select public.poly_award($1, 'lessons', 10, 'lesson', 'x', current_date) as r`, [u]),
  );
  await assert.rejects(
    rpc(
      u,
      `insert into public.poly_daily_earnings (user_id, day) values ($1, current_date) returning 1 as r`,
      [u],
    ),
  );
  await assert.rejects(
    db.query(`select public.poly_credit($1, 10, 'lesson', 'x')`, [u]),
    /budgeted_reason/,
  );
  await assert.rejects(
    db.query(`select public.poly_credit($1, 10, 'mission', 'x')`, [u]),
    /budgeted_reason/,
  );
});

test('misiones de Amigos: pagan su premio al reclamarlas (fuera del tope diario)', async () => {
  const u = await player('fr');
  await sync(u);
  const state = await rpc(u, 'select public.get_friend_daily_missions($1) as r', [TZ]);
  assert.deepEqual(
    state.challenges.map((c) => [c.id, c.reward]),
    [
      ['play_3', 10],
      ['review_20', 10],
      ['friendly_1', 15],
    ],
  );
  for (let i = 0; i < 3; i++) await battle(u);
  await sync(u);
  const b = await balance(u);
  const r = await rpc(u, `select public.claim_friend_daily_mission('play_3', $1) as r`, [TZ]);
  assert.equal(r.polys, 10);
  assert.equal(r.balance, b + 10);
  assert.equal(await balance(u), b + 10);
  const again = await rpc(u, 'select public.get_friend_daily_missions($1) as r', [TZ]);
  assert.ok(again.challenges.find((c) => c.id === 'play_3').claimed);
  await assert.rejects(
    rpc(u, `select public.claim_friend_daily_mission('play_3', $1) as r`, [TZ]),
    /already_claimed/,
  );
});

test('bonus semanal: con v2 da un protector en vez de 50 Polys', async () => {
  const u = await player('wk');
  await sync(u);
  const t = await today();
  await db.query(
    `insert into public.user_mission_rewards (user_id, mission_date)
     select $1, d::date from generate_series(date_trunc('week', $2::date), date_trunc('week', $2::date) + interval '6 days', interval '1 day') d
     where d::date <> $2::date limit 4`,
    [u, t],
  );
  await completeMissions(u);
  const r = await rpc(u, 'select public.claim_mission_reward($1) as r', [TZ]);
  assert.equal(r.weekly_bonus, 0);
  assert.equal(r.weekly_freeze, true);
  assert.equal(r.freezes, 1);
});

test('primera sincronización con v2: no paga nada de lo previo', async () => {
  const u = await player('init');
  await lessonSession(u, lessons[0]);
  await battle(u);
  const r = await sync(u);
  assert.deepEqual(r.granted, []);
  assert.equal(r.balance, 0);
});

test('apagar de nuevo: vuelve a v1 al instante', async () => {
  await deactivate();
  const u = await player('back');
  await sync(u);
  assert.deepEqual(await daily(u), { active: false });
  assert.equal((await missions(u)).version, 1);
});

test('rollback: deja las funciones como antes y la economía v1 funcionando', async () => {
  const rb = await createDb();
  await rb.exec(readFileSync(ROLLBACK, 'utf8'));
  const { rows } = await rb.query(
    `select proname from pg_proc p join pg_namespace s on s.oid = p.pronamespace
     where s.nspname = 'public' and (proname like 'poly\_v2%' or proname in ('poly_award', 'poly_daily_config', 'get_poly_daily', 'poly_earnings_v2'))`,
  );
  assert.deepEqual(rows, []);
  const u = (await rb.query(`insert into auth.users (email) values ('rb@test.dev') returning id`))
    .rows[0].id;
  const r = await as(
    rb,
    'authenticated',
    u,
    async () => (await rb.query(`select public.sync_polys('UTC') as r`)).rows[0].r,
  );
  assert.deepEqual(r, { balance: 0, granted: [] });
  const m = await as(
    rb,
    'authenticated',
    u,
    async () => (await rb.query(`select public.get_daily_missions('UTC') as r`)).rows[0].r,
  );
  assert.equal(m.version, undefined);
  assert.equal(m.missions.length, 3);
});
