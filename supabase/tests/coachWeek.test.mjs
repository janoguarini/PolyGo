// Coach 1.1.0, la semana: un día por fecha sin Plus (20270426120000_coach_one_day.sql), y el cofre y el
// informe del día 7 (20270427120000_coach_chest.sql).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { as } from './harness.mjs';
import { coachWorld, redoFrom, undoTo } from './coachHelpers.mjs';
import { weekReview } from '../../shared/coachPlanService.ts';

const CHEST = '20270427120000_coach_chest.sql';
const FRAME = 'frame_coach_week_1';
const BUE = 'America/Argentina/Buenos_Aires';
const w = await coachWorld();
const { db, h, rpc, learner, grantPlus, home, finish, nextDay, many } = w;

/** Empieza el día; si no le quedan errores, antes responde las 6 preguntas. */
async function start(user, o) {
  const s = await w.start(user, o);
  if (s.phase !== 'diagnostic') return s;
  return w.start(user, { ...o, diagnostic: w.diagnosticAnswers(s.plan, false) });
}

const open = (user, plan) =>
  as(db, 'authenticated', user, () => h.call('open_coach_chest', [plan]));
const polys = async (user) =>
  Number(
    (
      await h.one(
        `select coalesce(sum(amount), 0) n from public.poly_transactions where user_id = $1 and reason = 'coach_week'`,
        [user],
      )
    ).n,
  );
const wallet = async (user) =>
  (await h.one('select balance from public.poly_wallets where user_id = $1', [user]))?.balance ?? 0;
const owns = async (user) =>
  (
    await h.all('select source from public.user_cosmetics where user_id = $1 and item_id = $2', [
      user,
      FRAME,
    ])
  ).length;

/** Una semana entera, un día por fecha. Devuelve el plan. */
async function week(user, right = () => true) {
  const { plan } = await home(user);
  for (let day = 1; day <= 7; day++) {
    await finish(user, await start(user, { day }), right);
    if (day < 7) await nextDay(user);
  }
  return plan.id;
}
/** Lo que ya leían las versiones de antes (los premios, en coachRewards.test.mjs). */
const chestOf = async (user) => {
  const { polys, frame, pending } = (await home(user)).chest;
  return { polys, frame, pending };
};
async function plus() {
  const user = await learner();
  await many(user);
  await grantPlus(user);
  return user;
}

test('sin Plus, un día por fecha; al empezar Plus sigue en el momento', async () => {
  const user = await learner();
  await many(user);
  await finish(user, await start(user, { day: 1 }));
  assert.deepEqual((await home(user)).today, {
    status: 'done',
    day: 2,
    canAdvance: false,
    plusToday: true,
  });
  await assert.rejects(start(user, { day: 2 }), /plan_wait/);
  // Y la base también, aunque se la llame directo.
  const { plan } = await home(user);
  const direct = () =>
    rpc('coach_start_plan_day', {
      p_user: user,
      p_session_id: randomUUID(),
      p_plan: plan.id,
      p_day: 2,
      p_tz: BUE,
      p_diagnostic: 0,
      p_payload: { exercises: [] },
    });
  await assert.rejects(direct(), /plan_wait/);
  await grantPlus(user);
  assert.equal((await home(user)).today.canAdvance, true);
  await finish(user, await start(user, { day: 2 }));
  // Con Plus, dos: el tercero espera, y no se ofrece lo que Plus tampoco daría.
  const today = (await home(user)).today;
  assert.equal(today.canAdvance, false);
  assert.equal(today.plusToday, false);
  await assert.rejects(direct(), /plan_(wait|changed)/);
});

test('de noche en Argentina: el día siguiente se abre a su medianoche, no a la de Londres', async () => {
  const user = await learner();
  await many(user);
  const s = await start(user, { day: 1, tz: BUE });
  // Lo terminó a las 23:30 de ayer en Buenos Aires: en UTC ya era hoy.
  const day = async (sql) => (await h.one(sql, [])).d;
  const night = await day(
    `select to_char((((now() at time zone '${BUE}')::date - 1) + time '23:30') at time zone '${BUE}' at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') d`,
  );
  await db.query(
    'update public.coach_sessions set created_at = $2, delivered_at = $2 where user_id = $1',
    [user, night],
  );
  await finish(user, s, () => true, BUE, new Date(new Date(night).getTime() + 1000));
  const { on } = await h.one(
    `select completed_on = (now() at time zone '${BUE}')::date - 1 as on from public.coach_plan_days where user_id = $1 and day = 1`,
    [user],
  );
  assert.equal(on, true);
  assert.equal((await home(user, BUE)).today.status, 'ready');
  assert.equal((await start(user, { day: 2, tz: BUE })).plan.day, 2);
});

