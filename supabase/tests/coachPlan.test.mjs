// Coach, etapa 2: el plan de la semana (20270421120000_coach_plan.sql + shared/coachPlan.ts +
// shared/coachPlanService.ts). Ejecuta lo mismo que la Edge Function coach-patterns.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { as } from './harness.mjs';
import { TZ } from './learningHelpers.mjs';
import { coachWorld, readMigration, readRollback, redoFrom, undoTo } from './coachHelpers.mjs';
import { countsAfter, revengeOf } from '../../shared/coachPlan.ts';
import { assertFreeSession, weekReview } from '../../shared/coachPlanService.ts';

const FILE = '20270421120000_coach_plan.sql';

const {
  db,
  h,
  mode,
  rpc,
  n,
  learner,
  grantPlus,
  home,
  start,
  finish,
  nextDay,
  used,
  diagnosticAnswers,
  lesson,
  battle,
  S,
  MANY,
  many,
} = await coachWorld();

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

test('0 errores: día 1 con las 6 preguntas; sin fallos, el día es de palabras nuevas', async () => {
  const user = await learner();
  await lesson(user, 0);
  const view = await home(user);
  assert.ok(view.plan.days.every((d) => d.title === null));
  assert.equal(view.plan.intro, null);
  const id = randomUUID();
  const quiz = await start(user, { id });
  assert.equal(quiz.phase, 'diagnostic');
  assert.equal(view.ask_first, true);
  assert.equal(await used(user), 0);
  const s = await start(user, { id, day: 1, diagnostic: diagnosticAnswers(quiz.plan, true) });
  assert.equal(s.phase, 'session');
  assert.deepEqual(s.found, { errors: 0, right: 6, of: 6, rows: [] });
  assert.equal(s.newWords.length, 5);
  assert.ok(Object.values(s.items).every((i) => i.new));
  assert.equal(await used(user), 1);
  assert.equal((await finish(user, s)).plan_day_done, true);
  const after = await home(user);
  assert.equal(after.trial_remaining, 1);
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
  const missed = two.items[two.exercises[1].id].key;
  const second = await finish(user, two, (e) => two.items[e.id].key !== missed);
  // Cuántas comprueba el día 2 cambia con el sorteo: se superan justo las que ya le habían salido.
  const beaten = Object.values(two.items)
    .filter((i) => i.state === 1 && i.key !== missed)
    .map((i) => i.key);
  assert.ok(beaten.includes(two.items[r1.id].key));
  assert.equal(second.counts_before.mastered, 0);
  assert.equal(second.counts.mastered, beaten.length);
  assert.deepEqual([...second.mastered].sort(), beaten.sort());
  // La falla otra vez en una Ranked.
  const key = two.items[r1.id].key.split(':')[1];
  await nextDay(user);
  await battle(user, [MANY.find((m) => m[1] === key)]);
  assert.equal((await home(user)).counts.mastered, beaten.length - 1);
  const state = await h.one(
    'select state from public.coach_units($1, $2, $3) where item_key = $4',
    [user, 'en', 'es', two.items[r1.id].key],
  );
  assert.equal(state.state, 0);
});

