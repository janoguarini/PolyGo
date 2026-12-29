// Coach: todo día sale de la zona horaria de la persona, nunca del día en UTC. En Buenos Aires y San Pablo el
// día UTC cambia a las 21:00; en Roma, a la 1:00 o las 2:00.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { as } from './harness.mjs';
import { coachWorld, readMigration, readRollback } from './coachHelpers.mjs';
import { startRankedFix } from '../../shared/coachFix.ts';
import { buildPlanDay } from '../../shared/coachPlan.ts';

const PLAN = '20270421120000_coach_plan.sql';
const MOMENTS = '20270422120000_coach_moments.sql';
const HITS = '20270424120000_coach_ranked_hits.sql';
const w = await coachWorld(['20270420120000_coach_results.sql', PLAN, MOMENTS, HITS]);
const { db, h, rpc, learner, home, start, finish, nextDay, lesson, battle, S, MANY } = w;

const BUE = 'America/Argentina/Buenos_Aires';
const CASES = [
  ...[BUE, 'America/Sao_Paulo'].flatMap((tz) =>
    ['19:00', '20:59', '21:00', '23:59'].map((time) => [tz, time]),
  ),
  ...['00:01', '00:59', '01:30', '23:59'].map((time) => ['Europe/Rome', time]),
];
/** Hace `days` días, a esa hora del reloj de la persona. */
const at = async (tz, time, days = 1) =>
  h.one(
    `select ((d.day + $2::time) at time zone $1) as at, d.day::text as day
       from (select (now() at time zone $1)::date - $3::int as day) d`,
    [tz, time, days],
  );
const context = (user, tz) =>
  rpc('coach_plan_context', { p_user: user, p_tz: tz, p_materials: true });
const DOCTOR = S('s1', 'Es un médico', 'He is a doctor', 'He is doctor');

for (const [tz, time] of CASES) {
  test(`${tz} ${time}: arreglado al terminar una Ranked sin que saliera a la primera, vuelve al otro día`, async () => {
    const user = await learner();
    await lesson(user, 0);
    const id = await battle(user, [DOCTOR], { access: null });
    const fix = await startRankedFix(rpc, user, {
      sessionId: randomUUID(),
      battleId: id,
      timeZone: tz,
    });
    await finish(user, fix, () => false, tz);
    // Recién arreglada: hoy no vuelve.
    const now = await context(user, tz);
    assert.equal(now.items[0].last_fail_on, now.today);
    // Lo mismo, ayer a esa hora.
    const then = await at(tz, time);
    for (const [table, column] of [
      ['coach_items', 'failed_at'],
      ['coach_item_results', 'practiced_at'],
    ])
      await db.query(`update public.${table} set ${column} = $2 where user_id = $1`, [
        user,
        then.at,
      ]);
    await db.query(`update public.battle_mistakes set created_at = $2 where user_id = $1`, [
      user,
      then.at,
    ]);
    await db.query(`update public.coach_item_results set practiced_on = $2 where user_id = $1`, [
      user,
      then.day,
    ]);
    const ctx = await context(user, tz);
    const item = ctx.items.find((i) => i.expected === 'He is a doctor');
    assert.equal(item.last_fail_on, then.day);
    await home(user, tz);
    const day = await start(user, { day: 1, tz });
    assert.equal(day.items[day.exercises[0].id].expected, 'He is a doctor');
    assert.equal(day.items[day.exercises[0].id].review, true);
  });

  test(`${tz} ${time}: lo practicado el día en que se armó el plan entra en Antes y ahora`, async () => {
    const user = await learner();
    await lesson(user, 0);
    await battle(user, MANY);
    await finish(user, await start(user, { day: 1, tz }), () => true, tz);
    const then = await at(tz, time, 6);
    await db.query(`update public.coach_plans set created_at = $2 where user_id = $1`, [
      user,
      then.at,
    ]);
    await db.query(
      `update public.coach_item_results set practiced_at = $2::timestamptz + interval '1 second', practiced_on = $3
        where user_id = $1`,
      [user, then.at, then.day],
    );
    await db.query(
      `update public.coach_items set failed_at = $2::timestamptz - interval '1 hour' where user_id = $1`,
      [user, then.at],
    );
    const ctx = await context(user, tz);
    assert.equal(ctx.plan.created_on, then.day);
    const practiced = ctx.items.filter((i) => i.practiced && i.given);
    assert.ok(practiced.length > 0);
    assert.ok(practiced.every((i) => i.last_ok_on === then.day));
    const { payload } = buildPlanDay({ ...ctx, words: [] }, 7, 'semilla');
    const keys = new Set(Object.values(payload.items).map((i) => i.key));
    assert.ok(practiced.some((i) => keys.has(i.key)));
  });

  test(`${tz} ${time}: lo entrenado antes de los estados cuenta en su día local`, async () => {
    const user = await learner();
    await lesson(user, 0);
    await battle(user, [DOCTOR], { access: null });
    const then = await at(tz, time);
    await db.query(
      `update public.battle_mistakes set created_at = $2::timestamptz - interval '1 hour', trained_at = $2
        where user_id = $1`,
      [user, then.at],
    );
    const ctx = (await home(user, tz)) && (await context(user, tz));
    assert.equal(ctx.items[0].last_ok_on, then.day);
    assert.equal(ctx.items[0].state, 1);
    // Desde otra zona sigue siendo el mismo día: no se cuenta dos veces.
    await home(user, 'Asia/Tokyo');
    assert.equal((await context(user, 'Asia/Tokyo')).items[0].last_ok_on, then.day);
  });
}

