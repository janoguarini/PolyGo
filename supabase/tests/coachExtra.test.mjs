// «Seguir entrenando» (20270428120000_coach_extra.sql): con Plus, sesiones sueltas después del día de hoy, y sus
// +10 XP, tres por fecha entre todos los cursos.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { as } from './harness.mjs';
import { TZ, answerAll, j, rightAnswer } from './learningHelpers.mjs';
import { coachWorld, readRollback, redoFrom, undoTo } from './coachHelpers.mjs';
import { buildExtra } from '../../shared/coachPlan.ts';
import { PATTERN_COURSES } from '../../shared/coachPatterns.ts';
import { XP } from '../../shared/xp.ts';

const sinPublicar = [];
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
  diagnosticAnswers,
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

// ---------- palabras nuevas ----------
const PROGRESS = ['learning_sessions', 'user_lesson_progress', 'user_word_progress'];
const progressOf = async (user) =>
  JSON.stringify(
    await Promise.all(
      PROGRESS.map((t) =>
        h.all(`select * from public.${t} where user_id = $1 order by 1, 2, 3`, [user]),
      ),
    ),
  );
const COURSE = `(select active_course_code from public.profiles where id = $1)`;
/** El camino de esta persona: sus lecciones en orden, con las palabras que trae cada una. */
const path = (user) =>
  h.all(
    `select l.id, o.unit_id, o.level, dense_rank() over (order by o.level, o.ord)::int as unit,
            array(select distinct ew.word_id from public.exercises e join public.exercise_words ew on ew.exercise_id = e.id
                   where e.lesson_id = l.id and e.is_published) as words
       from public.curriculum_unit_order($1) o join public.curriculum_units u on u.id = o.unit_id and u.course_code = ${COURSE}
       join public.lessons l on l.unit_id = o.unit_id and l.is_published order by o.level, o.ord, l.position`,
    [user],
  );
/** Marca lecciones como hechas, con sus palabras vistas. */
async function skipTo(user, lessons) {
  await db.query(
    `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy,
       first_completed_at, last_completed_at) select $1, x, 1, 1, 1, now(), now() from unnest($2::text[]) x
     on conflict do nothing`,
    [user, lessons.map((l) => l.id)],
  );
}
/** Con el plan empezado y el día hecho, sin errores que entrenar. */
async function clean({ done = 1, plus = true } = {}) {
  const user = await learner();
  const lessons = await path(user);
  await lesson(user, 0);
  if (plus) await grantPlus(user);
  await skipTo(user, lessons.slice(0, done));
  await sync(user);
  // Todas sus palabras repasadas y bien: nada entra como error.
  const day = await start(user, { day: 1, diagnostic: undefined });
  if (day.phase === 'diagnostic') {
    const s = await start(user, {
      day: 1,
      id: day.session_id,
      diagnostic: diagnosticAnswers(day.plan, true),
    });
    await finish(user, s);
  } else await finish(user, day);
  return { user, lessons };
}
const newOf = (s) => (s.newWords ?? []).map((w) => w.id);

test('sin errores: 5 palabras nuevas, primero qué significan y después escucharlas; la lección no cambia', async () => {
  const { user } = await clean();
  const before = await progressOf(user);
  assert.equal((await home(user)).extra, 'words');
  const s = await extra(user);
  assert.equal(s.exercises.length, 10);
  assert.equal(newOf(s).length, 5);
  assert.deepEqual(
    s.exercises.map((e) => e.type),
    [...Array(5).fill('translation_choice'), ...Array(5).fill('listen_choice')],
  );
  for (const id of newOf(s)) {
    const two = s.exercises.filter((e) => s.items[e.id].unit === `word:${id}`);
    assert.deepEqual(
      two.map((e) => e.type),
      ['translation_choice', 'listen_choice'],
    );
    const card = s.newWords.find((w) => w.id === id);
    assert.ok(card.text && card.translation_es && card.example_en && card.example_es);
    for (const e of two) {
      assert.equal(e.answer, card.translation_es);
      assert.ok(e.payload.options.length >= 3 && e.payload.options.includes(e.answer));
      assert.equal(e.lessonId, null);
    }
  }
  const counts = (await home(user)).counts;
  const r = await finish(user, s);
  // Acertarlas no supera nada ni cuenta como error.
  assert.deepEqual(r.mastered, []);
  assert.deepEqual((await home(user)).counts, counts);
  assert.equal(await progressOf(user), before);
  const { total } = await sync(user);
  assert.ok(total > 0);
  assert.equal((await paid(user)).at(-1).amount, 10);
});

