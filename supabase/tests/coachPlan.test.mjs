// Coach, etapa 2: el plan de la semana (20270421120000_coach_plan.sql + shared/coachPlan.ts +
// shared/coachPlanService.ts). Ejecuta lo mismo que la Edge Function coach-patterns.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

import { createDb, createUser, as } from './harness.mjs';
import { helpers, answerAll, rightAnswer, wrongAnswer, TZ, j } from './learningHelpers.mjs';
import {
  assertFreeSession,
  coachHome,
  startPlanDay,
  weekReview,
} from '../../shared/coachPlanService.ts';

const at = (path) => new URL(path, import.meta.url);
const read = (file) =>
  readFileSync(
    existsSync(at(`../pending/${file}`)) ? at(`../pending/${file}`) : at(`../migrations/${file}`),
    'utf8',
  );
const FILE = '20270421120000_coach_plan.sql';
const DOWN = readFileSync(at(`../rollback/${FILE.replace('.sql', '.down.sql')}`), 'utf8');

let db;
let h;
before(async () => {
  db = await createDb();
  await db.exec(read('20270420120000_coach_results.sql'));
  await db.exec(read(FILE));
  // El reloj de prueba del entorno de desarrollo: corre los datos de la persona hacia atrás.
  const dev = readFileSync(at('../../tools/dev-local/dev.sql'), 'utf8');
  await db.exec('create schema if not exists dev');
  await db.exec(dev.match(/create or replace function dev\.next_day[\s\S]*?\n\$\$;/)[0]);
  h = helpers(db);
  await mode('on');
});

const mode = (m) => db.query('update public.coach_settings set mode = $1', [m]);
const JSONB = new Set(['p_rows', 'p_payload', 'p_items', 'p_days', 'p_summary']);
/** Como admin.rpc de supabase-js. */
const rpc = (fn, args) =>
  h.service(async () => {
    const keys = Object.keys(args);
    const list = keys.map((k, i) => `${k} => $${i + 1}${JSONB.has(k) ? '::jsonb' : ''}`).join(', ');
    const values = keys.map((k) => (JSONB.has(k) ? j(args[k]) : args[k]));
    const sql =
      fn === 'coach_course'
        ? `select to_jsonb(r) as r from public.${fn}(${list}) r`
        : `select public.${fn}(${list}) as r`;
    return (await db.query(sql, values)).rows[0].r;
  });

let n = 0;
const learner = () => createUser(db, `coach-plan-${++n}-${randomUUID()}@test.dev`);
const grantPlus = (user) =>
  db.query(
    `insert into public.user_entitlements (user_id, entitlement, source) values ($1, 'plus', 'manual')`,
    [user],
  );
const home = (user, tz = TZ) => coachHome(rpc, user, tz);
const start = async (user, { day, id = randomUUID(), tz = TZ, diagnostic } = {}) => {
  const d = day ?? (await home(user, tz)).today.day;
  return startPlanDay(rpc, user, { sessionId: id, day: d, timeZone: tz, level: 'A1', diagnostic });
};
const finish = (user, s, right = () => true, tz = TZ, when = new Date()) =>
  as(db, 'authenticated', user, () =>
    h.call('coach_finish_session', [
      s.session_id,
      j(s.exercises.map((e, i) => ({ id: e.id, first: right(e, i), solved: true }))),
      when.toISOString(),
      tz,
    ]),
  );
const nextDay = (user, days = 1) => db.query('select dev.next_day($1, $2)', [user, days]);
const used = async (user) =>
  Number(
    (
      await h.one('select count(*) n from public.coach_sessions where user_id = $1 and trial', [
        user,
      ])
    ).n,
  );
const diagnosticAnswers = (plan, correct) =>
  plan.exercises.map((e) => {
    const value = correct ? e.answer : (e.payload.options?.find((o) => o !== e.answer) ?? 'zzz');
    return {
      exerciseId: e.id,
      correct,
      response: { kind: e.payload.options ? 'option' : 'text', value },
    };
  });