test('un acierto de Ranked usa la zona del teléfono; sin ella, la última de sus lecciones', async () => {
  const user = await learner();
  await lesson(user, 0);
  await battle(user, MANY);
  await home(user, 'Pacific/Kiritimati');
  await db.query(
    `insert into public.srs_user_head (user_id, time_zone) values ($1, 'Pacific/Kiritimati')
     on conflict (user_id) do update set time_zone = excluded.time_zone`,
    [user],
  );
  const id = randomUUID();
  await h.call('record_battle_hits', [
    user,
    id,
    'en',
    'Lucas',
    JSON.stringify([{ kind: 'sentence', item_id: 's1' }]),
  ]);
  const on = async () =>
    (await h.one('select practiced_on::text d from public.battle_hits where user_id = $1', [user]))
      .d;
  assert.equal(await on(), (await at('Pacific/Kiritimati', '12:00', 0)).day);
  await as(db, 'authenticated', user, () => h.call('coach_battle_hit', [id, 'Pacific/Midway']));
  assert.equal(await on(), (await at('Pacific/Midway', '12:00', 0)).day);
});

test('una zona que no existe cae en la última conocida; sin ninguna, UTC', async () => {
  const user = await learner();
  const zone = async (tz) => h.call('coach_time_zone', [user, tz]);
  assert.equal(await zone('Marte/Olympus'), 'UTC');
  assert.equal(await zone(null), 'UTC');
  await db.query(
    `insert into public.srs_user_head (user_id, time_zone) values ($1, $2)
     on conflict (user_id) do update set time_zone = excluded.time_zone`,
    [user, BUE],
  );
  assert.equal(await zone('Marte/Olympus'), BUE);
  assert.equal(await zone('Europe/Rome'), 'Europe/Rome');
});

test('aplicar, deshacer y volver a aplicar las tres, con datos', async () => {
  const user = await learner();
  await lesson(user, 0);
  await battle(user, MANY);
  await finish(user, await start(user, { day: 1, tz: BUE }), () => true, BUE);
  await nextDay(user);
  const results = async () =>
    h.all(
      'select item_key, practiced_on::text from public.coach_item_results where user_id = $1 order by 1',
      [user],
    );
  const before = await results();
  for (const file of [HITS, MOMENTS, PLAN]) await db.exec(readRollback(file));
  const left = await h.all(
    `select p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
      where n.nspname = 'public' and p.proname in ('coach_time_zone', 'coach_units', 'coach_save_items', 'record_battle_hits')`,
  );
  assert.deepEqual(left, []);
  for (const file of [PLAN, MOMENTS, HITS]) await db.exec(readMigration(file));
  for (const file of [PLAN, MOMENTS, HITS]) await db.exec(readMigration(file));
  assert.deepEqual(await results(), before);
  await w.mode('on');
  assert.equal((await home(user, BUE)).enabled, true);
});
