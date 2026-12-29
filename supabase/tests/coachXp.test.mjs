// Coach 1.1.0: +20 XP por día del plan (20270425120000_coach_day_xp.sql). Días reales del plan, hechos con
// las mismas funciones que la Edge Function; y que a quien no lo usa sync_xp le conteste lo de siempre.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';

import { as } from './harness.mjs';
import { coachWorld, readRollback } from './coachHelpers.mjs';
import { XP, totalXpForLevel } from '../../shared/xp.ts';

const XP_FILE = '20270425120000_coach_day_xp.sql';
const { db, h, mode, learner, grantPlus, start, finish, nextDay, lesson, many } = await coachWorld([
  '20270420120000_coach_results.sql',
  '20270421120000_coach_plan.sql',
  '20270422120000_coach_moments.sql',
  XP_FILE,
]);

const sync = (user) => as(db, 'authenticated', user, () => h.call('sync_xp', []));
const coachDays = (user) =>
  h.all(
    `select ref, day::text, amount from public.xp_events where user_id = $1 and source = 'coach_day' order by created_at, ref`,
    [user],
  );
/** Con errores, Plus y su historia ya acreditada. */
async function ready() {
  const user = await learner();
  await many(user);
  await grantPlus(user);
  assert.equal((await sync(user)).initial, true);
  return user;
}

test('terminar un día suma 20 una sola vez; abrirlo no suma', async () => {
  const user = await ready();
  const before = (await sync(user)).total;
  const s = await start(user, { day: 1 });
  assert.equal((await sync(user)).total, before, 'empezado, sin terminar');
  await finish(user, s);
  const r = await sync(user);
  assert.equal(r.total, before + XP.amounts.coach_day);
  assert.equal(r.granted_total, XP.amounts.coach_day);
  // Aparte: las versiones 1.0.x anunciarían una fuente que no conocen.
  assert.deepEqual(r.granted, []);
  assert.deepEqual(
    r.coach_days.map((g) => [g.source, g.amount]),
    [['coach_day', XP.amounts.coach_day]],
  );
  // Reintento, respuesta perdida o volver a sincronizar: nada más.
  await finish(user, s);
  const again = await sync(user);
  assert.equal(again.total, before + 20);
  assert.equal('coach_days' in again, false);
  assert.equal((await coachDays(user)).length, 1);
});

test('dos teléfonos: el mismo día no se cobra dos veces', async () => {
  const user = await ready();
  const a = await start(user, { day: 1, id: randomUUID() });
  const b = await start(user, { day: 1, id: randomUUID() }).catch((e) => e);
  await finish(user, a);
  if (b.session_id && b.session_id !== a.session_id) await finish(user, b).catch(() => {});
  await Promise.all([sync(user), sync(user)]);
  assert.equal((await coachDays(user)).length, 1);
});

test('sin conexión: llega tarde y suma en la fecha en que lo hizo; más allá del margen, no', async () => {
  const user = await ready();
  const s = await start(user, { day: 1 });
  await nextDay(user, 2);
  const when = new Date(Date.now() - 2 * 86_400_000 + 60_000);
  await finish(user, s, () => true, undefined, when);
  await sync(user);
  const [day] = await coachDays(user);
  const { completed_on } = await h.one(
    `select completed_on::text from public.coach_plan_days where user_id = $1 and completed_at is not null`,
    [user],
  );
  assert.equal(day.day, completed_on);

  const late = await ready();
  await finish(late, await start(late, { day: 1 }));
  await db.query(
    `update public.coach_plan_days set completed_at = completed_at - interval '9 days', completed_on = completed_on - 9
      where user_id = $1 and completed_at is not null`,
    [late],
  );
  await sync(late);
  assert.equal((await coachDays(late)).length, 0);
});

test('dos días en una fecha suman 40; el tercero, en otro curso, no suma', async () => {
  const user = await ready();
  await finish(user, await start(user, { day: 1 }));
  await finish(user, await start(user, { day: 2 }));
  await sync(user);
  assert.equal((await coachDays(user)).length, 2);
  // Otro curso: un plan propio, con su primer día terminado hoy.
  await db.query(
    `with p as (
       insert into public.coach_plans (user_id, target_language, source_language, week)
       select user_id, 'it', source_language, 1 from public.coach_plans where user_id = $1 limit 1
       returning id, user_id)
     insert into public.coach_plan_days (plan_id, user_id, day, kind, completed_at, completed_on)
     select p.id, p.user_id, 1, d.kind, d.completed_at, d.completed_on
       from p, lateral (select * from public.coach_plan_days x where x.user_id = $1 and x.day = 2) d`,
    [user],
  );
  const r = await sync(user);
  assert.equal(r.granted_total, 0);
  assert.equal((await coachDays(user)).length, XP.dailyCaps.coach_day);
  // Y no ocupa el tope de Ranked ni el de los repasos.
  await db.query(
    `with b as (insert into public.battles (language_code, is_ranked, status, started_at, ended_at)
       values ('en', true, 'completed', now() - interval '3 minutes', now()) returning id)
     insert into public.battle_players (battle_id, slot, user_id, result, forfeited) select id, 1, $1, 'win', false from b`,
    [user],
  );
  assert.equal((await sync(user)).granted_total, XP.amounts.ranked_win);
});