/** Una lección hecha de verdad, bien o mal. */
/** Un error de persona: en ordenar, dos palabras cambiadas (al revés entera no cuenta como error claro). */
function missed(s) {
  const answer = rightAnswer(s);
  if (answer.kind !== 'tokens' || answer.value.length < 3) return wrongAnswer(s);
  const [last, before, ...rest] = [...answer.value].reverse();
  return { ...answer, value: [...rest.reverse(), last, before] };
}

async function lesson(user, wrong = 0, skip = 0) {
  const { lesson_id: id } = await h.one(
    `select l.id as lesson_id from public.lessons l join public.curriculum_units u on u.id = l.unit_id
      where u.language_code = 'en' and l.is_published and u.course_code = (select active_course_code from public.profiles where id = $1)
      order by u.id, l.id offset $2 limit 1`,
    [user, skip],
  );
  await db.query(
    `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy,
       first_completed_at, last_completed_at) values ($1, $2, 1, 0.5, 0.5, now(), now())`,
    [user, id],
  );
  const session = randomUUID();
  await h.startLesson(user, session, id);
  const snaps = await h.snapshotsOf(user, session);
  let left = wrong;
  await h.submitLesson(
    user,
    session,
    id,
    answerAll(snaps, (s) =>
      left > 0 && (s.payload.options || s.payload.type === 'order_words') && left-- > 0
        ? missed(s)
        : rightAnswer(s),
    ),
  );
  return id;
}

/** Errores de una partida; `rows`: [kind, item, prompt, expected, given]. */
async function battle(user, rows, { opponent = 'Lucía', access = 'free' } = {}) {
  const id = randomUUID();
  for (const [kind, item, prompt, expected, given] of rows) {
    await db.query(
      `insert into public.battle_mistakes (user_id, battle_id, language_code, opponent_name, kind, item_id, prompt,
         expected, given) values ($1, $2, 'en', $3, $4, $5, $6, $7, $8)`,
      [user, id, opponent, kind, item, prompt, expected, given],
    );
  }
  if (access) {
    await db.query(
      `insert into public.battle_analyses (user_id, battle_id, access, local_date) values ($1, $2, $3, current_date)`,
      [user, id, access],
    );
  }
  return id;
}
const S = (item, prompt, expected, given) => ['sentence', item, prompt, expected, given];
/** Tres temas distintos: artículos, my/mi y verbo to be. */
const MANY = [
  S('s1', 'Es un médico', 'He is a doctor', 'He is doctor'),
  S('s2', 'Soy un estudiante', 'I am a student', 'I am student'),
  S('s3', 'Ella es una profesora', 'She is a teacher', 'She is teacher'),
  S('s4', 'Mi hermana es alta', 'My sister is tall', 'Mi sister is tall'),
  S('s5', 'Mi casa es grande', 'My house is big', 'Mi house is big'),
  S('s6', 'Tengo un auto rojo', 'I have a red car', 'I have a car red'),
  ['swipe', 'w-house', 'house', 'casa', null],
  ['swipe', 'w-dog', 'dog', 'perro', null],
];
async function many(user) {
  await lesson(user, 0);
  await battle(user, MANY);
}

test('apagado: no hay plan, y no se escribe nada', async () => {
  const user = await learner();
  await many(user);
  await mode('off');
  try {
    assert.deepEqual(await home(user), { enabled: false });
    await assert.rejects(start(user, { day: 1 }), /plan_off/);
    await assertFreeSession(rpc, user);
    assert.equal(
      (await h.all('select 1 from public.coach_items where user_id = $1', [user])).length,
      0,
    );
    // Sólo cuentas de prueba.
    await mode('testers');
    assert.deepEqual(await home(user), { enabled: false });
    await db.query('insert into public.coach_testers (user_id) values ($1)', [user]);
    assert.equal((await home(user)).enabled, true);
  } finally {
    await mode('on');
  }
});

