// El cofre del repaso diario (20270512120000_daily_loop_chest.sql).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { createDb, createUser, as } from './harness.mjs';
import { applyAndRehearse, LIVE_FILES, readMigration, readRollback } from './coachHelpers.mjs';
import { DAILY_LOOP } from '../../shared/dailyLoop.ts';

const FILE = '20270512120000_daily_loop_chest.sql';
const TZ = 'America/Argentina/Buenos_Aires';
const COURSE = 'en-from-es';
let db;

before(async () => {
  db = await createDb();
  for (const file of [
    ...LIVE_FILES,
    '20270429120000_ad_gift.sql',
    '20270505120000_star_chests.sql',
  ])
    await db.exec(readMigration(file));
  await applyAndRehearse(db, FILE);
});

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
const app = (id, sql, params) =>
  as(db, 'authenticated', id, async () => (await one(sql, params)).r);
const chest = (id, course = COURSE, tz = TZ) =>
  app(id, 'select public.get_daily_loop_chest($1, $2) as r', [course, tz]);
const open = (id, course = COURSE, tz = TZ) =>
  app(id, 'select public.open_daily_loop_chest($1, $2) as r', [course, tz]);
const notReady = (promise) => assert.rejects(promise, /daily_loop_not_ready/);
const paid = (id) =>
  one(
    `select coalesce(sum(amount), 0)::int as polys, count(*)::int as times from public.poly_transactions
      where user_id = $1 and reason = 'daily_loop'`,
    [id],
  );

/** Las lecciones del camino que ve la persona, con su nivel. */
const path = (id) =>
  as(
    db,
    'authenticated',
    id,
    async () =>
      (
        await db.query(
          `select l.id, r.level from public.my_curriculum_route('en') r
             join public.lessons l on l.unit_id = r.unit_id order by r.level, r.unit_order, l.position`,
        )
      ).rows,
  );
const complete = (id, lessons) =>
  db.query(
    `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy,
       first_completed_at, last_completed_at) select $1, unnest($2::text[]), 1, 1, 1, now(), now()`,
    [id, lessons.map((l) => l.id)],
  );
/** Guarda esas lecciones `ago` días atrás (0: hoy). */
const play = (id, lessons, ago = 0) =>
  db.query(
    `insert into public.learning_sessions (id, user_id, kind, lesson_id, started_at, completed_at, duration_seconds,
       total_answers, first_try_total, first_try_correct, local_date)
     select gen_random_uuid(), $1, 'lesson', x, now(), now(), 60, 5, 5, 5, (now() at time zone $3)::date - $4::int
       from unnest($2::text[]) x`,
    [id, lessons.map((l) => l.id), TZ, ago],
  );
async function person({ start = 'A1', finished = true } = {}) {
  const id = await createUser(db, `loop-${randomUUID()}@test.dev`);
  await db.query(
    `update public.profiles set target_language = 'en', active_course_code = $2 where id = $1`,
    [id, COURSE],
  );
  await db.query(
    `insert into public.user_courses (user_id, course_code, start_level) values ($1, $2, $3)
     on conflict (user_id, course_code) do update set start_level = excluded.start_level`,
    [id, COURSE, start],
  );
  const lessons = await path(id);
  assert.ok(lessons.length > 10);
  if (finished)
    await complete(
      id,
      lessons.filter((l) => l.level >= start),
    );
  return { id, lessons: lessons.filter((l) => l.level >= start), all: lessons };
}

test('los valores de la base son los de shared/dailyLoop.ts', async () => {
  assert.deepEqual((await one('select public.daily_loop_config() as r')).r, DAILY_LOOP);
});

test('con el curso terminado y 5 lecciones de hoy paga 20, una sola vez', async () => {
  const { id, lessons } = await person();
  assert.deepEqual(await chest(id), { polys: 20, opened: false });
  await play(id, lessons.slice(0, 5));
  const first = await open(id);
  assert.deepEqual([first.polys, first.duplicate], [20, false]);
  assert.deepEqual(await open(id), { ...first, duplicate: true });
  assert.deepEqual(await chest(id), { polys: 20, opened: true });
  assert.deepEqual(await paid(id), { polys: 20, times: 1 });
});