test('salen de las lecciones que faltan en su unidad, en orden, y como mucho de la siguiente', async () => {
  const { user, lessons } = await clean();
  const here = lessons.filter((l) => l.unit === 1 && l !== lessons[0]);
  const next = lessons.filter((l) => l.unit === 2);
  const place = (id) => {
    const at = [...here, ...next].findIndex((l) => l.words.includes(id));
    assert.ok(at >= 0, `${id} no es de su unidad ni de la siguiente`);
    return at;
  };
  const seen = new Set(
    (await h.all('select word_id from public.user_word_progress where user_id = $1', [user])).map(
      (x) => x.word_id,
    ),
  );
  const got = [];
  for (let i = 0; i < 40; i++) {
    const s = await extra(user);
    if (s.phase === 'none') break;
    for (const id of newOf(s)) {
      assert.equal(got.includes(id), false, `repetida: ${id}`);
      assert.equal(seen.has(id), false, `ya vista: ${id}`);
      got.push(id);
    }
    await finish(user, s);
  }
  const places = got.map(place);
  assert.deepEqual(
    places,
    [...places].sort((a, b) => a - b),
  );
  assert.ok(
    places.some((p) => p >= here.length),
    'pasó a la unidad siguiente',
  );
  assert.equal((await home(user)).extra, null);
  assert.deepEqual(await extra(user), { phase: 'none' });
});

test('si la lección que sigue no trae palabras, busca en las otras; con la unidad terminada, en la que viene', async () => {
  const probe = await learner();
  const all = await path(probe);
  const taught = new Set();
  const empty = all.findIndex((l, i) => {
    const fresh = l.words.filter((x) => !taught.has(x));
    l.words.forEach((x) => taught.add(x));
    return i > 0 && l.unit === all[i - 1].unit && fresh.length === 0;
  });
  assert.ok(empty > 0, 'hay una lección sin palabras nuevas');
  const a = await clean({ done: empty });
  assert.ok(newOf(await extra(a.user)).length > 0);

  const last = all.filter((l) => l.unit === 1).length;
  const b = await clean({ done: last });
  const words = new Set(all.filter((l) => l.unit === 2).flatMap((l) => l.words));
  const s = await extra(b.user);
  assert.ok(newOf(s).length > 0);
  assert.ok(newOf(s).every((id) => words.has(id)));
});

test('con el curso terminado no queda nada: el botón pasa a ser el otro', async () => {
  const { user, lessons } = await clean();
  await skipTo(user, lessons);
  assert.equal((await home(user)).extra, null);
  assert.deepEqual(await extra(user), { phase: 'none' });
});

test('empieza por su nivel: a quien entró en A2 no le enseña A1', async () => {
  const { user, lessons } = await clean();
  const a2 = new Set(lessons.filter((l) => l.level === 'A2').flatMap((l) => l.words));
  const words = (level) =>
    rpc('coach_new_words', { p_user: user, p_target: 'en', p_level: level, p_limit: 20 });
  assert.ok((await words('A2')).length > 0);
  assert.ok((await words('A2')).every((w) => a2.has(w.id)));
  // Sin nivel vale el guardado, y uno que el curso no tiene empieza por el principio.
  assert.deepEqual(await words(null), await words('A1'));
  assert.deepEqual(await words('Z9'), await words('A1'));
});