test('sin lecciones hechas no hay plan', async () => {
  const user = await learner();
  const view = await home(user);
  assert.equal(view.started, false);
  assert.equal(view.plan, null);
});

test('muchos errores: la semana sale de sus temas reales y no cambia al volver a abrirla', async () => {
  const user = await learner();
  await many(user);
  const a = await home(user);
  assert.equal(a.counts.to_train, 8);
  assert.equal(a.counts.from_ranked, 8);
  assert.deepEqual(
    a.plan.days.map((d) => d.kind),
    ['topic', 'topic', 'check', 'topic', 'check', 'mistakes', 'before_after'],
  );
  const [d1, d2, d3, d4, d5, d6, d7] = a.plan.days;
  assert.ok(d1.title && d2.title && d4.title);
  assert.equal(new Set([d1.topic_key, d2.topic_key, d4.topic_key]).size, 3);
  assert.equal(d3.topic_key, d1.topic_key);
  assert.equal(d5.topic_key, d2.topic_key);
  assert.equal(d6.title, null);
  assert.equal(d7.title, null);
  assert.equal(d1.reason.opponent, 'Lucía');
  assert.deepEqual(
    a.plan.days.map((d) => d.locked),
    [false, false, true, true, true, true, true],
  );
  assert.equal(a.plan.intro.errors, 8);
  assert.deepEqual(a.today, { status: 'ready', day: 1, canAdvance: false });
  assert.deepEqual(await home(user), a);
  await as(db, 'authenticated', user, () => h.call('coach_intro_seen', [a.plan.id]));
  assert.equal((await home(user)).plan.intro, null);
});

test('0 errores: día 1 con las 6 preguntas; sin fallos no gasta, y el día queda hecho', async () => {
  const user = await learner();
  await lesson(user, 0);
  const view = await home(user);
  assert.ok(view.plan.days.every((d) => d.title === null));
  assert.equal(view.plan.intro, null);
  const id = randomUUID();
  const quiz = await start(user, { id });
  assert.equal(quiz.phase, 'diagnostic');
  const s = await start(user, { id, day: 1, diagnostic: diagnosticAnswers(quiz.plan, true) });
  assert.equal(s.phase, 'clean');
  assert.equal(await used(user), 0);
  assert.equal((await finish(user, s)).plan_day_done, true);
  const after = await home(user);
  assert.equal(after.trial_remaining, 2);
  assert.equal(after.today.status, 'done');
  assert.equal(after.plan.days[1].locked, false);
});

test('0 errores y falla en las preguntas: practica eso, gasta una y el día 3 lo comprueba', async () => {
  const user = await learner();
  await lesson(user, 0);
  const id = randomUUID();
  const quiz = await start(user, { id });
  const s = await start(user, { id, day: 1, diagnostic: diagnosticAnswers(quiz.plan, false) });
  assert.equal(s.phase, 'session');
  assert.ok(s.exercises.length >= 8 && s.exercises.length <= 12);
  assert.equal(await used(user), 1);
  await finish(user, s);
  const [d1, , d3] = (await home(user)).plan.days;
  assert.ok(d1.title);
  assert.equal(d3.topic_key, d1.topic_key);
});

for (const count of [1, 3]) {
  test(`${count} error(es): no inventa temas y el día 1 igual tiene práctica`, async () => {
    const user = await learner();
    await lesson(user, 0);
    await battle(user, MANY.slice(0, count));
    const view = await home(user);
    assert.equal(view.counts.to_train, count);
    assert.ok(view.plan.days[0].title);
    assert.equal(view.plan.days[1].title, null);
    const id = randomUUID();
    let s = await start(user, { id });
    if (s.phase === 'diagnostic') {
      s = await start(user, { id, day: 1, diagnostic: diagnosticAnswers(s.plan, true) });
    }
    assert.equal(s.phase, 'session');
    const own = Object.values(s.items).filter((i) => i.origin === 'ranked');
    assert.equal(own.length, count);
    assert.equal(await used(user), 1);
  });
}