test('un tema con 80 % o más bien sigue avanzando aunque una frase del Coach quede por entrenar', async () => {
  const user = await learner();
  await grantPlus(user);
  await many(user);
  const s = await start(user);
  const key = s.topicKey;
  const of = s.exercises.filter((e) => s.topicOf[e.id] === key);
  const one = of.find((e) => s.items[e.id].origin === 'coach');
  assert.ok(of.length >= 5 && one, `${of.length} del tema`);
  await finish(user, s, (e) => e.id !== one.id);
  const view = await home(user);
  assert.equal(view.plan.days[0].state, 1);
  assert.ok(view.counts.to_train > 0);
  // Y la semana sigue contando sólo lo que falló en lecciones y Ranked.
  const { state } = await h.one(
    'select state from public.coach_topic_states($1, $2, $3) where topic_key = $4',
    [user, 'en', 'es', key],
  );
  assert.equal(state, 1);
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
  assert.deepEqual(view.today, { status: 'done', day: 2, canAdvance: true, plusToday: false });
  await finish(user, await start(user));
  view = await home(user);
  assert.deepEqual(view.today, { status: 'done', day: 3, canAdvance: false, plusToday: false });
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

test('sin Plus el Coach muestra todos los errores de Ranked, con sus temas y sus frases', async () => {
  const user = await learner();
  await lesson(user, 0);
  // Sólo jugó Ranked y nunca abrió el análisis de la partida.
  await battle(user, MANY, { access: null });
  const first = await home(user);
  assert.equal(first.plus, false);
  assert.equal(first.counts.to_train, 8);
  assert.equal(first.plan.intro.errors, 8);
  assert.equal(first.plan.intro.rows.length, 3);
  assert.ok(first.plan.intro.rows.every((r) => r.wrong?.text));
  assert.ok(first.plan.days.filter((d) => d.topic_key).length >= 2);
  const list = await as(db, 'authenticated', user, () => h.call('coach_errors', []));
  assert.equal(list.items.length, 8);
  assert.ok(list.items.every((i) => i.expected && i.opponent === 'Lucía' && !('locked' in i)));
  const topic = await as(db, 'authenticated', user, () =>
    h.call('coach_topic_detail', [first.plan.days[0].topic_key]),
  );
  assert.ok(topic.items.length > 0 && topic.items.every((i) => i.expected));
  // La sesión gratis también los entrena.
  const day = await start(user, {});
  assert.equal(await used(user), 1);
  assert.ok(day.exercises.some((e) => day.items[e.id].origin === 'ranked'));
  // El análisis de la partida, fuera del Coach, sigue como estaba.
  const analysis = await h.one(
    `select count(*)::int as n from public.battle_analyses where user_id = $1`,
    [user],
  );
  assert.equal(analysis.n, 0);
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
  await undoTo(db, FILE);
  assert.equal(await used(user), 1);
  assert.ok(
    (await h.all('select 1 from public.coach_item_results where user_id = $1', [user])).length > 0,
  );
  await as(db, 'authenticated', user, () => h.call('get_coach_status', []));
  await redoFrom(db, FILE);
  await mode('on');
  // Los números se rearman solos con los resultados guardados.
  assert.ok((await home(user)).counts.got_it > 0);
});

test('una frase de Ranked que hoy vale en ese orden no es un error, y el Coach acepta todos los que valen', async () => {
  const user = await learner();
  await db.query(
    `insert into public.ranked_bank_sentences (id, language_code, level, tokens, answer, accepted_answers, translations, is_published)
     values ('en.rb.t.now', 'en', 'B1', '{He,is,writing,now}', 'He is writing now.', '{"Now he is writing."}', '{"es":"Está escribiendo"}', true)`,
  );
  const N = (given) => S('en.rb.t.now', 'Está escribiendo', 'He is writing now.', given);
  await battle(user, [N('Now he is writing')]);
  const before = (await home(user)).counts;
  assert.equal(before.to_train, 0);
  const row = () =>
    h.one(
      `select excused, fails from public.coach_items where user_id = $1 and item_key = 'sentence:en.rb.t.now'`,
      [user],
    );
  assert.equal((await row()).excused, true);
  // La falla de verdad en otra partida: ahora sí, y cuenta una sola.
  await battle(user, [N('He writing is now')]);
  assert.equal((await home(user)).counts.to_train, 1);
  assert.deepEqual(await row(), { excused: false, fails: 1 });
  const ctx = await rpc('coach_plan_context', { p_user: user, p_tz: TZ, p_materials: true });
  assert.deepEqual(ctx.items.find((i) => i.key === 'sentence:en.rb.t.now').accepted, [
    'Now he is writing.',
  ]);
});

test('sonó «meet» y eligió el significado de «meat»: suena igual, no es un error', async () => {
  const user = await learner();
  const word = (text) =>
    h.one(
      `select w.id, w.translation_es as t from public.words w left join public.courses c on c.code = w.course_code
            where w.language_code = 'en' and w.text = $1 and coalesce(c.source_language, 'es') = 'es' limit 1`,
      [text],
    );
  const see = await word('see');
  const sea = await word('sea');
  const other = await word('book');
  await battle(user, [['audio', see.id, 'see', see.t, sea.t]]);
  assert.equal((await home(user)).counts.to_train, 0);
  await battle(user, [['audio', see.id, 'see', see.t, other.t]]);
  assert.equal((await home(user)).counts.to_train, 1);
});

for (const [name, right] of [
  ['todo bien', () => true],
  ['todo mal', () => false],
  ['mitad y mitad', (_, i) => i % 2 === 0],
]) {
  test(`el contador de la sesión termina en el número del servidor: ${name}, tres días`, async () => {
    const user = await learner();
    await grantPlus(user);
    await lesson(user, 3);
    await battle(user, MANY);
    for (let day = 1; day <= 3; day++) {
      const s = await start(user);
      const tries = new Map(s.exercises.map((e, i) => [e.id, right(e, i)]));
      const today = (
        await rpc('coach_plan_context', { p_user: user, p_tz: TZ, p_materials: false })
      ).today;
      const expected = countsAfter(s.counts, s.items, tries, today);
      const result = await finish(user, s, right);
      const { mastered, got_it, to_train, from_ranked, from_lessons } = result.counts;
      assert.deepEqual({ mastered, got_it, to_train, from_ranked, from_lessons }, expected);
      assert.equal(
        mastered + got_it + to_train,
        s.counts.mastered + s.counts.got_it + s.counts.to_train + newErrors(s, tries),
      );
      await nextDay(user);
    }
  });
}
/** Lo que todavía no era un error suyo y falló hoy: entra a la suma. */
const newErrors = (s, tries) =>
  [...tries].filter(([id, ok]) => !ok && s.items[id].state == null).length;

test('los de una misma partida van juntos, y lo de otro día abre la sesión', async () => {
  const user = await learner();
  await lesson(user, 2);
  await battle(user, MANY.slice(0, 4), { opponent: 'Lucía' });
  await battle(
    user,
    [
      S('s9', 'Él es mi amigo', 'He is my friend', 'He is mi friend'),
      ['swipe', 'w-cat', 'cat', 'gato', 'perro'],
    ],
    { opponent: 'Lucas' },
  );
  const s = await start(user);
  const runs = [];
  for (const e of s.exercises) {
    const id = revengeOf(s.items[e.id]) ?? e.id;
    if (runs.at(-1) !== id) runs.push(id);
  }
  assert.equal(new Set(runs).size, runs.length);
  assert.ok(new Set(Object.values(s.items).map((i) => i.opponent)).size >= 2);
  assert.deepEqual(
    s.exercises.map((e) => e.position),
    s.exercises.map((_, i) => i + 1),
  );
  await finish(user, s);
  await nextDay(user);
  const two = await start(user);
  assert.ok(two.items[two.exercises[0].id].review);
});

test('con 1 o 2 errores: primero las 6 preguntas, y la semana queda armada antes de practicar', async () => {
  const user = await learner();
  await lesson(user, 0);
  await battle(user, MANY.slice(0, 1));
  const before = await home(user);
  assert.equal(before.ask_first, true);
  assert.equal(before.plan.intro, null);
  const id = randomUUID();
  const quiz = await start(user, { id });
  assert.equal(quiz.phase, 'diagnostic');
  // Salir en las preguntas no gasta ni cambia nada.
  assert.equal(await used(user), 0);
  assert.equal((await home(user)).ask_first, true);
  const good = diagnosticAnswers(quiz.plan, true);
  const bad = diagnosticAnswers(quiz.plan, false);
  const diagnostic = good.map((a, i) => (i < 2 ? bad[i] : a));
  const s = await start(user, { id, day: 1, diagnostic });
  assert.equal(s.found.errors, 3);
  assert.equal(s.found.right, 4);
  assert.deepEqual(
    s.found.rows.map((r) => r.day),
    [1, 2, 4],
  );
  assert.ok(s.found.rows.every((r) => r.title && r.wrong?.text));
  // Los mismos temas y días que muestra la pestaña, sin haber practicado todavía.
  const after = await home(user);
  assert.equal(after.ask_first, false);
  assert.deepEqual(
    [1, 2, 4].map((d) => after.plan.days[d - 1].title),
    s.found.rows.map((r) => r.title),
  );
  assert.ok(after.focus.text);
  // «Empezar» retoma la misma sesión, sin gastar otra ni volver a preguntar.
  const again = await start(user, { day: 1 });
  assert.equal(again.session_id, s.session_id);
  assert.equal(again.reused, true);
  assert.equal(again.found, undefined);
  assert.equal(await used(user), 1);
  await nextDay(user);
  assert.equal((await start(user, { day: 1 })).phase, 'session');
  assert.equal(await used(user), 1);
});

test('con 3 errores: la presentación con sus frases, y el día 1 sin preguntas', async () => {
  const user = await learner();
  await lesson(user, 0);
  await battle(user, MANY.slice(0, 1));
  assert.equal((await home(user)).plan.intro, null);
  await battle(user, MANY.slice(3, 4).concat(MANY.slice(5, 6)));
  const view = await home(user);
  assert.equal(view.ask_first, false);
  assert.equal(view.plan.intro.errors, 3);
  assert.ok(view.plan.intro.rows.length > 0);
  assert.equal((await start(user)).phase, 'session');
});

test('la frase de la tarjeta es suya, está en la sesión de hoy y no trae la correcta', async () => {
  const user = await learner();
  await grantPlus(user);
  await many(user);
  for (let day = 1; day <= 7; day++) {
    const { focus } = await home(user);
    const s = await start(user);
    if (focus) {
      const item = Object.values(s.items).find((i) => i.given && focus.text.includes(i.given));
      assert.ok(item, `día ${day}: ${focus.text}`);
      assert.notEqual(focus.text, item.expected);
      assert.deepEqual(
        Object.keys(focus).filter((k) => !['text', 'word', 'why', 'on'].includes(k)),
        [],
      );
    }
    await finish(user, s, (_, i) => i % 4 !== 1);
    await nextDay(user);
  }
});

const cook = (from, to, tail = '') =>
  Array.from({ length: to - from + 1 }, (_, k) => k + from).map((n) => [
    'sentence',
    `n${n}${tail}`,
    `Es un ${n}`,
    `She is a cook ${n}${tail}`,
    `She is cook ${n}${tail}`,
  ]);

test('errores nuevos: vuelve cada 10, desde otro día, y no repite los que ya vio', async () => {
  const user = await learner();
  await many(user);
  const first = await home(user);
  assert.ok(first.plan.intro);
  assert.equal(first.news, null);
  const seen = () =>
    as(db, 'authenticated', user, () =>
      db.query('select public.coach_intro_seen($1)', [first.plan.id]),
    );
  await seen();
  assert.equal((await home(user)).plan.intro, null);
  await nextDay(user);
  // Volver a fallar los de antes no es nada nuevo.
  await battle(user, MANY.slice(0, 6));
  assert.equal((await home(user)).news, null);
  // Cuentan los de lecciones y los de Ranked, juntos.
  const { to_train: before } = (await home(user)).counts;
  await lesson(user, 1, 3);
  const learned = (await home(user)).counts.to_train - before;
  assert.ok(learned > 0, 'la lección sumó errores');
  await battle(user, cook(1, 9 - learned));
  assert.equal((await home(user)).news, null);
  await battle(user, cook(10 - learned, 10 - learned));
  const { news, plan } = await home(user);
  assert.equal(news.errors, 10);
  assert.ok(news.rows.length > 0 && news.rows.every((r) => r.wrong.text));
  // El día al que va existe y falta hacerlo.
  for (const r of news.rows) assert.equal(plan.days[r.day - 1].done_on, null);
  await seen();
  assert.equal((await home(user)).news, null);
  // El mismo día no vuelve, aunque junte otros 10.
  await battle(user, cook(1, 10, 'b'));
  assert.equal((await home(user)).news, null);
  await nextDay(user);
  assert.equal((await home(user)).news.errors, 10);
});

test('con las sesiones gratis gastadas los errores nuevos vuelven igual, y hoy pide Plus', async () => {
  const user = await learner();
  await many(user);
  const first = await home(user);
  for (let d = 0; d < 2; d++) {
    await finish(user, await start(user, {}));
    await nextDay(user);
  }
  assert.equal(await used(user), 2);
  // Empezó sin pasar por la presentación: igual vuelve con los nuevos, contados desde que se armó la semana.
  await battle(user, cook(1, 10, 'a'), { access: null });
  assert.equal((await home(user)).news.errors, 10);
  await as(db, 'authenticated', user, () =>
    db.query('select public.coach_intro_seen($1)', [first.plan.id]),
  );
  await nextDay(user);
  await battle(user, cook(1, 10), { access: null });
  const view = await home(user);
  assert.equal(view.today.status, 'locked');
  assert.equal(view.news.errors, 10);
  assert.ok(view.news.rows[0].wrong.text);
});

test('con Plus las 6 preguntas tampoco se repiten: ni al volver, ni al otro día', async () => {
  const user = await learner();
  await grantPlus(user);
  await lesson(user, 0);
  assert.equal((await home(user)).ask_first, true);
  const id = randomUUID();
  const quiz = await start(user, { id });
  assert.equal((await home(user)).ask_first, true, 'salir en las preguntas no guarda nada');
  const right = diagnosticAnswers(quiz.plan, true);
  const [miss] = diagnosticAnswers(quiz.plan, false);
  const s = await start(user, { id, day: 1, diagnostic: [miss, ...right.slice(1)] });
  assert.equal(s.found.right, 5);
  const view = await home(user);
  assert.equal(view.ask_first, false);
  assert.equal(view.plan.days[0].title, s.found.rows[0].title);
  await nextDay(user);
  const later = await start(user);
  assert.equal(later.phase, 'session');
  assert.equal(later.plan.title, s.found.rows[0].title);
});

test('sin «Seguir entrenando» la semana sigue: palabras nuevas, y la que falla vuelve', async () => {
  await db.exec(readRollback('20270428120000_coach_extra.sql'));
  try {
    const user = await learner();
    await lesson(user, 0);
    const id = randomUUID();
    const quiz = await start(user, { id });
    const s = await start(user, { id, diagnostic: diagnosticAnswers(quiz.plan, true) });
    assert.equal(s.newWords.length, 5);
    const waiting = await home(user);
    assert.equal(waiting.focus, null);
    assert.equal(waiting.fresh, true);
    const missed = s.items[s.exercises[0].id].unit;
    await finish(user, s, (e) => s.items[e.id].unit !== missed);
    await nextDay(user);
    const view = await home(user);
    assert.equal(view.counts.to_train, 1);
    assert.equal(view.fresh, false);
    const two = await start(user);
    assert.ok(Object.values(two.items).some((i) => i.unit === missed && !i.new));
  } finally {
    await db.exec(readMigration('20270428120000_coach_extra.sql'));
  }
});
