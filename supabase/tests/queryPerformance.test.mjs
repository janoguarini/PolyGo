// Rendimiento sin cambio de comportamiento (20270201120000_query_performance.sql).
//
// La base se arma con todas las migraciones MENOS ésta; se crean cuentas en distintos cursos, con
// progreso y logros, y se toma una «foto» de todo lo que tocan los cambios: contenido visible por RLS
// (unidades, lecciones, ejercicios, exercise_words, palabras), el camino (my_curriculum_route), las
// unidades visibles, los logros, la palabra del día, el mapa de Aprender tal como lo pide la app y
// poly_earnings. Se aplica la migración y la foto tiene que ser idéntica; además se cuentan las
// llamadas a las funciones caras (pg_stat_get_xact_function_calls) para comprobar que bajan. Después
// se aplica el rollback (foto idéntica, políticas y helpers como antes) y la migración otra vez
// (idempotente).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

import { createDb, createUser } from './harness.mjs';

const MIGRATION = '20270201120000_query_performance.sql';
const dir = new URL('../migrations/', import.meta.url);
const migrationSql = readFileSync(new URL(MIGRATION, dir), 'utf8');
const rollbackSql = readFileSync(
  new URL('../rollback/20270201120000_query_performance.down.sql', import.meta.url),
  'utf8',
);
const TZ = 'America/Argentina/Buenos_Aires';

let db;
const users = {};

const all = async (sql, params = []) => (await db.query(sql, params)).rows;
const one = async (sql, params = []) => (await all(sql, params))[0];

/** Como un cliente de PostgREST: rol, JWT y cabeceras (api null = build sin la cabecera). */
async function asClient(userId, api, fn) {
  const headers = api == null ? {} : { 'x-polygo-curriculum-api': String(api) };
  await db.exec('set role authenticated');
  await db.query(`select set_config('request.jwt.claim.sub', $1, false)`, [userId ?? '']);
  await db.query(`select set_config('request.headers', $1, false)`, [JSON.stringify(headers)]);
  try {
    return await fn();
  } finally {
    await db.exec('reset role');
    await db.query(`select set_config('request.jwt.claim.sub', '', false)`);
    await db.query(`select set_config('request.headers', '', false)`);
  }
}

/** md5 + cantidad de un conjunto ordenado (para no comparar miles de filas a mano). */
const digest = (sql) =>
  one(`select count(*)::int n, md5(coalesce(string_agg(z::text, '|' order by z::text), '')) h
       from (${sql}) z`);

// El mapa de Aprender como lo arma PostgREST desde src/features/learning/api.ts (fetchCurriculum).
const learnPath = (lang) => `
  select u.id, u.level, u.position, u.title_es, u.emoji, coalesce(l1.j, '[]') lessons
  from public.curriculum_units u
  left join lateral (
    select json_agg(x order by x.position) j from (
      select l.id, l.unit_id, l.position, l.title_es, coalesce(e1.j, '[]') exercises
      from public.lessons l
      left join lateral (select json_agg(y) j from (select count(*) from public.exercises e where e.lesson_id = l.id) y) e1 on true
      where l.unit_id = u.id
    ) x
  ) l1 on true
  where u.language_code = '${lang}'`;

// Una lección como la carga fetchLessonContent: exercises + exercise_words + words.
const lessonContent = `
  select e.id, coalesce(ew1.j, '[]') words
  from public.exercises e
  left join lateral (
    select json_agg(x order by x.word_id) j from (
      select ew.word_id, w1.j words
      from public.exercise_words ew
      left join lateral (select row_to_json(w) j from public.words w where w.id = ew.word_id) w1 on true
      where ew.exercise_id = e.id
    ) x
  ) ew1 on true`;

async function snapshotFor(u, api) {
  return asClient(u, api, async () => ({
    units: await digest(`select id from public.curriculum_units`),
    lessons: await digest(`select id from public.lessons`),
    exercises: await digest(`select id, lesson_id from public.exercises`),
    exerciseWords: await digest(`select exercise_id, word_id from public.exercise_words`),
    words: await digest(`select id from public.words`),
    visibleUnits: await digest(`select x from public.curriculum_visible_unit_ids() x`),
    routeEn: await all(`select * from public.my_curriculum_route('en')`),
    routeIt: await all(`select * from public.my_curriculum_route('it')`),
    routeFr: await all(`select * from public.my_curriculum_route('fr')`),
    achievements: await all(`select * from public.get_my_achievements()`),
    wordOfDay: await all(
      `select (select id from public.word_of_the_day('2026-12-01', 'en')) a,
              (select id from public.word_of_the_day('2026-12-02', 'it')) b`,
    ),
    learnEn: await digest(learnPath('en')),
    learnIt: await digest(learnPath('it')),
    lessons_content: await digest(lessonContent),
  }));
}

