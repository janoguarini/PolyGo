// «Seguir entrenando» (20270428120000_coach_extra.sql): con Plus, sesiones sueltas después del día de hoy, y sus
// +10 XP, tres por fecha entre todos los cursos.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { as } from './harness.mjs';
import { TZ, j } from './learningHelpers.mjs';
import { coachWorld, readRollback, redoFrom, undoTo } from './coachHelpers.mjs';
import { XP } from '../../shared/xp.ts';

const FILE = '20270428120000_coach_extra.sql';
const {
  db,
  h,
  rpc,
  learner,
  grantPlus,
  home,
  start,
  extra,
  finish,
  nextDay,
  lesson,
  battle,
  S,
  many,
} = await coachWorld();

const sync = (user) => as(db, 'authenticated', user, () => h.call('sync_xp', []));
const paid = (user) =>
  h.all(
    `select ref, day::text, amount from public.xp_events where user_id = $1 and source = 'coach_extra' order by created_at, ref`,
    [user],
  );
/** Muchos errores de Ranked, para que alcance para varias sesiones. */
const plenty = (user, n = 45) =>
  battle(
    user,
    Array.from({ length: n }, (_, i) =>
      S(`x${i}`, `Tengo ${i} libros verdes`, `I have ${i} green books`, `I have ${i} books green`),
    ),
  );
async function ready({ errors = 45, plus = true, dayDone = true } = {}) {
  const user = await learner();
  await many(user);
  if (errors) await plenty(user, errors);
  if (plus) await grantPlus(user);
  await sync(user);
  if (dayDone) await finish(user, await start(user, { day: 1 }));
  return user;
}
const keysOf = (s) => Object.values(s.items).map((i) => i.unit ?? i.key);
const fails = (p, code) =>
  assert.rejects(p, (e) => (e.code ?? e.message) === code || e.message === code);

test('otra sesión con sus errores: no repite lo de hoy, no marca ningún día ni adelanta el cofre', async () => {
  const user = await ready();
  const before = await home(user);
  const seen = new Set();
  for (let i = 0; i < 4; i++) {
    const s = await extra(user);
    assert.equal(s.extra, true);
    assert.equal(s.exercises.length, 10);
    for (const k of keysOf(s)) {
      assert.equal(seen.has(k), false, `repetido: ${k}`);
      seen.add(k);
    }
    const r = await finish(user, s);
    assert.equal(r.saved, true);
    assert.equal(r.plan_day_done, false);
  }
  const after = await home(user);
  assert.deepEqual(
    after.plan.days.map((d) => [d.day, d.done_on, d.topic_key]),
    before.plan.days.map((d) => [d.day, d.done_on, d.topic_key]),
  );
  assert.deepEqual(after.today, before.today);
});

test('sin Plus o sin el día hecho no hay, tampoco llamando directo a la función', async () => {
  const free = await ready({ plus: false });
  await fails(extra(free), 'plus_only');
  const other = await ready();
  const { session_id: _id, reused: _r, ...payload } = await extra(other);
  const direct = (user) =>
    rpc('coach_start_extra', {
      p_user: user,
      p_session_id: randomUUID(),
      p_tz: TZ,
      p_payload: payload,
    });
  await fails(direct(free), 'plus_only');
  const pending = await ready({ dayDone: false });
  await fails(extra(pending), 'plan_pending');
  await fails(direct(pending), 'plan_pending');
  // La persona, con su propia cuenta, no puede ejecutarla.
  await assert.rejects(
    as(db, 'authenticated', other, () =>
      db.query('select public.coach_start_extra($1, $2, $3, $4::jsonb)', [
        other,
        randomUUID(),
        TZ,
        j(payload),
      ]),
    ),
    /permission denied/,
  );
  assert.equal(
    Number(
      (
        await h.one(
          `select count(*) n from public.coach_sessions where user_id = $1 and kind = 'extra'`,
          [free],
        )
      ).n,
    ),
    0,
  );
});

