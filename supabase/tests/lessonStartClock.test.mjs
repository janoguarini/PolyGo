// La lección se guarda aunque el teléfono tenga mal la hora (20270522120000_lesson_start_clock).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { gradeLessonAttempts, LEARNING_GRADER } from '../../shared/learningSession.ts';
import { ENERGY } from '../../shared/energy.ts';
import { as, createDb } from './harness.mjs';
import { applyAndRehearse, readMigration, readRollback } from './coachHelpers.mjs';
import { answerAll, helpers, j, TZ } from './learningHelpers.mjs';

const FILE = '20270522120000_lesson_start_clock.sql';
const SIGNATURE =
  'public.learning_submit_graded(uuid, uuid, text, timestamptz, text, jsonb, jsonb, jsonb)';
const MIN = 60;
const HOUR = 3600;
const DAY = 86_400;
let db;
let h;
let lesson;
let acl;

before(async () => {
  db = await createDb();
  h = helpers(db);
  acl = () =>
    h.one(
      `select proacl::text, prosecdef, proconfig::text, md5(prosrc) h from pg_proc where oid = $1::regprocedure`,
      [SIGNATURE],
    );
  const live = await acl();
  await applyAndRehearse(db, FILE);
  const now = await acl();
  assert.deepEqual({ ...now, h: null }, { ...live, h: null }, 'mismos permisos');
  lesson = (
    await h.one(`select l.id from public.lessons l join public.curriculum_units u on u.id = l.unit_id
      where u.language_code = 'en' and u.is_published and l.is_published
      order by (u.level = 'A1') desc, u.position, l.position limit 1`)
  ).id;
});

/** Una sesión que el servidor presentó hace `presented` segundos. */
async function open(presented, user) {
  const id = user ?? (await h.learner());
  const session = randomUUID();
  await h.startLesson(id, session, lesson);
  // Las presentaciones son inmutables: sólo en esta base desechable se apaga su trigger.
  await db.exec('alter table public.exercise_presentations disable trigger user');
  await db.query(
    `update public.exercise_presentations set presented_at = now() - make_interval(secs => $2) where session_id = $1`,
    [session, presented],
  );
  await db.exec('alter table public.exercise_presentations enable trigger user');
  return { id, session };
}
/** El envío, con la hora de inicio que dice el teléfono: `offset` segundos respecto de ahora. */
const submit = ({ id, session }, offset) =>
  h.service(async () => {
    const snaps = await h.call('learning_session_presentations', [id, session]);
    const graded = gradeLessonAttempts(snaps, answerAll(snaps));
    return h.call('learning_submit_graded', [
      id,
      session,
      lesson,
      new Date(Date.now() + offset * 1000).toISOString(),
      TZ,
      j(graded.attempts),
      j(graded.gradings),
      j(LEARNING_GRADER),
    ]);
  });
const energy = async (id) =>
  (await as(db, 'authenticated', id, () => h.one('select public.get_energy() r'))).r.energy;
const saved = ({ id }) =>
  h.all(
    `select id, duration_seconds d, started_at, completed_at from public.learning_sessions where user_id = $1`,
    [id],
  );
const times = async ({ id }) =>
  (
    await h.one(
      'select sum(times_completed)::int n from public.user_lesson_progress where user_id = $1',
      [id],
    )
  ).n;
const near = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) <= 5, `${actual} s, se esperaban ${expected}`);