test('gratis los dos primeros días y Plus desde el tercero; el día gasta aunque sea corto', async () => {
  const user = await learner();
  await many(user);
  const one = await start(user);
  assert.ok(one.exercises.length >= 8 && one.exercises.length <= 12);
  assert.equal(await used(user), 1);
  assert.equal((await finish(user, one)).plan_day_done, true);
  assert.equal((await home(user)).today.status, 'done');
  await nextDay(user);
  const two = await start(user);
  assert.equal(await used(user), 2);
  await finish(user, two);
  await nextDay(user);
  const view = await home(user);
  assert.deepEqual(view.today, { status: 'locked', day: 3, canAdvance: false });
  await assert.rejects(start(user), /coach_trial_exhausted/);
  // Al empezar Plus sigue donde estaba.
  await grantPlus(user);
  const three = await start(user);
  assert.equal(three.plan.day, 3);
  assert.equal(await used(user), 2);
});

test('una sesión corta (menos de 8) del plan también gasta', async () => {
  const user = await learner();
  await many(user);
  const view = await home(user);
  const payload = {
    exercises: [{ id: 'a', type: 'order_words' }],
    items: {},
    topicOf: {},
    topics: {},
  };
  await rpc('coach_start_plan_day', {
    p_user: user,
    p_session_id: randomUUID(),
    p_plan: view.plan.id,
    p_day: 1,
    p_tz: TZ,
    p_diagnostic: 0,
    p_payload: payload,
  });
  assert.equal(await used(user), 1);
});

test('sin Plus no hay otra puerta en un curso con plan; con Plus sí', async () => {
  const user = await learner();
  await many(user);
  await assert.rejects(assertFreeSession(rpc, user), /plan_only/);
  await grantPlus(user);
  await assertFreeSession(rpc, user);
});

test('ya gastó sus 2 gratis: ve su plan con el día 1 cerrado', async () => {
  const user = await learner();
  await many(user);
  for (let i = 0; i < 2; i++) {
    await db.query(
      `insert into public.coach_sessions (session_id, user_id, language_code, unit_ids, trial) values ($1, $2, 'en', '{x}', true)`,
      [randomUUID(), user],
    );
  }
  const view = await home(user);
  assert.equal(view.today.status, 'locked');
  assert.equal(view.today.day, 1);
  assert.ok(view.plan.days[0].title);
  assert.ok(view.plan.days.every((d) => d.locked));
});

test('a la mitad: el mismo día, la misma sesión (también en dos teléfonos)', async () => {
  const user = await learner();
  await many(user);
  const a = await start(user);
  const b = await start(user, { day: 1 });
  assert.equal(b.session_id, a.session_id);
  assert.equal(b.reused, true);
  assert.deepEqual(b.exercises, a.exercises);
  assert.equal(await used(user), 1);
});

test('a la mitad: otro día, mismo día del plan y tema, sesión nueva, sin gastar otra; la vieja llega tarde', async () => {
  const user = await learner();
  await many(user);
  const old = await start(user);
  await nextDay(user, 3);
  await battle(user, [S('s9', 'Él es un ingeniero', 'He is an engineer', 'He is engineer')], {
    opponent: 'Mateo',
  });
  const view = await home(user);
  assert.equal(view.today.day, 1);
  assert.equal(view.plan.days[0].topic_key, old.topicOf[old.exercises[0].id]);
  const fresh = await start(user);
  assert.notEqual(fresh.session_id, old.session_id);
  assert.equal(await used(user), 1);
  assert.ok(
    Object.values(fresh.items).some((i) => i.key === 'sentence:s9'),
    'con lo que falló desde entonces',
  );
  assert.equal((await finish(user, fresh)).plan_day_done, true);
  // El resultado de la vieja se guarda y no marca otro día.
  const late = await finish(user, old);
  assert.equal(late.saved, true);
  assert.equal(late.plan_day_done, false);
  const done = (await home(user)).plan.days.filter((d) => d.done_on);
  assert.equal(done.length, 1);
});