async function snapshot() {
  const out = {};
  for (const [name, u] of Object.entries(users)) {
    for (const api of [null, 1]) out[`${name}/api=${api}`] = await snapshotFor(u, api);
    out[`${name}/earnings`] = await digest(`select * from public.poly_earnings('${u}', '${TZ}')`);
  }
  // Sin sesión: el camino vacío.
  out.anonymousRoute = await asClient(null, null, () =>
    all(`select * from public.my_curriculum_route('en')`),
  );
  return out;
}

/** Llamadas a `fn` (firma regprocedure) que hace `sql` como `u`, contadas en una transacción. */
async function callsOf(u, fn, sql) {
  await db.exec("set track_functions = 'all'");
  await db.exec('begin');
  // En PGlite los contadores pendientes no se vacían al terminar la transacción: se mide la diferencia.
  const calls = async () =>
    (
      await one(`select coalesce(pg_stat_get_xact_function_calls($1::regprocedure), 0)::int n`, [
        fn,
      ])
    ).n;
  try {
    const start = await calls();
    await asClient(u, null, () => all(sql));
    return (await calls()) - start;
  } finally {
    await db.exec('rollback');
  }
}

const COUNTED = {
  metricsPerAchievements: [
    'public.achievement_metrics(uuid)',
    `select * from public.get_my_achievements()`,
  ],
  routesPerVisibleUnits: [
    'public.curriculum_route_for(uuid, text, text, smallint)',
    `select * from public.curriculum_visible_unit_ids()`,
  ],
  routesPerMyRoute: [
    'public.curriculum_route_for(uuid, text, text, smallint)',
    `select * from public.my_curriculum_route('en')`,
  ],
  unitVisiblePerExerciseWords: [
    'public.curriculum_unit_visible(text)',
    `select * from public.exercise_words limit 200`,
  ],
};

async function counts(u) {
  const out = {};
  for (const [k, [fn, sql]] of Object.entries(COUNTED)) out[k] = await callsOf(u, fn, sql);
  return out;
}

const policyQuals = () =>
  all(`select tablename, policyname, permissive, roles::text, qual from pg_policies
       where schemaname = 'public' and tablename in ('curriculum_units', 'lessons', 'exercises', 'exercise_words', 'words')
       order by 1, 2`);

let before0;
let beforeCounts;
let beforePolicies;
let coursePt;

before(async () => {
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.sql') && f !== MIGRATION)
    .sort();
  db = await createDb({ files });

  let n = 0;
  const onboard = async (language, level) => {
    n += 1;
    const u = await createUser(db, `qp${n}@test.dev`);
    await asClient(u, null, () =>
      db.query(`select public.complete_onboarding($1, 'bolt', $2, $3, 10::smallint)`, [
        `qp_user_${n}`,
        language,
        level,
      ]),
    );
    return u;
  };
  users.enA1 = await onboard('en', 'A1');
  users.enA2 = await onboard('en', 'A2');
  // Otros idiomas, los que estén disponibles en esta base (fr/pt/zh se habilitan con pendientes).
  for (const lang of ['it', 'fr', 'pt', 'zh']) {
    try {
      users[lang] = await onboard(lang, 'A1');
    } catch (err) {
      if (!/language_unavailable/.test(String(err.message))) throw err;
    }
  }
  assert.ok(users.it, 'italiano disponible');
  // Inglés desde portugués (curso que no es el por defecto del idioma: sin rutas).
  users.enPt = await onboard('en', 'A1');
  const pt = await one(`select code from public.courses where code = 'en-from-pt'`);
  if (pt) {
    await db.query(
      `insert into public.user_courses (user_id, course_code, start_level) values ($1, 'en-from-pt', 'A1')
       on conflict do nothing`,
      [users.enPt],
    );
    await db.query(`update public.profiles set active_course_code = 'en-from-pt' where id = $1`, [
      users.enPt,
    ]);
  }
  coursePt = (
    await one(`select active_course_code c from public.profiles where id = $1`, [users.enPt])
  ).c;

  // Progreso y logros para enA1: lecciones (una perfecta), actividad de varios días, logros evaluados.
  const lessons = await all(
    `select l.id from public.lessons l join public.curriculum_units u on u.id = l.unit_id
      where u.language_code = 'en' and u.course_code = (select code from public.courses where target_language = 'en' and is_default)
        and l.is_published and u.is_published
      order by u.level, u.position, l.position limit 6`,
  );
  for (const [i, l] of lessons.entries()) {
    await db.query(
      `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy,
         last_accuracy, first_completed_at, last_completed_at)
       values ($1, $2, 1, $3, $3, now(), now())`,
      [users.enA1, l.id, i === 0 ? 1 : 0.8],
    );
  }
  for (let d = 0; d < 9; d++) {
    await db.query(
      `insert into public.user_daily_activity (user_id, activity_date, sessions_completed, answers, correct_answers, seconds_spent)
       values ($1, current_date - $2::int, 1, 10, 9, 900)`,
      [users.enA1, d],
    );
  }
  await db.query('select public.evaluate_achievements($1)', [users.enA1]);

  before0 = await snapshot();
  beforeCounts = await counts(users.enA1);
  beforePolicies = await policyQuals();
  await db.exec(migrationSql);
});