test('reintento y dos teléfonos: la misma sesión; terminada, no se vuelve a abrir', async () => {
  const user = await ready();
  const id = randomUUID();
  const a = await extra(user, id);
  assert.equal(a.reused, false);
  const again = await extra(user, id);
  assert.equal(again.session_id, id);
  assert.equal(again.reused, true);
  assert.deepEqual(again.exercises, a.exercises);
  const phone2 = await extra(user);
  assert.equal(phone2.session_id, id);
  const [one, two] = [await finish(user, a), await finish(user, phone2)];
  assert.equal(one.duplicate, false);
  assert.equal(two.duplicate, true);
  await fails(extra(user, id), 'session_closed');
  await sync(user);
  await sync(user);
  assert.equal((await paid(user)).length, 1);
  // El id de un día del plan no sirve.
  await nextDay(user);
  const day = await start(user, {});
  await fails(extra(user, day.session_id), 'session_conflict');
});

test('Plus vence en el medio: esa se retoma y se guarda; otra ya no', async () => {
  const user = await ready();
  const s = await extra(user);
  await db.query('delete from public.user_entitlements where user_id = $1', [user]);
  assert.equal((await extra(user)).session_id, s.session_id);
  assert.equal((await finish(user, s)).saved, true);
  await fails(extra(user), 'plus_only');
  await sync(user);
  assert.equal((await paid(user)).length, 1);
});

test('con menos de 5 no se abre', async () => {
  const user = await ready({ errors: 0 });
  let last;
  for (let i = 0; i < 4; i++) {
    last = await extra(user);
    if (last.phase === 'none') break;
    await finish(user, last);
  }
  assert.deepEqual(last, { phase: 'none' });
});

test('primero lo que está por entrenar; lo de los temas que faltan, al final', async () => {
  const user = await ready();
  const ahead = new Set(
    (await home(user)).plan.days.filter((d) => !d.done_on && d.topic_key).map((d) => d.topic_key),
  );
  const s = await extra(user);
  const topics = s.exercises.map((e) => s.topicOf[e.id]);
  const firstAhead = topics.findIndex((t) => t && ahead.has(t));
  const lastFree = topics.findLastIndex((t) => !t || !ahead.has(t));
  if (firstAhead >= 0) assert.ok(firstAhead > lastFree, topics.join(' '));
});

test('el día siguiente del plan se arma igual que sin sesiones extra', async () => {
  const user = await ready();
  const build = async () => {
    await db.query('begin');
    try {
      await nextDay(user);
      const s = await start(user, { day: 2, id: '00000000-0000-4000-8000-000000000002' });
      const mine = (await home(user)).plan.days[1].topic_key;
      return {
        plan: s.plan,
        size: s.exercises.length,
        topic: s.exercises
          .filter((e) => s.topicOf[e.id] === mine)
          .map((e) => s.items[e.id].key)
          .sort(),
      };
    } finally {
      await db.query('rollback');
    }
  };
  const without = await build();
  assert.ok(without.topic.length > 0);
  for (let i = 0; i < 2; i++) await finish(user, await extra(user));
  assert.deepEqual(await build(), without);
});