test('la limpieza a los 30 días no devuelve ni quita una gratis', async () => {
  const user = await learner();
  await many(user);
  const old = await start(user);
  await nextDay(user, 31);
  await battle(user, MANY);
  const fresh = await start(user);
  assert.equal(await used(user), 1);
  const row = await h.one(
    'select payload, trial from public.coach_sessions where session_id = $1',
    [old.session_id],
  );
  assert.equal(row.payload, null);
  assert.equal(row.trial, true);
  assert.equal((await finish(user, old)).saved, false);
  await finish(user, fresh);
  assert.equal((await home(user)).trial_remaining, 1);
});

test('los tres estados: Por entrenar → Te salió → Superado → si falla de nuevo, Por entrenar', async () => {
  const user = await learner();
  await grantPlus(user);
  await many(user);
  const one = await start(user);
  const first = await finish(user, one);
  const mine = Object.values(one.items).filter((i) => i.origin === 'ranked').length;
  assert.equal(first.counts.got_it, mine);
  assert.equal(first.counts.to_train, 8 - mine);
  assert.equal(first.counts.mastered, 0);
  assert.deepEqual(first.mastered, []);
  await nextDay(user);
  const two = await start(user);
  // Empieza por lo de antes.
  const [r1] = two.exercises;
  assert.equal(two.items[r1.id].review, true);
  assert.equal(two.items[r1.id].state, 1);
  const second = await finish(
    user,
    two,
    (e) => two.items[e.id].key !== two.items[two.exercises[1].id].key,
  );
  assert.equal(second.counts_before.mastered, 0);
  assert.equal(second.counts.mastered, 1);
  assert.deepEqual(second.mastered, [two.items[r1.id].key]);
  // La falla otra vez en una Ranked.
  const key = two.items[r1.id].key.split(':')[1];
  await nextDay(user);
  await battle(user, [MANY.find((m) => m[1] === key)]);
  assert.equal((await home(user)).counts.mastered, 0);
  const state = await h.one(
    'select state from public.coach_units($1, $2, $3) where item_key = $4',
    [user, 'en', 'es', two.items[r1.id].key],
  );
  assert.equal(state.state, 0);
});

test('un error no se cuenta dos veces: misma palabra en lección y Ranked, o el mismo ítem en dos partidas', async () => {
  const user = await learner();
  await lesson(user, 0);
  await battle(user, [MANY[6]]);
  await battle(user, [MANY[6]], { opponent: 'Mateo' });
  assert.equal((await home(user)).counts.to_train, 1);
  const { id: word } = await h.one(
    `select id from public.words where language_code = 'en' order by id limit 1`,
  );
  await battle(user, [['swipe', word, 'x', 'equis', null]]);
  await db.query(
    `insert into public.user_word_progress (user_id, word_id, seen_count, incorrect_count, stage) values ($1, $2, 3, 1, 0)
     on conflict (user_id, word_id) do update set seen_count = 3, incorrect_count = 1, stage = 0`,
    [user, word],
  );
  assert.equal((await home(user)).counts.to_train, 2);
});

test('errores de lecciones: cada ejercicio fallado se puede repetir, con lo que puso', async () => {
  const user = await learner();
  await lesson(user, 3);
  await home(user);
  const rows = await h.all(
    `select * from public.coach_items where user_id = $1 and origin = 'lesson'`,
    [user],
  );
  assert.ok(rows.length > 0);
  for (const r of rows) {
    assert.ok(r.exercise && r.given && r.expected && r.lesson_title && r.failed_at);
    assert.equal(r.fails, 1);
  }
  // Volver a abrir no suma.
  await home(user);
  assert.deepEqual(
    (await h.all('select fails from public.coach_items where user_id = $1', [user])).map(
      (r) => r.fails,
    ),
    rows.map(() => 1),
  );
});