test('con 3 errores: primero los tres y después 3 palabras nuevas', async () => {
  const { user } = await clean();
  await battle(user, [
    S('t1', 'Es un médico', 'He is a doctor', 'He is doctor'),
    S('t2', 'Mi casa es grande', 'My house is big', 'Mi house is big'),
    S('t3', 'Tengo un auto rojo', 'I have a red car', 'I have a car red'),
  ]);
  assert.equal((await home(user)).extra, 'errors');
  const s = await extra(user);
  const isNew = s.exercises.map((e) => Boolean(s.items[e.id].new));
  assert.deepEqual(isNew, [false, false, false, true, true, true, true, true, true]);
  assert.equal(newOf(s).length, 3);
});

test('la que falla entra a sus errores, vuelve mañana y no se repite hoy', async () => {
  const { user } = await clean();
  const s = await extra(user);
  const [miss, half] = newOf(s);
  const unit = (id) => `word:${id}`;
  const before = (await home(user)).counts;
  const r = await finish(user, s, (e) => {
    const u = s.items[e.id].unit;
    if (u === unit(miss)) return false;
    return !(u === unit(half) && e.type === 'listen_choice');
  });
  // Dos palabras, dos errores: fallar los dos ejercicios de una no suma dos.
  assert.equal(r.counts.to_train, before.to_train + 2);
  const rows = await h.all(
    `select unit_key, origin, failed_at is not null as failed, fails from public.coach_items
      where user_id = $1 and unit_key = any ($2) and failed_at is not null order by item_key`,
    [user, [unit(miss), unit(half)]],
  );
  assert.equal(rows.length, 3);
  assert.ok(rows.every((x) => x.origin === 'coach' && x.failed && x.fails === 1));
  const errors = await as(db, 'authenticated', user, () => h.call('coach_errors', []));
  assert.equal(errors.items.filter((i) => i.origin === 'coach' && i.state === 0).length, 2);
  // Hoy no vuelve, ni como error ni como nueva.
  const again = await extra(user);
  const units = keysOf(again);
  assert.equal(units.includes(unit(miss)) || units.includes(unit(half)), false);
  await finish(user, again);
  await nextDay(user);
  const day = await start(user, {});
  assert.ok(keysOf(day).includes(unit(miss)), 'vuelve en el día siguiente del plan');
  assert.ok(keysOf(day).includes(unit(half)));
  // Si el día queda corto se completa con palabras nuevas, nunca con las que ya vio.
  const fresh = day.exercises.filter((e) => day.items[e.id].new).map((e) => day.items[e.id].unit);
  assert.equal(
    fresh.some((u) => units.includes(u) || keysOf(s).includes(u)),
    false,
  );
});

test('después hace la lección: cobra sus 20 XP y le enseña todas sus palabras', async () => {
  const { user, lessons } = await clean();
  await finish(user, await extra(user));
  await sync(user);
  const id = lessons[1].id;
  const session = randomUUID();
  await h.startLesson(user, session, id);
  const snaps = await h.snapshotsOf(user, session);
  await h.submitLesson(user, session, id, answerAll(snaps, rightAnswer));
  const r = await sync(user);
  assert.deepEqual(
    r.granted.map((g) => [g.source, g.ref, g.amount]),
    [['lesson_first', id, 20]],
  );
});

test('sin Plus no hay palabras nuevas, y el home no lo ofrece', async () => {
  const { user } = await clean({ plus: false });
  assert.equal('extra' in (await home(user)), false);
  await fails(extra(user), 'plus_only');
});

test('la ronda sale de la sesión, con las palabras nuevas', async () => {
  const { user } = await clean();
  const s = await extra(user);
  const texts = s.round.map((w) => w.text);
  for (const w of s.newWords)
    assert.ok(texts.includes(w.text) || w.text === w.translation_es, w.text);
  assert.ok(s.round.length >= 6);
});

test('una sesión corta se abre igual y da su XP', async () => {
  const { user, lessons } = await clean();
  await skipTo(user, lessons);
  await battle(user, [S('u1', 'Es un médico', 'He is a doctor', 'He is doctor')]);
  const s = await extra(user);
  assert.equal(s.exercises.length, 1);
  await sync(user);
  await finish(user, s);
  assert.equal((await sync(user)).granted_total, 10);
});

