// Publicación de inglés A1 U13 y U14 al final de A1 (scripts/build-a1-publish-sql.ts): correcciones de
// U14, ruta en.a1.route.v3, traslado de las cuentas y marcha atrás. Todo en una base desechable.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';

import { createDb, createUser, as } from './harness.mjs';
import { gradeWithSpec } from '../../shared/grading.ts';
import { answerAll, helpers } from './learningHelpers.mjs';
import {
  A1_PUBLISH,
  A1_PUBLISH_DOWN,
  ROUTE_V3,
  a1PublishSql,
} from '../../scripts/build-a1-publish-sql.ts';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const FIXES = '20270408120000_en_a1_u14_fixes.sql';
const V1 = ROUTE_V3.slice(0, 12);
const OLD = 0;
const NEW = 1;

let db;
let h;
const users = {};
let before_;
let ids;

const errorOf = (p) =>
  p.then(
    () => null,
    (e) => e,
  );
const routes = () =>
  h.all(
    `select user_id, route_id, source, assigned_at::text a from public.user_curriculum_routes order by 1`,
  );
const progress = () =>
  h.all(`select * from public.user_lesson_progress order by user_id, lesson_id`);
const unlockMap = async (user) =>
  Object.fromEntries(
    (
      await h.all(
        `select l.id, public.is_lesson_unlocked($1, l.id) ok from public.lessons l
         where l.is_published and l.unit_id like 'a%-u%' order by 1`,
        [user],
      )
    ).map((r) => [r.id, r.ok]),
  );
/** Las unidades de A1 que recibe una app (con su nivel de cliente), en orden. */
const seen = async (user, api) => {
  await db.query(`select set_config('request.headers', $1, false)`, [
    api ? JSON.stringify({ 'x-polygo-curriculum-api': String(api) }) : '{}',
  ]);
  try {
    return await as(db, 'authenticated', user, async () => {
      const route = (await db.query(`select * from public.my_curriculum_route('en')`)).rows
        .filter((r) => r.level === 'A1')
        .sort((x, y) => x.unit_order - y.unit_order)
        .map((r) => r.unit_id);
      const table = (
        await db.query(`select id from public.curriculum_units
          where language_code = 'en' and level = 'A1' and course_code = 'en-from-es' order by position`)
      ).rows.map((r) => r.id);
      return { route, table };
    });
  } finally {
    await db.query(`select set_config('request.headers', '', false)`);
  }
};
const complete = async (user, units) =>
  db.query(
    `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy,
       first_completed_at, last_completed_at)
     select $1, l.id, 1, 0.9, 0.9, now(), now() from public.lessons l
     where l.unit_id = any($2) and l.is_published`,
    [user, units],
  );

before(async () => {
  ids = a1PublishSql().ids;
  // Sin las cargas de cursos posteriores al español neutro ni las correcciones de texto que las tocan:
  // no intervienen acá y multiplican el tiempo.
  const heavy =
    /(_from_|neutral_spanish_leftovers|de_content_fixes|chau_rioplatense|_(it|pt|zh|fr|es|de|ja)_b1\.)/;
  const files = readdirSync(new URL('../migrations/', import.meta.url))
    .filter((f) => f.endsWith('.sql') && (f < '20270105' || !heavy.test(f)))
    .sort();
  assert.ok(files.includes(FIXES));
  db = await createDb({ files: files.filter((f) => f < FIXES) });
  h = helpers(db);
  users.none = await createUser(db, 'none@test.dev');
  users.u3 = await createUser(db, 'u3@test.dev');
  users.u7 = await createUser(db, 'u7@test.dev');
  users.done = await createUser(db, 'done@test.dev');
  await complete(users.u3, V1.slice(0, 3));
  await complete(users.u7, V1.slice(0, 7));
  await complete(users.done, V1);
  before_ = { routes: await routes(), progress: await progress(), unlock: {} };
  for (const [k, u] of Object.entries(users)) before_.unlock[k] = await unlockMap(u);
});

test('los archivos son la salida exacta del generador', () => {
  const { sql, down } = a1PublishSql();
  assert.equal(read(`pending/${A1_PUBLISH}`), sql);
  assert.equal(read(`rollback/${A1_PUBLISH_DOWN}`), down);
});

test('sin las correcciones de U14 aborta y no cambia nada', async () => {
  const err = await errorOf(db.exec(read(`pending/${A1_PUBLISH}`)));
  assert.match(String(err?.message), /falta aplicar 20270408120000/);
  assert.deepEqual(await routes(), before_.routes);
  await db.exec(read(`migrations/${FIXES}`));
});