test('una versión nueva del corrector: una respuesta que ahora vale deja de ser un error, sin borrarla', async () => {
  const user = await learner();
  for (let skip = 0; skip < 4; skip += 1) await lesson(user, 99, skip);
  await home(user);
  const [row] = await h.all(
    `select i.*, ec.item_id as exercise_item, ec.given_text as value from public.coach_items i
       join public.error_classifications ec on ec.user_id = i.user_id
      where i.user_id = $1 and ec.given_text = i.given and i.kind = 'order_words' limit 1`,
    [user],
  );
  assert.ok(row, 'hay una frase mal ordenada con lo que puso');
  await db.exec('alter table public.exercise_item_versions disable trigger user');
  await db.query(
    `update public.exercise_item_versions v set accepted_answers = array_append(v.accepted_answers, $2)
       from public.exercise_items e where e.id = $1 and v.id = e.current_version_id`,
    [row.exercise_item, row.value],
  );
  const states = () =>
    h.all('select 1 from public.coach_units($1, $2, $3) where item_key = $4', [
      user,
      'en',
      'es',
      row.item_key,
    ]);
  assert.equal((await states()).length, 1);
  await db.query(`update public.coach_item_sync set version = 'vieja' where user_id = $1`, [user]);
  await home(user);
  assert.deepEqual(await states(), []);
  const again = await h.one(
    'select excused from public.coach_items where user_id = $1 and item_key = $2',
    [user, row.item_key],
  );
  assert.equal(again.excused, true);
});

test('los errores nuevos no cambian hoy ni mañana; el día 4 sí mientras falte', async () => {
  const user = await learner();
  await grantPlus(user);
  await lesson(user, 0);
  await battle(user, MANY.slice(0, 5));
  const a = (await home(user)).plan.days;
  assert.equal(a[3].title, null);
  await battle(user, [MANY[5]], { opponent: 'Mateo' });
  const b = (await home(user)).plan.days;
  assert.equal(b[0].topic_key, a[0].topic_key);
  assert.equal(b[1].topic_key, a[1].topic_key);
  assert.ok(b[3].topic_key);
});

test('los de comprobar piden otro día; se puede adelantar uno', async () => {
  const user = await learner();
  await grantPlus(user);
  await many(user);
  await finish(user, await start(user));
  let view = await home(user);
  assert.deepEqual(view.today, { status: 'done', day: 2, canAdvance: true });
  await finish(user, await start(user));
  view = await home(user);
  assert.deepEqual(view.today, { status: 'done', day: 3, canAdvance: false });
  await assert.rejects(start(user), /plan_wait/);
  await nextDay(user);
  assert.equal((await start(user)).plan.kind, 'check');
});

test('el día cambia según la zona horaria de la persona', async () => {
  const user = await learner();
  await grantPlus(user);
  await many(user);
  const [far, near] = ['Pacific/Kiritimati', 'Pacific/Niue']; // UTC+14 y UTC−11: siempre otra fecha.
  await finish(user, await start(user, { tz: near }), () => true, near);
  assert.equal((await home(user, near)).today.status, 'done');
  assert.equal((await home(user, far)).today.status, 'ready');
});