for (const [name, offset] of [
  ['10 minutos adelantado', 10 * MIN],
  ['1 día adelantado', DAY],
  ['5 horas atrasado', -5 * HOUR],
]) {
  test(`reloj ${name}: se guarda una vez, gasta una energía, y reenviarla responde duplicate`, async () => {
    const s = await open(4 * MIN);
    // Terminó en 4 minutos; el teléfono corre la hora de inicio lo mismo que su reloj.
    const r = await submit(s, offset - 4 * MIN);
    assert.equal(r.duplicate, false);
    assert.equal(r.energy_left, ENERGY.max - ENERGY.lessonCost);
    const [row, ...rest] = await saved(s);
    assert.equal(rest.length, 0);
    near(row.d, 4 * MIN);
    const { p } = await h.one(
      'select min(presented_at) p from public.exercise_presentations where session_id = $1',
      [s.session],
    );
    assert.equal(
      row.started_at.getTime(),
      p.getTime(),
      'queda guardada la hora de la presentación',
    );

    const again = await submit(s, offset - 4 * MIN);
    assert.equal(again.duplicate, true);
    assert.equal(again.verdicts.length, r.verdicts.length);
    assert.equal((await saved(s)).length, 1);
    assert.equal(await times(s), 1);
    assert.equal(await energy(s.id), ENERGY.max - ENERGY.lessonCost);
  });
}

test('reloj bien: la misma hora y la misma duración que antes de la migración', async () => {
  const play = async () => {
    const s = await open(6 * MIN);
    // Abrió la pantalla 2 minutos después de que se presentara (precargada).
    await submit(s, -4 * MIN);
    const [row] = await saved(s);
    near((row.completed_at - row.started_at) / 1000, 4 * MIN);
    return row.d;
  };
  const now = await play();
  await db.exec(readRollback(FILE));
  const old = await play();
  await db.exec(readMigration(FILE));
  near(now, old);
  near(now, 4 * MIN);
});

test('retomada: presentada hace 5 horas, 10 minutos jugados y reloj bien, se guarda como hoy', async () => {
  const s = await open(5 * HOUR);
  assert.equal((await submit(s, -10 * MIN)).duplicate, false);
  near((await saved(s))[0].d, 10 * MIN);
});

test('empezada y presentada hace más de 3 horas: se rechaza y no gasta nada', async () => {
  for (const offset of [-4 * HOUR, -5 * HOUR]) {
    const s = await open(4 * HOUR);
    await assert.rejects(submit(s, offset), /invalid_started_at/);
    assert.deepEqual(await saved(s), []);
    assert.equal(await energy(s.id), ENERGY.max);
  }
});

test('demasiado rápido: lesson_too_fast, con el reloj bien o mal', async () => {
  for (const offset of [0, DAY, -5 * HOUR]) {
    const s = await open(2);
    await assert.rejects(submit(s, offset), /lesson_too_fast/);
    assert.deepEqual(await saved(s), []);
  }
});

test('sin energía: no_energy, no queda nada a medias, y al recuperarla se guarda la misma', async () => {
  const s = await open(4 * MIN);
  const units = (n) =>
    db.query(
      `insert into public.user_energy (user_id, units, anchor_at) values ($1, $2, now())
       on conflict (user_id) do update set units = excluded.units, anchor_at = excluded.anchor_at`,
      [s.id, n],
    );
  await units(0);
  await assert.rejects(submit(s, DAY), /no_energy/);
  assert.deepEqual(await saved(s), []);
  await units(1);
  assert.equal((await submit(s, DAY)).duplicate, false);
  assert.equal((await saved(s)).length, 1);
});

test('antes de la migración, con el reloj mal se rechazaba; deshacer deja la función de producción', async () => {
  const undone = await open(4 * MIN);
  await db.exec(readRollback(FILE));
  assert.equal((await acl()).h, '0b8bfc210ed2380a200b89d9b43e29ef');
  await assert.rejects(submit(undone, 10 * MIN), /invalid_started_at/);
  await db.exec(readMigration(FILE));
  // La que había quedado sin guardar en el teléfono entra al reenviarse.
  assert.equal((await submit(undone, 10 * MIN)).duplicate, false);
});

test('si la función no es la esperada, no se aplica nada', async () => {
  await db.exec(readRollback(FILE));
  const { d } = await h.one('select pg_get_functiondef($1::regprocedure) d', [SIGNATURE]);
  await db.exec(d.replace('v_n integer;', 'v_n integer; -- otra'));
  await assert.rejects(db.exec(readMigration(FILE)), /no es la definición esperada/);
  await db.exec(d);
  await db.exec(readMigration(FILE));
});
