// Coach, etapa 1 del plan semanal (20270420120000_coach_results.sql + shared/coachStart.ts): empezar una
// sesión sin gastar de más, resultado por tema, racha y origen de cada error. Ejecuta lo mismo que la
// Edge Function coach-patterns (action 'start'), con las mismas funciones SQL como service_role.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

import { createDb, createUser, as } from './harness.mjs';
import { helpers, answerAll, wrongAnswer, TZ, j } from './learningHelpers.mjs';
import { buildFocusPlan } from '../../shared/focusReview.ts';
import { reviewPresentationOrders } from '../../shared/learningSession.ts';
import {
  classificationRow,
  classifyError,
  CLASSIFIER_VERSION,
  describePattern,
  summarizePatterns,
} from '../../shared/coachPatterns.ts';
import { startCoachSession } from '../../shared/coachStart.ts';
import { COACH } from '../../shared/plus.ts';
import { REAL_EN_ERRORS } from '../../shared/__tests__/fixtures/errorPatternsReal.ts';

const FILE = '20270420120000_coach_results.sql';
const at = (path) => new URL(path, import.meta.url);
const UP = readFileSync(
  existsSync(at(`../pending/${FILE}`)) ? at(`../pending/${FILE}`) : at(`../migrations/${FILE}`),
  'utf8',
);
const DOWN = readFileSync(at(`../rollback/${FILE.replace('.sql', '.down.sql')}`), 'utf8');

let db;
let h;
before(async () => {
  db = await createDb();
  await db.exec(UP);
  h = helpers(db);
});

// ---------- ayudas ----------
const JSONB = new Set(['p_rows', 'p_payload']);
/** Como admin.rpc de supabase-js. */
const rpc = (fn, args) =>
  h.service(async () => {
    const keys = Object.keys(args);
    const list = keys.map((k, i) => `${k} => $${i + 1}${JSONB.has(k) ? '::jsonb' : ''}`).join(', ');
    const values = keys.map((k) => (JSONB.has(k) ? j(args[k]) : args[k]));
    return (await db.query(`select public.${fn}(${list}) as r`, values)).rows[0].r;
  });

const EN_ES = { target: 'en', source: 'es' };
/** Los patrones que daría coach-patterns con errores reales de producción. */
const PATTERNS = summarizePatterns(REAL_EN_ERRORS.map((r) => classifyError(r.input))).map((s) => {
  const copy = describePattern(s, EN_ES);
  return { ...s, title: copy.title, explain: copy.explain, pair: s.pair ?? null };
});
/** Un tema de ortografía: da sólo 2 ejercicios. */
const FEW = PATTERNS.filter((p) => p.pattern === 'spelling').slice(0, 1);

const start = (
  user,
  { id = randomUUID(), kind = 'patterns', patterns = PATTERNS, diagnostic } = {},
) =>
  startCoachSession(rpc, user, { sessionId: id, kind, level: 'A1', diagnostic }, async () => ({
    supported: true,
    patterns,
  }));
const finish = async (user, id, results, when = new Date(), tz = TZ) =>
  as(db, 'authenticated', user, () =>
    h.call('coach_finish_session', [id, j(results), when?.toISOString() ?? null, tz]),
  );
const answers = (s, right = () => true) =>
  s.exercises.map((e, i) => ({ id: e.id, first: right(i), solved: true }));
const diagnosticAnswers = (plan, correct) =>
  plan.exercises.map((e) => {
    const p = e.payload;
    const wrong = p.options?.find((o) => o !== e.answer) ?? 'zzz';
    return {
      exerciseId: e.id,
      correct,
      response: p.options
        ? { kind: 'option', value: correct ? e.answer : wrong }
        : { kind: 'text', value: correct ? e.answer : wrong },
    };
  });

let n = 0;
const learner = () => createUser(db, `coach-start-${++n}-${randomUUID()}@test.dev`);
const grantPlus = (user) =>
  db.query(
    `insert into public.user_entitlements (user_id, entitlement, source) values ($1, 'plus', 'manual')`,
    [user],
  );
const used = async (user) =>
  Number(
    (
      await h.one('select count(*) n from public.coach_sessions where user_id = $1 and trial', [
        user,
      ])
    ).n,
  );