test('el cofre: 50 Polys por semana y el marco la primera vez', async () => {
  const user = await plus();
  const { plan } = await home(user);
  assert.deepEqual(await chestOf(user), { polys: 50, frame: true, pending: null });
  await assert.rejects(open(user, plan.id), /week_not_finished/);
  const id = await week(user);
  assert.deepEqual(await chestOf(user), {
    polys: 50,
    frame: true,
    pending: { plan: id, week: 1 },
  });
  const before = await wallet(user);

  // Dos teléfonos a la vez.
  const both = await Promise.all([open(user, id), open(user, id)]);
  assert.deepEqual(both.map((r) => r.duplicate).sort(), [false, true]);
  for (const r of both) assert.deepEqual([r.polys, r.item, r.week], [50, FRAME, 1]);
  assert.equal(await polys(user), 50);
  assert.equal((await wallet(user)) - before, 50);
  assert.equal(await owns(user), 1);
  assert.deepEqual(await chestOf(user), { polys: 50, frame: false, pending: null });

  // Se lo puede poner.
  await as(db, 'authenticated', user, () => h.call('equip_cosmetic', ['frame', FRAME]));

  // La segunda semana suma Polys, sin repetir el marco.
  await nextDay(user);
  const second = await week(user);
  assert.notEqual(second, id);
  const r = await open(user, second);
  assert.deepEqual([r.polys, r.item, r.week, r.duplicate], [50, null, 2, false]);
  assert.equal(await polys(user), 100);
  assert.equal(await owns(user), 1);
});

test('el cofre es de quien terminó la semana, y nadie lo cobra por otra vía', async () => {
  const user = await plus();
  const id = await week(user);
  const other = await learner();
  await assert.rejects(open(other, id), /plan_not_found/);
  await assert.rejects(
    as(db, 'anon', null, () => h.call('open_coach_chest', [id])),
    /permission denied/,
  );
  await assert.rejects(
    as(db, 'authenticated', user, () => db.query('select * from public.coach_week_rewards')),
    /permission denied/,
  );
  await assert.rejects(
    as(db, 'authenticated', user, () => db.query(`select public.buy_cosmetic('${FRAME}')`)),
    /item_not_for_sale/,
  );
  await assert.rejects(
    as(db, 'authenticated', other, () =>
      db.query(`select public.equip_cosmetic('frame', '${FRAME}')`),
    ),
    /item_not_owned|locked/,
  );
  // Sin abrir sigue ahí, también en la semana que viene.
  await nextDay(user);
  await finish(user, await start(user, { day: 1 }));
  assert.equal((await home(user)).chest.pending.plan, id);
});

test('el informe: lo que superó esta semana y, por tema, cuántos eran y cuántos quedan', async () => {
  const user = await plus();
  const id = await week(user);
  const good = await weekReview(rpc, user, id);
  assert.equal(good.week, 1);
  assert.ok(good.beaten > 0);
  assert.equal(good.beaten, (await home(user)).counts.mastered);
  const orders = good.topics.filter((t) => t.were > 0);
  assert.ok(orders.length > 0);
  for (const t of orders) {
    assert.ok(t.title);
    assert.ok(t.left <= t.were);
  }
  // La semana que viene no vuelve a contar lo que ya estaba Superado.
  await nextDay(user);
  const { plan } = await home(user);
  assert.equal((await weekReview(rpc, user)).week, 2);
  assert.equal((await weekReview(rpc, user, plan.id)).beaten, 0);
  // De otra persona no trae nada.
  assert.equal(await weekReview(rpc, await plus(), id), null);
});

test('si no le salió nada, el informe lo dice: quedan los mismos', async () => {
  const user = await plus();
  const id = await week(user, () => false);
  const r = await weekReview(rpc, user, id);
  assert.equal(r.beaten, 0);
  assert.ok(r.to_train > 0);
  const [t] = r.topics.filter((x) => x.were > 0);
  assert.equal(t.left, t.were);
});

test('deshacer: sin cofres abiertos no queda nada; con uno, se conserva y no se paga dos veces', async () => {
  const shape = async () =>
    h.all(
      `select conname as k, pg_get_constraintdef(oid) as v from pg_constraint
         where conname in ('cosmetic_items_source_check', 'cosmetic_items_exclusive_check', 'user_cosmetics_source_check', 'poly_transactions_reason_check')
       union all select id, source from public.cosmetic_items where source = 'coach'
       union all select 'tabla', to_regclass('public.coach_week_rewards')::text order by 1`,
      [],
    );
  await db.query('begin');
  try {
    await db.query(`update public.profiles set frame_id = null where frame_id = '${FRAME}'`);
    await db.query('delete from public.coach_week_rewards');
    await db.query(`delete from public.user_cosmetics where source = 'coach'`);
    await db.query(`delete from public.poly_transactions where reason = 'coach_week'`);
    await undoTo(db, CHEST);
    const back = await shape();
    assert.ok(
      back.every((r) => !/coach/.test(`${r.k}${r.v}`)),
      JSON.stringify(back),
    );
  } finally {
    await db.query('rollback');
  }

  const user = await plus();
  const id = await week(user);
  await open(user, id);
  const before = await shape();
  await undoTo(db, CHEST);
  assert.equal(await polys(user), 50);
  assert.equal(await owns(user), 1);
  await redoFrom(db, CHEST);
  assert.deepEqual(await shape(), before);
  assert.equal((await open(user, id)).duplicate, true);
  assert.equal(await polys(user), 50);
});

test('deshacer todo el Coach con un cofre abierto y volver a aplicarlo: los premios quedan', async () => {
  const user = await plus();
  await open(user, await week(user));
  await undoTo(db, '20270421120000_coach_plan.sql');
  assert.deepEqual([await polys(user), await owns(user)], [50, 1]);
  await redoFrom(db, '20270421120000_coach_plan.sql');
  assert.deepEqual([await polys(user), await owns(user)], [50, 1]);
});