test('4 lecciones, o la misma repetida, o las de ayer, no alcanzan', async () => {
  const { id, lessons } = await person();
  await notReady(open(id));
  await play(id, lessons.slice(0, 4));
  await play(id, lessons.slice(0, 4));
  await play(id, lessons.slice(4, 9), 1);
  await notReady(open(id));
  assert.deepEqual(await paid(id), { polys: 0, times: 0 });
  await play(id, [lessons[10]]);
  assert.equal((await open(id)).polys, 20);
});

test('sin terminar el curso no paga, aunque falte una', async () => {
  const { id, lessons } = await person({ finished: false });
  await complete(id, lessons.slice(1));
  await play(id, lessons.slice(1, 6));
  await notReady(open(id));
  await complete(id, [lessons[0]]);
  assert.equal((await open(id)).duplicate, false);
});

test('quien empezó en A2 termina desde A2: no le piden A1', async () => {
  const { id, lessons, all } = await person({ start: 'A2' });
  assert.ok(lessons.length >= 5 && lessons.every((l) => l.level > 'A1'));
  assert.ok(lessons.length < all.length);
  await play(id, lessons.slice(0, 5));
  assert.equal((await open(id)).polys, 20);
});

test('mañana hay otro cofre, y cada zona horaria pide las lecciones de su día', async () => {
  const { id, lessons } = await person();
  await play(id, lessons.slice(0, 5));
  await open(id);
  // Pasó un día: el cobro y las lecciones quedan atrás.
  await db.query(
    `update public.poly_transactions set ref = $2 || ':' || ((now() at time zone $3)::date - 1)
      where user_id = $1 and reason = 'daily_loop'`,
    [id, COURSE, TZ],
  );
  await db.query(
    'update public.learning_sessions set local_date = local_date - 1 where user_id = $1',
    [id],
  );
  assert.equal((await chest(id)).opened, false);
  await notReady(open(id));
  await play(id, lessons.slice(5, 10));
  assert.equal((await open(id)).duplicate, false);
  for (const tz of ['Pacific/Kiritimati', 'Etc/GMT+12'])
    await open(id, COURSE, tz).catch((e) => assert.match(e.message, /daily_loop_not_ready/));
  // Ni con las zonas de las puntas hay más cobros que días con sus 5 lecciones.
  assert.deepEqual(await paid(id), { polys: 40, times: 2 });
});

test('otro curso, uno que no existe o null, no paga', async () => {
  const { id, lessons } = await person();
  await play(id, lessons.slice(0, 5));
  for (const course of ['fr-from-es', 'en-from-pt', 'xx-from-yy', '', null])
    await notReady(open(id, course));
});

test('sin sesión no se puede, y nadie llama a las funciones internas', async () => {
  await assert.rejects(as(db, 'anon', null, () => open(null)));
  const { id } = await person({ finished: false });
  for (const sql of [
    'public.daily_loop_config()',
    `public.daily_loop_complete('${COURSE}', current_date)`,
  ])
    await assert.rejects(app(id, `select ${sql} as r`), /permission denied/);
});

test('los demás motivos siguen entrando, y sincronizar no lo toca', async () => {
  const { id, lessons } = await person();
  await play(id, lessons.slice(0, 5));
  await open(id);
  await app(id, 'select public.sync_polys($1) as r', [TZ]);
  await db.query(`select public.poly_credit($1, 20, 'star_chest', '10')`, [id]);
  assert.deepEqual(await paid(id), { polys: 20, times: 1 });
});

test('volver atrás y aplicar de nuevo: no paga dos veces', async () => {
  const { id, lessons } = await person();
  await play(id, lessons.slice(0, 5));
  await open(id);
  const wallet = () => one('select balance from public.poly_wallets where user_id = $1', [id]);
  const before = await wallet();
  await db.exec(readRollback(FILE));
  await assert.rejects(chest(id), /does not exist/);
  await db.exec(readMigration(FILE));
  assert.equal((await open(id)).duplicate, true);
  assert.deepEqual(await wallet(), before);
});