const spend = (user, times = 2) =>
  Promise.all(
    Array.from({ length: times }, () =>
      db.query(
        `insert into public.coach_sessions (session_id, user_id, language_code, unit_ids, trial)
         values ($1, $2, 'en', '{coach-patterns}', true)`,
        [randomUUID(), user],
      ),
    ),
  );
const activity = (user) =>
  h.all(
    `select activity_date::text d, sessions_completed s, answers a, correct_answers c, seconds_spent t
     from public.user_daily_activity where user_id = $1 order by 1`,
    [user],
  );
const results = (user) =>
  as(
    db,
    'authenticated',
    user,
    async () =>
      (await db.query('select * from public.coach_topic_results order by topic_key')).rows,
  );
const today = async (tz = TZ) =>
  (await h.one('select (now() at time zone $1)::date::text d', [tz])).d;

const WORDS = [
  ['house', 'casa'],
  ['dog', 'perro'],
  ['cat', 'gato'],
  ['water', 'agua'],
  ['bread', 'pan'],
  ['milk', 'leche'],
  ['book', 'libro'],
  ['tree', 'árbol'],
  ['sun', 'sol'],
  ['moon', 'luna'],
];
/** `count` errores de Ranked de una partida. `access`: cómo abrió el análisis (null = no lo abrió). */
async function battle(user, count, { opponent = 'Lucía', access = 'free', from = 0, rows } = {}) {
  const id = randomUUID();
  const list = rows ?? WORDS.slice(from, from + count).map(([p, e]) => ['swipe', p, e, null]);
  for (const [kind, prompt, expected, given] of list) {
    await db.query(
      `insert into public.battle_mistakes (user_id, battle_id, language_code, opponent_name, kind, item_id,
         prompt, expected, given) values ($1, $2, 'en', $3, $4, $5, $6, $7, $8)`,
      [user, id, opponent, kind, `w-${prompt}`, prompt, expected, given],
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

// ---------- sesiones gratis ----------
test('coach_config() replica shared/plus.ts', async () => {
  const cfg = (await h.one('select public.coach_config() c')).c;
  assert.equal(cfg.charge_min, COACH.chargeMin);
  assert.equal(cfg.streak_min, COACH.streakMin);
  assert.equal(cfg.free_trial_sessions, 2);
});

test('8 ejercicios o más: gasta una; reintentar devuelve la misma sesión sin gastar otra', async () => {
  const user = await learner();
  const id = randomUUID();
  const first = await start(user, { id });
  assert.equal(first.phase, 'session');
  assert.ok(first.exercises.length >= COACH.chargeMin);
  assert.equal(first.free, false);
  assert.equal(await used(user), 1);
  // La respuesta no llegó: el teléfono repite el mismo pedido (aunque sus errores hayan cambiado).
  const again = await start(user, { id, patterns: PATTERNS.slice(2) });
  assert.deepEqual({ ...again, reused: false }, first);
  // Cerró la app y abre otra con id nuevo: sigue la que ya pagó.
  const reopened = await start(user);
  assert.equal(reopened.session_id, id);
  assert.deepEqual(reopened.exercises, first.exercises);
  assert.equal(await used(user), 1);
  // Al terminarla, la siguiente sí gasta la segunda; la tercera va a Plus.
  await finish(user, id, answers(first));
  const second = await start(user);
  assert.equal(await used(user), 2);
  await finish(user, second.session_id, answers(second));
  await assert.rejects(start(user), /coach_trial_exhausted/);
});

test('Ranked: reintentar tampoco gasta otra; con Plus no gasta ninguna', async () => {
  const user = await learner();
  await battle(user, 9);
  const id = randomUUID();
  const first = await start(user, { id, kind: 'ranked' });
  assert.equal(first.exercises.length, 9);
  const again = await start(user, { id, kind: 'ranked' });
  assert.deepEqual(again.exercises, first.exercises);
  assert.equal(await used(user), 1);
  const plus = await learner();
  await grantPlus(plus);
  await start(plus);
  await start(plus);
  assert.equal(await used(plus), 0);
});

test('el id de otra persona no sirve, y una sesión terminada no se vuelve a entregar', async () => {
  const [a, b] = [await learner(), await learner()];
  const s = await start(a);
  await assert.rejects(start(b, { id: s.session_id }), /session_conflict/);
  await finish(a, s.session_id, answers(s));
  await assert.rejects(start(a, { id: s.session_id }), /session_closed/);
});

test('menos de 8: corta y gratis, también sin pruebas; nunca un error', async () => {
  const user = await learner();
  await battle(user, 3);
  const s = await start(user, { kind: 'ranked' });
  assert.equal(s.phase, 'session');
  assert.equal(s.exercises.length, 3);
  assert.equal(s.free, true);
  assert.equal(await used(user), 0);
  await spend(user);
  assert.equal((await start(user, { kind: 'ranked' })).exercises.length, 3);
  const short = await start(user, { patterns: FEW });
  assert.equal(short.phase, 'session');
  assert.ok(short.exercises.length > 0 && short.exercises.length < COACH.chargeMin);
  assert.equal(await used(user), 2);
});

test('un solo error de Ranked también se practica', async () => {
  const user = await learner();
  await battle(user, 1);
  const s = await start(user, { kind: 'ranked' });
  assert.equal(s.exercises.length, 1);
  const p = s.exercises[0].payload;
  assert.ok((p.options?.length ?? 2) >= 2);
});

test('los errores bloqueados nunca salen gratis', async () => {
  const user = await learner();
  await battle(user, 5, { access: null });
  assert.deepEqual(await start(user, { kind: 'ranked' }), { phase: 'locked' });
  // «partial»: sólo el primero de la partida.
  await battle(user, 3, { access: 'partial', from: 5 });
  await spend(user);
  const s = await start(user, { kind: 'ranked' }).catch((e) => e);
  // 8 errores en total: es una sesión completa, y sin pruebas va a Plus.
  assert.match(String(s.message), /coach_trial_exhausted/);
  await db.query(`delete from public.battle_mistakes where user_id = $1 and prompt = 'milk'`, [
    user,
  ]);
  await db.query(`delete from public.battle_mistakes where user_id = $1 and prompt = 'house'`, [
    user,
  ]);
  const short = await start(user, { kind: 'ranked' });
  assert.equal(short.exercises.length, 1);
  assert.equal(short.free, true);
  assert.doesNotMatch(j(short), /perro|gato/);
  // Y una sesión corta no abre los textos por las funciones de las apps 1.0.x.
  await as(db, 'authenticated', user, async () => {
    assert.deepEqual(await h.call('coach_ranked_mistakes', [short.session_id]), []);
    assert.deepEqual(await h.call('ranked_training_mistakes', [short.session_id, 'en']), []);
  });
  assert.deepEqual(await start(await learner(), { kind: 'ranked' }), { phase: 'empty' });
});

test('con pocos errores: 6 preguntas primero; sin errores no gasta y suma a la racha', async () => {
  const user = await learner();
  const id = randomUUID();
  const d = await start(user, { id, patterns: [] });
  assert.equal(d.phase, 'diagnostic');
  assert.equal(d.plan.exercises.length, 6);
  assert.equal(await used(user), 0);
  const clean = await start(user, {
    id,
    patterns: [],
    diagnostic: diagnosticAnswers(d.plan, true),
  });
  assert.equal(clean.phase, 'clean');
  assert.equal(await used(user), 0);
  const r = await finish(user, id, []);
  assert.equal(r.activity_date, await today());
  assert.deepEqual(await results(user), []);

  const other = await learner();
  const d2 = await start(other, { patterns: FEW });
  assert.equal(d2.phase, 'diagnostic');
  const s = await start(other, {
    id: d2.session_id,
    patterns: FEW,
    diagnostic: diagnosticAnswers(d2.plan, false),
  });
  assert.equal(s.phase, 'session');
  assert.equal(s.patterns[0].key, FEW[0].key);
  assert.equal(await used(other), s.exercises.length >= COACH.chargeMin ? 1 : 0);
  await assert.rejects(
    start(other, { id: randomUUID(), diagnostic: [{ exerciseId: 1 }], patterns: [] }),
    /invalid_request/,
  );
  // Sin pruebas ni errores no hay nada que darle gratis: a Plus, sin hacerle el diagnóstico.
  const out = await learner();
  await spend(out);
  await assert.rejects(start(out, { patterns: [] }), /coach_trial_exhausted/);
});

test('dos teléfonos con ids distintos: una sola sesión y una sola prueba', async () => {
  // Los dos armaron la suya antes de registrarla (el cruce real, en pg17/coach-start-concurrency.mjs).
  const user = await learner();
  const payload = { exercises: Array.from({ length: 9 }, (_, i) => ({ id: `e${i}` })) };
  const args = {
    p_user: user,
    p_kind: 'patterns',
    p_lang: 'en',
    p_source: 'es',
    p_diagnostic: 0,
    p_payload: payload,
  };
  const a = await rpc('coach_start_session', { ...args, p_session_id: randomUUID() });
  const b = await rpc('coach_start_session', { ...args, p_session_id: randomUUID() });
  assert.equal(b.session_id, a.session_id);
  assert.equal(b.reused, true);
  assert.equal(await used(user), 1);
});

// ---------- resultado por tema ----------
test('el resultado se guarda por tema, una sola vez y sólo con lo que se entregó', async () => {
  const user = await learner();
  const s = await start(user);
  const sent = [...answers(s, (i) => i % 2 === 0), { id: 'inventado', first: true, solved: true }];
  const r = await finish(user, s.session_id, sent);
  assert.equal(r.saved, true);
  assert.equal(r.duplicate, false);
  const rows = await results(user);
  assert.equal(
    rows.reduce((t, x) => t + x.total, 0),
    s.exercises.length,
  );
  assert.equal(
    rows.reduce((t, x) => t + x.correct, 0),
    Math.ceil(s.exercises.length / 2),
  );
  assert.deepEqual(new Set(rows.map((x) => x.topic_key)), new Set(Object.values(s.topicOf)));
  for (const row of rows) {
    assert.equal(row.source_language, 'es');
    assert.equal(row.topic.pattern, PATTERNS.find((p) => p.key === row.topic_key).pattern);
    assert.equal('title' in row.topic, false);
  }
  const again = await finish(user, s.session_id, answers(s));
  assert.equal(again.duplicate, true);
  assert.deepEqual(await results(user), rows);
  const saved = await h.one(
    'select payload, completed_at from public.coach_sessions where session_id = $1',
    [s.session_id],
  );
  assert.equal(saved.payload, null);
  assert.ok(saved.completed_at);
});

test('cada persona ve sólo lo suyo, no escribe directo y se borra con su cuenta', async () => {
  const [a, b] = [await learner(), await learner()];
  const s = await start(a);
  assert.deepEqual(await finish(b, s.session_id, answers(s)), { saved: false });
  await finish(a, s.session_id, answers(s));
  assert.ok((await results(a)).length > 0);
  assert.deepEqual(await results(b), []);
  for (const sql of [
    `insert into public.coach_topic_results values ('${s.session_id}', '${a}', 'en', 'es', 'x', '{}', 1, 1, now())`,
    'update public.coach_topic_results set correct = 0',
    'delete from public.coach_topic_results',
    'select * from public.battle_mistake_topics',
    `select public.coach_start_context('${a}', '${s.session_id}', 'patterns')`,
    `select public.coach_ranked_candidates('${a}', 'en', 'es')`,
    `select public.coach_start_session('${a}', '${randomUUID()}', 'patterns', 'en', 'es', 0, '{"exercises":[]}')`,
  ]) {
    await assert.rejects(
      as(db, 'authenticated', a, () => db.query(sql)),
      /permission denied/,
      sql,
    );
  }
  await assert.rejects(
    as(db, 'anon', null, () => h.call('coach_finish_session', [s.session_id, '[]', null, TZ])),
    /permission denied/,
  );
  await battle(a, 2);
  await db.query('delete from auth.users where id = $1', [a]);
  for (const t of ['coach_topic_results', 'coach_sessions', 'battle_mistake_topics']) {
    assert.equal(
      Number((await h.one(`select count(*) n from public.${t} where user_id = $1`, [a])).n),
      0,
      t,
    );
  }
});

test('el resultado de cada ejercicio, con una clave que se repite entre sesiones', async () => {
  const user = await learner();
  await battle(user, 2);
  const itemsOf = (u) =>
    as(
      db,
      'authenticated',
      u,
      async () =>
        (await db.query('select *, practiced_on::text d from public.coach_item_results')).rows,
    );
  const s = await start(user);
  await finish(
    user,
    s.session_id,
    answers(s, (i) => i !== 0),
  );
  const rows = await itemsOf(user);
  assert.equal(rows.length, s.exercises.length);
  for (const row of rows) {
    const e = s.exercises.find((x) => x.id === row.exercise_id);
    assert.equal(row.topic_key, s.topicOf[e.id]);
    assert.equal(row.first_try_correct, e !== s.exercises[0]);
    assert.equal(row.d, await today());
    assert.equal(row.origin === 'ranked', s.rankedOf[e.id] !== undefined);
  }
  assert.ok(rows.some((r) => r.item_key === 'swipe:w-house' && r.origin === 'ranked'));
  assert.ok(
    rows.some(
      (r) => r.item_key === 'fill_blank:she has written three books' && r.origin === 'lesson',
    ),
  );
  assert.ok(rows.some((r) => r.origin === 'coach'));
  // El reintento no duplica ni cambia nada.
  await finish(
    user,
    s.session_id,
    answers(s, () => false),
  );
  assert.deepEqual(await itemsOf(user), rows);
  // Otro día, otra sesión: la misma frase tiene la misma clave aunque cambie el orden de los temas.
  await db.query(
    `update public.coach_item_results set practiced_on = practiced_on - 1 where session_id = $1`,
    [s.session_id],
  );
  const s2 = await start(user, { patterns: [...PATTERNS.slice(0, 3)].reverse() });
  await finish(user, s2.session_id, answers(s2));
  const twice = await h.all(
    `select item_key from public.coach_item_results where user_id = $1 and first_try_correct
     group by 1 having count(distinct practiced_on) >= 2`,
    [user],
  );
  assert.ok(twice.some((r) => r.item_key === 'fill_blank:she has written three books'));
  // Sólo lo suyo, sin escribir directo, y se borra con la cuenta.
  assert.deepEqual(await itemsOf(await learner()), []);
  for (const sql of [
    'update public.coach_item_results set first_try_correct = true',
    'delete from public.coach_item_results',
  ]) {
    await assert.rejects(
      as(db, 'authenticated', user, () => db.query(sql)),
      /permission denied/,
    );
  }
  await db.query('delete from auth.users where id = $1', [user]);
  assert.equal(
    Number(
      (await h.one('select count(*) n from public.coach_item_results where user_id = $1', [user]))
        .n,
    ),
    0,
  );
});

// ---------- racha ----------
test('racha: con 5 ejercicios o más, una vez por día, sin mover misiones ni Polys', async () => {
  const user = await learner();
  const polys = () =>
    h
      .one('select count(*)::int n from public.poly_transactions where user_id = $1', [user])
      .catch(() => ({ n: 0 }));
  const before = await polys();
  await battle(user, 4);
  const short = await start(user, { kind: 'ranked' });
  await finish(user, short.session_id, answers(short));
  assert.deepEqual(await activity(user), []); // 4 no alcanzan
  await battle(user, 5, { from: 4 });
  const five = await start(user, { kind: 'ranked' });
  assert.equal(five.exercises.length, 5); // las 4 anteriores quedaron entrenadas
  const r = await finish(user, five.session_id, answers(five));
  assert.equal(r.new_day, true);
  const rows = await activity(user);
  assert.deepEqual(rows, [{ d: await today(), s: 0, a: 0, c: 0, t: 0 }]);
  const s = await start(user);
  assert.equal((await finish(user, s.session_id, answers(s))).new_day, false);
  assert.deepEqual(await activity(user), rows);
  assert.deepEqual(await polys(), before);
});

test('racha: el día de la zona horaria de la persona, también si el aviso llega tarde', async () => {
  for (const tz of ['Pacific/Kiritimati', 'Pacific/Pago_Pago', 'no/existe']) {
    const user = await learner();
    const s = await start(user);
    const r = await finish(user, s.session_id, answers(s), new Date(), tz);
    assert.equal(r.activity_date, await today(tz === 'no/existe' ? 'UTC' : tz), tz);
  }
  const user = await learner();
  const s = await start(user);
  await db.query(
    `update public.coach_sessions set created_at = now() - interval '2 days', delivered_at = now() - interval '2 days' where session_id = $1`,
    [s.session_id],
  );
  const done = new Date(Date.now() - 2 * 86_400_000 + 10 * 60_000);
  await finish(user, s.session_id, answers(s), done);
  const day = (
    await h.one('select ($1::timestamptz at time zone $2)::date::text d', [done.toISOString(), TZ])
  ).d;
  assert.equal((await activity(user))[0].d, day);
  // Una hora inventada no regala un día posterior al que recibió la sesión.
  const t = await learner();
  const u = await start(t);
  await db.query(
    `update public.coach_sessions set created_at = now() - interval '5 days', delivered_at = now() - interval '5 days' where session_id = $1`,
    [u.session_id],
  );
  const r = await finish(t, u.session_id, answers(u), new Date(Date.now() - 2 * 86_400_000));
  const cap = (
    await h.one(
      `select ((now() - interval '5 days' + interval '3 hours') at time zone $1)::date::text d`,
      [TZ],
    )
  ).d;
  assert.equal(r.activity_date, cap);
});

// ---------- errores de Ranked por tema ----------
test('errores de Ranked: al mismo tema que las lecciones cuando se puede; si no, tema de esa partida', async () => {
  const user = await learner();
  const words = await h.all(
    `select w.text, w.translation_es t from public.words w join public.courses c on c.code = w.course_code
     where w.language_code = 'en' and c.source_language = 'es' and w.is_published
       and lower(w.text) in ('hello', 'goodbye', 'thank you', 'water')
       and (select count(distinct lower(x.text)) from public.words x join public.courses y on y.code = x.course_code
            where x.language_code = 'en' and y.source_language = 'es' and x.is_published
              and lower(btrim(x.translation_es)) = lower(btrim(w.translation_es))) = 1 limit 2`,
  );
  assert.equal(words.length, 2);
  const [a, b] = words;
  const battleId = await battle(user, 0, {
    rows: [
      ['swipe', a.text, a.t, b.t],
      ['picture', '🍎', 'apple', 'pear'],
      ['audio', 'moon', 'luna', null],
    ],
  });
  const s = await start(user, { kind: 'ranked' });
  assert.equal(s.exercises.length, 3);
  const keyOf = (id) => s.topicOf[Object.keys(s.rankedOf).find((e) => s.rankedOf[e] === id)];
  const [swipe, picture, audio] = [...s.mistakes].sort((x, y) => x.id - y.id);
  const lesson = (given, expected) =>
    summarizePatterns([
      classifyError({
        target: 'en',
        source: 'es',
        type: 'image_choice',
        stimulus: null,
        expected,
        accepted: [],
        response: { kind: 'option', value: given },
      }),
    ])[0]?.key;
  assert.equal(keyOf(swipe.id), lesson(b.text, a.text));
  assert.equal(keyOf(picture.id), lesson('pear', 'apple'));
  assert.equal(keyOf(audio.id), `ranked:${battleId}`);
  assert.deepEqual(s.topics[`ranked:${battleId}`], { battle_id: battleId, opponent: 'Lucía' });
  // Terminar entrena lo resuelto, con sus repeticiones en otras partidas; lo no resuelto queda.
  await battle(user, 0, { rows: [['swipe', a.text, a.t, null]], opponent: 'Ana' });
  await finish(
    user,
    s.session_id,
    s.exercises.map((e) => ({ id: e.id, first: false, solved: s.rankedOf[e.id] !== picture.id })),
  );
  const left = await h.all(
    'select prompt from public.battle_mistakes where user_id = $1 and trained_at is null',
    [user],
  );
  assert.deepEqual(
    left.map((x) => x.prompt),
    ['🍎'],
  );
});

// ---------- de dónde sale cada error de lección ----------
async function lessonWithErrors(user) {
  const lesson = await h.lessonWith('fill_blank');
  await db.query(
    `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy,
       last_accuracy, first_completed_at, last_completed_at)
     values ($1, $2, 1, 0.5, 0.5, now(), now()) on conflict do nothing`,
    [user, lesson],
  );
  const id = randomUUID();
  await h.startLesson(user, id, lesson);
  await h.submitLesson(user, id, lesson, answerAll(await h.snapshotsOf(user, id), wrongAnswer));
  return lesson;
}

test('cada error clasificado trae su lección y su día', async () => {
  const user = await learner();
  const lesson = await lessonWithErrors(user);
  const pending = await rpc('coach_pending_errors', {
    p_user: user,
    p_version: CLASSIFIER_VERSION,
    p_limit: 300,
  });
  await rpc('coach_save_classifications', { p_user: user, p_rows: pending.map(classificationRow) });
  const recent = await rpc('coach_recent_classifications', { p_user: user, p_limit: 300 });
  assert.ok(recent.rows.length > 0);
  for (const row of recent.rows) {
    assert.equal(row.lesson_id, lesson);
    assert.ok(row.lesson_title);
    assert.ok(row.graded_at);
  }
});

// ---------- Coach por unidades ----------
test('Coach por unidades: menos de 8 no gasta; 8 o más, como siempre', async () => {
  const user = await learner();
  await lessonWithErrors(user);
  const cand = await rpc('learning_focus_candidates', {
    p_user: user,
    p_lang: 'en',
    p_now: new Date().toISOString(),
  }).catch(() =>
    h.service(() => h.call('learning_focus_candidates', [user, 'en', new Date().toISOString()])),
  );
  const unit = cand.words[0].word.unit_id;
  const id = randomUUID();
  const plan = buildFocusPlan({ ...cand, seed: id }, { kind: 'coach', unit_ids: [unit] });
  const run = (session, items) =>
    h.service(() =>
      h.call('learning_start_focus_review', [
        user,
        session,
        'en',
        TZ,
        j({ ...plan, items }),
        j(reviewPresentationOrders(session, items)),
      ]),
    );
  assert.ok(plan.items.length >= COACH.chargeMin);
  await run(id, plan.items.slice(0, 7));
  assert.equal(await used(user), 0);
  const again = randomUUID();
  await run(again, plan.items.slice(0, 8));
  assert.equal(await used(user), 1);
});

// ---------- versiones viejas ----------
test('apps 1.0.x: descontar, leer los errores de Ranked, marcar y cerrar siguen igual', async () => {
  const user = await learner();
  await battle(user, 3, { access: null });
  const claim = (id) =>
    rpc('coach_claim_session', {
      p_user: user,
      p_session_id: id,
      p_lang: 'en',
      p_units: ['coach-patterns'],
    });
  const id = randomUUID();
  assert.equal(await claim(id), true);
  assert.equal(await claim(id), false);
  await as(db, 'authenticated', user, async () => {
    const list = await h.call('coach_ranked_mistakes', [id]);
    assert.equal(list.length, 3);
    assert.equal((await h.call('ranked_training_mistakes', [id, 'en'])).length, 3);
    await h.call('mark_ranked_mistakes_trained', [list.map((m) => m.id)]);
    await h.call('coach_complete_session', [id]);
    assert.equal((await h.call('get_coach_status', [])).trial_remaining, 1);
  });
  assert.deepEqual(await activity(user), []);
  assert.equal(await claim(randomUUID()), true);
  await assert.rejects(claim(randomUUID()), /coach_trial_exhausted/);
});

// ---------- vuelta atrás ----------
test('vuelta atrás y volver a aplicar: conserva sesiones, pruebas gastadas y racha', async () => {
  const user = await learner();
  const s = await start(user);
  await finish(user, s.session_id, answers(s));
  const streak = await activity(user);
  await db.exec(DOWN);
  assert.equal(await used(user), 1);
  assert.deepEqual(await activity(user), streak);
  assert.equal((await h.one(`select to_regclass('public.coach_topic_results') t`)).t, null);
  assert.deepEqual((await h.one('select public.coach_config() c')).c, {
    free_trial_sessions: 2,
    session_size: 12,
    max_areas: 3,
  });
  await rpc('coach_claim_session', {
    p_user: user,
    p_session_id: randomUUID(),
    p_lang: 'en',
    p_units: ['coach-patterns'],
  });
  await db.exec(UP); // una sola vez: con las tablas ya creadas, repetirla falla y no cambia nada
  await assert.rejects(start(user), /coach_trial_exhausted/);
});