test('las respuestas que se rechazaban ahora se aceptan; una incorrecta no', async () => {
  for (const [prompt, good, bad] of [
    ['La leche cuesta dos dólares.', 'The milk costs two dollars.', 'The milk costs ten dollars.'],
    [
      '¿Cuánto cuesta la computadora?',
      'How much does the computer cost?',
      'How much does the book cost?',
    ],
    [
      'No, eso es todo. Aquí tiene.',
      "No, that's all. Here you go.",
      "Yes, that's all. Here you go.",
    ],
  ]) {
    const rows = await h.all(
      `select e.id, v.answer, v.accepted_answers, v.payload, v.grading_spec
       from public.exercises e join public.exercise_item_versions v on v.id = e.item_version_id
       where e.lesson_id like 'a1-u14-%' and e.payload ->> 'type' = 'translate_write' and v.payload::text like $1`,
      [`%${prompt}%`],
    );
    assert.ok(rows.length >= 1, prompt);
    for (const r of rows) {
      const verdict = (value) => gradeWithSpec(r.grading_spec, r, { kind: 'text', value });
      assert.equal(verdict(good).correct, true, `${r.id}: ${good}`);
      assert.equal(verdict(bad).correct, false, `${r.id}: ${bad}`);
    }
  }
});

test('publica U13 y U14 y pasa las cuentas a la v3 sin tocar el progreso', async () => {
  const others = () =>
    h.all(
      `select id from public.lessons where not is_published and unit_id <> all($1) order by 1`,
      [ids.units],
    );
  const unpublished = await others();
  await db.exec(read(`pending/${A1_PUBLISH}`));
  assert.deepEqual(
    await routes(),
    before_.routes.map((r) => ({ ...r, route_id: 'en.a1.route.v3' })),
  );
  assert.deepEqual(await progress(), before_.progress);
  assert.deepEqual(await others(), unpublished, 'lo demás sin publicar sigue igual');
  assert.equal(
    (await h.one(`select enabled from public.curriculum_routes where id = 'en.a1.route.v2'`))
      .enabled,
    false,
  );
});

test('reaplicar no cambia nada', async () => {
  const snap = await routes();
  await db.exec(read(`pending/${A1_PUBLISH}`));
  assert.deepEqual(await routes(), snap);
});

test('nadie pierde ni gana lecciones de antes; U13 se abre sólo al terminar U12', async () => {
  for (const [k, u] of Object.entries(users)) {
    const now = await unlockMap(u);
    for (const [lesson, ok] of Object.entries(before_.unlock[k]))
      assert.equal(now[lesson], ok, `${k} ${lesson}`);
    assert.equal(now['a1-u13-l01'], k === 'done', k);
    assert.equal(now['a1-u14-l01'], false, k);
  }
});

test('la app ve 14 unidades en orden, con cualquier versión, y las altas nuevas también', async () => {
  users.fresh = await createUser(db, 'fresh@test.dev'); // como Google/Apple: sin nivel de cliente declarado
  for (const u of [users.u3, users.fresh])
    for (const api of [OLD, NEW]) {
      const s = await seen(u, api);
      assert.deepEqual(s.route, ROUTE_V3);
      assert.deepEqual(s.table, ROUTE_V3);
    }
});

test(
  'las 22 lecciones se juegan enteras, encadenadas, con el corrector del servidor',
  { timeout: 600_000 },
  async () => {
    const lessons = await h.all(
      `select l.id, (select count(*)::int from public.exercises e where e.lesson_id = l.id and e.is_published) n
     from public.lessons l where l.unit_id = any($1) and l.is_published order by l.unit_id, l.position`,
      [ids.units],
    );
    assert.equal(lessons.length, 22);
    const user = users.done;
    for (const l of lessons) {
      assert.equal(
        (await h.one(`select public.is_lesson_unlocked($1, $2) ok`, [user, l.id])).ok,
        true,
        `${l.id} desbloqueada`,
      );
      // Energía llena para cada lección (jugar 22 seguidas la agota).
      await db.query(`delete from public.user_energy where user_id = $1`, [user]);
      const session = randomUUID();
      const started = await h.startLesson(user, session, l.id);
      assert.equal(started.presentations.length, l.n, l.id);
      const r = await h.submitLesson(
        user,
        session,
        l.id,
        answerAll(await h.snapshotsOf(user, session)),
      );
      assert.deepEqual([l.id, r.first_try_correct], [l.id, l.n]);
    }
  },
);

test('la marcha atrás devuelve las cuentas a la v1, esconde U13/U14 y conserva el progreso', async () => {
  const saved = await progress();
  await db.exec(read(`rollback/${A1_PUBLISH_DOWN}`));
  assert.deepEqual(await progress(), saved);
  const old = (await routes()).filter((r) => r.user_id !== users.fresh);
  assert.deepEqual(old, before_.routes);
  assert.deepEqual((await seen(users.done, NEW)).table, V1);
  const later = await createUser(db, 'later@test.dev');
  assert.deepEqual((await seen(later, NEW)).route, V1);
  // Y se puede volver a publicar.
  await db.exec(read(`pending/${A1_PUBLISH}`));
  assert.deepEqual((await seen(later, NEW)).route, ROUTE_V3);
});