test('+10 en las 3 primeras de cada fecha; la cuarta no suma, y otro curso tampoco', async () => {
  const user = await ready();
  await sync(user);
  for (let i = 0; i < 4; i++) {
    const { total } = await sync(user);
    await finish(user, await extra(user));
    const r = await sync(user);
    const gain = i < XP.dailyCaps.coach_extra ? XP.amounts.coach_extra : 0;
    assert.equal(r.total - total, gain, `sesión ${i + 1}`);
    assert.deepEqual(r.granted, []);
    if (gain)
      assert.deepEqual(
        r.coach_days.map((g) => [g.source, g.amount]),
        [['coach_extra', 10]],
      );
    else assert.equal('coach_days' in r, false);
  }
  // Otro curso, la misma fecha: comparte el tope.
  const id = randomUUID();
  await db.query(
    `with s as (insert into public.coach_sessions (session_id, user_id, language_code, source_language, unit_ids, trial,
         kind, completed_at, local_date) values ($2, $1, 'it', 'es', '{coach-patterns}', false, 'extra', now(), current_date)
       returning session_id)
     insert into public.coach_item_results (session_id, exercise_id, user_id, target_language, source_language, item_key,
       topic_key, origin, first_try_correct, practiced_at, practiced_on)
     select s.session_id, 'plan-' || g, $1, 'it', 'es', 'x:' || g, 'word', 'lesson', true, now(),
       (select max(day) from public.xp_events where user_id = $1 and source = 'coach_extra')
       from s, generate_series(1, 6) g`,
    [user, id],
  );
  assert.equal((await sync(user)).granted_total, 0);
  assert.equal((await paid(user)).length, 3);
  // Al otro día, de nuevo.
  await nextDay(user);
  await finish(user, await start(user, {}));
  await sync(user);
  await plenty(user, 12);
  await finish(user, await extra(user));
  assert.equal((await sync(user)).granted_total, XP.amounts.coach_extra);
});

test('sin conexión y tarde: suma en la fecha en que la hizo; con menos de 5 respuestas, nada', async () => {
  const user = await ready();
  const s = await extra(user);
  const { local_date: day } = await h.one(
    'select local_date::text from public.coach_sessions where session_id = $1',
    [s.session_id],
  );
  await nextDay(user, 2);
  await finish(user, s, () => true, TZ, new Date(Date.now() - 2 * 86_400_000 + 60_000));
  await sync(user);
  const [row] = await paid(user);
  const { d } = await h.one('select ($1::date - 2)::text as d', [day]);
  assert.equal(row.day, d);

  const few = await ready();
  const half = await extra(few);
  await finish(few, { ...half, exercises: half.exercises.slice(0, 4) });
  await sync(few);
  assert.equal((await paid(few)).length, 0);
});

test('1.0.x no la ve: get_coach_status, y una vieja sin contenido no se cierra vacía', async () => {
  const user = await ready();
  const s = await extra(user);
  const status = await as(db, 'authenticated', user, () => h.call('get_coach_status', []));
  assert.equal(
    status.sessions.some((x) => x.session_id === s.session_id),
    false,
  );
  assert.equal(status.trial_used, 0);
  await db.query('update public.coach_sessions set payload = null where session_id = $1', [
    s.session_id,
  ]);
  assert.deepEqual(await finish(user, s), { saved: false });
});

test('sin sesiones extra, sync_xp contesta lo mismo que con 20270425120000', async () => {
  const user = await ready();
  await lesson(user, 0, 1);
  const run = async (old) => {
    await db.query('begin');
    try {
      if (old) await db.exec(readRollback(FILE));
      return JSON.stringify([await sync(user), await sync(user)]);
    } finally {
      await db.query('rollback');
    }
  };
  assert.equal(await run(false), await run(true));
});

test('ida y vuelta, con XP extra entregada: nadie la pierde', async () => {
  const user = await ready();
  await finish(user, await extra(user));
  const { total } = await sync(user);
  await extra(user);
  await db.query('begin');
  try {
    await db.exec(readRollback(FILE));
    assert.equal((await sync(user)).total, total);
    // También deshaciendo los días y volviendo a aplicar todo: 20270425120000 no conoce 'coach_extra'.
    await undoTo(db, '20270425120000_coach_day_xp.sql');
    assert.equal((await sync(user)).total, total);
    await redoFrom(db, '20270425120000_coach_day_xp.sql');
    assert.equal((await sync(user)).total, total);
    assert.equal((await paid(user)).length, 1);
  } finally {
    await db.query('rollback');
  }
});