test('sube de nivel con el día del Coach, y el premio del nivel lo da la misma sincronización', async () => {
  const user = await ready();
  const { total } = await sync(user);
  // A 10 XP del nivel 5.
  await db.query(
    `insert into public.xp_events (user_id, source, ref, day, amount) values ($1, 'review', 'relleno', current_date - 30, $2)`,
    [user, totalXpForLevel(5) - 10 - total],
  );
  await db.query('update public.player_xp set total_xp = $2, level = 4 where user_id = $1', [
    user,
    totalXpForLevel(5) - 10,
  ]);
  await finish(user, await start(user, { day: 1 }));
  const r = await sync(user);
  assert.equal(r.level_before, 4);
  assert.equal(r.level, 5);
  assert.equal(r.into, 10);
});

test('sin el Coach nuevo, sync_xp contesta exactamente lo mismo que hoy', async () => {
  // La definición vigente en producción (comprobada el 2026-12-29).
  const md5 = async () => {
    const { src } = await h.one(`select prosrc as src from pg_proc where proname = 'sync_xp'`, []);
    return createHash('md5').update(src.replaceAll('\r', '')).digest('hex');
  };
  const history = async (user, skip = 0) => {
    await lesson(user, 0, skip);
    for (let i = 0; i < 14; i++) {
      await db.query(
        `insert into public.learning_sessions (id, user_id, kind, started_at, completed_at, duration_seconds,
           total_answers, first_try_total, first_try_correct, local_date)
         values ($1, $2, 'review', now() - interval '3 minutes', now() - $3 * interval '1 second', 60, 5, 5, 4, current_date)`,
        [randomUUID(), user, i],
      );
      await db.query(
        `with b as (insert into public.battles (language_code, is_ranked, status, started_at, ended_at)
           values ('en', true, 'completed', now() - interval '3 minutes', now() - $2 * interval '1 second') returning id)
         insert into public.battle_players (battle_id, slot, user_id, result, forfeited)
         select id, 1, $1, $3, false from b`,
        [user, i, i % 3 ? 'win' : 'loss'],
      );
    }
    await db.query(
      `insert into public.user_mission_rewards (user_id, mission_date) values ($1, current_date)`,
      [user],
    );
  };
  const fresh = await learner();
  await history(fresh);
  const known = await learner();
  await lesson(known);
  await sync(known);
  await history(known, 1);
  const events = (user) =>
    h.all(
      'select source, ref, day::text, amount from public.xp_events where user_id = $1 order by 1, 2',
      [user],
    );
  const run = async (user, old) => {
    await db.query('begin');
    try {
      if (old) await db.exec(readRollback(XP_FILE));
      if (old) assert.equal(await md5(), '005bebb93390454e88f75f17bf43d973');
      return { first: await sync(user), second: await sync(user), events: await events(user) };
    } finally {
      await db.query('rollback');
    }
  };
  for (const m of ['on', 'off']) {
    await mode(m);
    for (const user of [fresh, known]) {
      const [now, before] = [await run(user, false), await run(user, true)];
      assert.ok(now.events.length > 10);
      assert.deepEqual(now, before);
      assert.equal(JSON.stringify(now.first), JSON.stringify(before.first));
    }
  }
  await mode('on');
});

test('volver atrás: sin XP del Coach la base queda igual; con XP, se conserva', async () => {
  const check = async () =>
    (
      await h.one(
        `select pg_get_constraintdef(oid) d from pg_constraint where conname = 'xp_events_source_check'`,
        [],
      )
    ).d;
  await db.query('begin');
  try {
    await db.query(`delete from public.xp_events where source = 'coach_day'`);
    await db.exec(readRollback(XP_FILE));
    assert.doesNotMatch(await check(), /coach_day/);
  } finally {
    await db.query('rollback');
  }
  const user = await ready();
  await finish(user, await start(user, { day: 1 }));
  const { total } = await sync(user);
  await db.query('begin');
  try {
    await db.exec(readRollback(XP_FILE));
    assert.match(await check(), /coach_day/);
    assert.equal((await sync(user)).total, total);
    assert.equal((await coachDays(user)).length, 1);
  } finally {
    await db.query('rollback');
  }
});