test('la foto tiene contenido (la comparación no es trivial)', () => {
  const s = before0['enA1/api=null'];
  assert.ok(s.units.n > 10, `unidades: ${s.units.n}`);
  assert.ok(s.exercises.n > 100, `ejercicios: ${s.exercises.n}`);
  assert.ok(s.exerciseWords.n > 50, `exercise_words: ${s.exerciseWords.n}`);
  assert.ok(s.routeEn.length > 5, 'camino de inglés');
  assert.ok(
    s.routeEn.some((r) => r.route_id),
    'inglés A1 tiene ruta (se ejercita curriculum_route_for)',
  );
  assert.ok(
    s.achievements.some((a) => a.progress > 0),
    'algún logro con progreso',
  );
  assert.ok(before0['enA1/earnings'].n > 0, 'poly_earnings con filas');
  assert.ok(before0['it/api=null'].routeIt.length > 0, 'camino de italiano');
  assert.equal(coursePt, 'en-from-pt', 'hay una cuenta en un curso que no es el por defecto');
});

test('mismos resultados después de la migración', async () => {
  assert.deepEqual(await snapshot(), before0);
});

test('las funciones caras se llaman menos', async () => {
  const after = await counts(users.enA1);
  // Antes: achievement_metrics una vez por logro; ahora una sola.
  assert.ok(beforeCounts.metricsPerAchievements > 10, JSON.stringify(beforeCounts));
  assert.equal(after.metricsPerAchievements, 1);
  // Antes: curriculum_route_for por unidad del curso por defecto; ahora por (idioma, nivel) / nivel.
  assert.ok(
    after.routesPerVisibleUnits < beforeCounts.routesPerVisibleUnits,
    JSON.stringify({ beforeCounts, after }),
  );
  assert.ok(
    after.routesPerMyRoute < beforeCounts.routesPerMyRoute,
    JSON.stringify({ beforeCounts, after }),
  );
  const levels =
    await one(`select count(distinct level)::int n from public.curriculum_units where language_code = 'en' and is_published
                              and course_code = (select code from public.courses where target_language = 'en' and is_default)`);
  assert.ok(after.routesPerMyRoute <= levels.n, JSON.stringify({ after, levels }));
  // exercise_words ya no evalúa curriculum_unit_visible por fila.
  assert.ok(beforeCounts.unitVisiblePerExerciseWords > 0, JSON.stringify(beforeCounts));
  assert.equal(after.unitVisiblePerExerciseWords, 0);
});

test('las políticas cambian sólo en exercises y exercise_words; helpers sin acceso anónimo', async () => {
  const after = await policyQuals();
  const changed = after.filter((p, i) => p.qual !== beforePolicies[i].qual).map((p) => p.tablename);
  assert.deepEqual(changed.sort(), ['exercise_words', 'exercises']);
  assert.deepEqual(
    after.map(({ qual, ...rest }) => rest),
    beforePolicies.map(({ qual, ...rest }) => rest),
  );
  for (const fn of [
    'public.curriculum_visible_lesson_ids()',
    'public.curriculum_exercise_unit_id(text)',
    'public.curriculum_word_unit_id(text)',
  ]) {
    const r = await one(
      `select p.prosecdef sd, p.provolatile v, array_to_string(p.proconfig, ',') cfg,
              has_function_privilege('anon', p.oid, 'execute') anon,
              has_function_privilege('authenticated', p.oid, 'execute') auth
         from pg_proc p where p.oid = $1::regprocedure`,
      [fn],
    );
    assert.deepEqual(r, { sd: true, v: 's', cfg: 'search_path=""', anon: false, auth: true }, fn);
  }
});

test('rollback: misma foto, políticas y funciones como antes; reaplicar es idempotente', async () => {
  await db.exec(rollbackSql);
  assert.deepEqual(await policyQuals(), beforePolicies);
  assert.equal(
    (
      await one(`select count(*)::int n from pg_proc where proname in
                ('curriculum_visible_lesson_ids', 'curriculum_exercise_unit_id', 'curriculum_word_unit_id')`)
    ).n,
    0,
  );
  assert.match(
    (
      await one(
        `select prosrc from pg_proc where oid = 'public.poly_earnings(uuid, text)'::regprocedure`,
      )
    ).prosrc,
    /group by l\.unit_id, cfg\.c/,
  );
  assert.deepEqual(await snapshot(), before0);
  assert.deepEqual(await counts(users.enA1), beforeCounts);

  await db.exec(migrationSql);
  await db.exec(migrationSql);
  assert.deepEqual(await snapshot(), before0);
  assert.equal((await counts(users.enA1)).metricsPerAchievements, 1);
});