test('los 9 cursos con Coach enseñan palabras con su traducción y su ejemplo', async () => {
  const courses = PATTERN_COURSES.map((k) => k.split('<'));
  assert.equal(courses.length, 9);
  for (const [target, source] of courses) {
    const user = await learner();
    const course = await h.one(
      'select code from public.courses where target_language = $1 and source_language = $2',
      [target, source],
    );
    await db.query(
      'update public.profiles set active_course_code = $2, target_language = $3 where id = $1',
      [user, course.code, target],
    );
    const list = await rpc('coach_new_words', {
      p_user: user,
      p_target: target,
      p_level: 'A1',
      p_limit: 20,
    });
    if (list.length === 0) {
      const { n } = await h.one(
        'select count(*)::int n from public.curriculum_units where course_code = $1 and is_published',
        [course.code],
      );
      assert.equal(n, 0, `${target}<${source} está publicado y no enseña nada`);
      sinPublicar.push(`${target}<${source}`);
      continue;
    }
    assert.ok(
      list.every((w) => w.text && w.translation_es && w.example_en && w.example_es),
      target,
    );
    const built = buildExtra(
      {
        target_language: target,
        source_language: source,
        counts: {},
        items: [],
        words: [],
        practiced: [],
        new_words: list,
        plan: { id: 'p', week: 1, days: [] },
      },
      user,
    );
    assert.equal(built.newWords.length, 5, target);
    assert.equal(built.exercises.length, 10, target);
  }
  if (sinPublicar.length) console.log('sin publicar en esta base:', sinPublicar.join(' '));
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

test('sin conexión y tarde: suma en la fecha en que la hizo; sin ninguna respuesta, nada', async () => {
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

  const none = await ready();
  await finish(none, { ...(await extra(none)), exercises: [] });
  await sync(none);
  assert.equal((await paid(none)).length, 0);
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

test('lo que falla en una frase del Coach vuelve otro día, hasta que no queda ninguna', async () => {
  const user = await learner();
  await grantPlus(user);
  await many(user);
  const byCoach = (s) =>
    s.exercises.filter((e) => s.items[e.id].origin === 'coach' || s.items[e.id].by_coach);
  const missed = new Set();
  for (let d = 0; d < 2; d++) {
    if (d) await nextDay(user);
    const s = await start(user);
    const mine = new Set(byCoach(s).map((e) => e.id));
    mine.forEach((id) => missed.add(s.items[id].unit ?? s.items[id].key));
    await finish(user, s, (e) => !mine.has(e.id));
  }
  assert.ok(missed.size > 0);
  // Nada nuevo guardado: con fecha, un tema con 9 de 10 bien quedaría como fallado.
  const dated = await h.one(
    `select count(*)::int n from public.coach_items where user_id = $1 and origin = 'coach' and failed_at is not null`,
    [user],
  );
  assert.equal(dated.n, 0);
  // Hoy no vuelven; desde mañana, sí.
  const today = await extra(user);
  if (today.exercises) {
    assert.equal(
      today.exercises.some(
        (e) =>
          missed.has(today.items[e.id].unit) &&
          today.items[e.id].state === 0 &&
          today.items[e.id].last_fail_on,
      ),
      false,
    );
    await finish(user, today);
  }
  const back = new Set();
  for (let d = 0; d < 6; d++) {
    await nextDay(user);
    const plan = await start(user);
    byCoach(plan).forEach((e) => back.add(plan.items[e.id].unit ?? plan.items[e.id].key));
    await finish(user, plan);
    for (let i = 0; i < 6; i++) {
      const s = await extra(user);
      if (s.phase === 'none' || s.exercises.every((e) => s.items[e.id].new)) break;
      for (const e of byCoach(s)) {
        const it = s.items[e.id];
        back.add(it.unit ?? it.key);
        if (!it.new) assert.ok(it.failed_at, 'dice cuándo la falló');
      }
      await finish(user, s);
    }
    if ((await home(user)).counts.to_train === 0) break;
  }
  assert.equal((await home(user)).counts.to_train, 0);
  assert.deepEqual(
    [...missed].filter((k) => !back.has(k)),
    [],
  );
});