test('la semana entera: antes y ahora, y la siguiente empieza por lo que todavía cuesta', async () => {
  const user = await learner();
  await grantPlus(user);
  await many(user);
  const weekOne = await home(user);
  const hard = weekOne.plan.days[1].topic_key;
  let last;
  for (let day = 1; day <= 7; day++) {
    let s = await start(user, { day });
    if (s.phase === 'diagnostic') {
      s = await start(user, { id: s.session_id, day, diagnostic: diagnosticAnswers(s.plan, true) });
    }
    assert.equal(s.plan.day, day);
    assert.ok(
      s.exercises.length >= 5 && s.exercises.length <= 12,
      `día ${day}: ${s.exercises.length}`,
    );
    assert.equal(
      new Set(Object.values(s.items).map((i) => i.unit ?? i.key)).size,
      s.exercises.length,
    );
    last = s;
    const r = await finish(user, s, (e) => s.topicOf[e.id] !== hard);
    assert.equal(r.plan_day_done, true);
    await nextDay(user);
  }
  assert.ok(last.review.phrases.length > 0);
  assert.ok(last.review.topics.some((t) => t.title && t.total >= 3));
  const next = await home(user);
  assert.equal(next.plan.week, 2);
  assert.equal(next.plan.intro, null);
  assert.equal(next.plan.days[0].topic_key, hard);
  assert.ok(next.counts.mastered > 0);
  assert.equal(
    next.plan.days.filter((d) => d.topic_key === weekOne.plan.days[0].topic_key).length,
    0,
  );
  assert.ok(await weekReview(rpc, user));
});

test('un error bloqueado de Ranked no muestra sus palabras ni da tema', async () => {
  const user = await learner();
  await lesson(user, 0);
  await battle(user, MANY, { access: null });
  const view = await home(user);
  assert.equal(view.counts.to_train, 8);
  assert.ok(view.plan.days.every((d) => d.title === null));
  const list = await as(db, 'authenticated', user, () => h.call('coach_errors', []));
  assert.equal(list.items.length, 8);
  for (const i of list.items) {
    assert.equal(i.locked, true);
    assert.equal(i.opponent, 'Lucía');
    assert.equal(i.given ?? i.expected ?? i.prompt ?? i.topic, null);
    assert.ok(!JSON.stringify(i).includes('s1'));
  }
});

test('detalle de un tema: dónde lo falló y cómo le va', async () => {
  const user = await learner();
  await many(user);
  const s = await start(user);
  await finish(user, s);
  const key = (await home(user)).plan.days[0].topic_key;
  const d = await as(db, 'authenticated', user, () => h.call('coach_topic_detail', [key]));
  assert.equal(d.state, 1);
  assert.ok(d.items.length > 0);
  assert.equal(d.items[0].opponent, 'Lucía');
  assert.equal(d.days.length, 1);
  assert.equal(d.days[0].correct, d.days[0].total);
});

test('nadie toca lo ajeno, y la app no ejecuta lo del servidor', async () => {
  const [a, b] = [await learner(), await learner()];
  await many(a);
  const s = await start(a);
  await assert.rejects(start(b, { id: s.session_id, day: 1 }), /session_conflict/);
  assert.equal((await finish(b, s)).saved, false);
  for (const sql of [
    'select * from public.coach_items',
    'select * from public.coach_plans',
    `select public.coach_counts('${a}', 'en', 'es')`,
    `select public.coach_plan_context('${a}', null, true)`,
  ]) {
    await assert.rejects(
      as(db, 'authenticated', b, () => db.query(sql)),
      /permission denied/,
    );
  }
});

test('vuelta atrás y otra vez adelante: las gratis gastadas y los resultados quedan', async () => {
  const user = await learner();
  await many(user);
  const s = await start(user);
  await finish(user, s);
  await db.exec(DOWN);
  assert.equal(await used(user), 1);
  assert.ok(
    (await h.all('select 1 from public.coach_item_results where user_id = $1', [user])).length > 0,
  );
  await as(db, 'authenticated', user, () => h.call('get_coach_status', []));
  await db.exec(read(FILE));
  await mode('on');
  // Los números se rearman solos con los resultados guardados.
  assert.ok((await home(user)).counts.got_it > 0);
});
