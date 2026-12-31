// Mínimo 5 ejercicios por lección (20270506120000_lessons_min_five), en PGlite: el B1/B2 cargado y
// partido como en producción, la migración, otra vez, la vuelta atrás y de nuevo.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb, createUser } from './harness.mjs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const SHORT = read('../pending/20270222120000_short_lessons_b1_b2.sql');
const UP = read('../pending/20270506120000_lessons_min_five.sql');
const DOWN = read('../rollback/20270506120000_lessons_min_five.down.sql');

let db;
let user;
const rows = async (sql, params = []) => (await db.query(sql, params)).rows;
const lessons = () =>
  rows('select id, unit_id, position, title_es, is_published from public.lessons order by id');
const exercises = () =>
  rows('select id, lesson_id, position, payload::text from public.exercises order by id');
const sizes = async (base) =>
  (
    await rows(
      `select l.title_es, count(e.*)::int n from public.lessons l join public.exercises e on e.lesson_id = l.id
       where l.is_published and (l.id = $1 or l.id like $1 || '-p%') group by l.id order by l.position`,
      [base],
    )
  ).map((r) => [/ · \d\/\d$/.exec(r.title_es)?.[0] ?? '', r.n]);
const progress = () =>
  rows('select * from public.user_lesson_progress order by user_id, lesson_id');
/** Historias (texto o audio) con sus preguntas en más de una lección. */
const splitStories = async () =>
  (
    await rows(`select distinct e.payload -> 'stimulus' ->> 'id' s, regexp_replace(l.id, '-p[0-9]+$', '') b
                from public.exercises e join public.lessons l on l.id = e.lesson_id
                where e.payload -> 'stimulus' ->> 'id' is not null and l.is_published
                group by 1, 2 having count(distinct l.id) > 1`)
  ).map((r) => `${r.b} ${r.s}`);

before(async () => {
  db = await createDb();
  await db.exec(SHORT);
  await db.exec(`update public.lessons l set is_published = true from public.curriculum_units u
                 where u.id = l.unit_id and u.level in ('B1', 'B2');
                 update public.exercises e set is_published = true from public.lessons l join public.curriculum_units u on u.id = l.unit_id
                 where l.id = e.lesson_id and u.level in ('B1', 'B2');
                 update public.curriculum_units set is_published = true where level in ('B1', 'B2');`);
  user = await createUser(db, 'cinco@example.com');
  for (const [id, best] of [
    ['b1-u01-l01', 1],
    ['b1-u01-l01-p2', 0.7],
    ['b2-u01-l01', 0.95],
  ])
    await db.query(
      `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy, first_completed_at, last_completed_at)
       values ($1, $2, 1, $3, $3, now(), now())`,
      [user, id, best],
    );
});

test('rearma las cortas sin tocar ejercicios ni progreso, y se puede repetir y deshacer', async () => {
  const before = { l: await lessons(), e: await exercises(), p: await progress() };
  const short = await rows(`select l.id from public.lessons l where l.is_published
    and (select count(*) from public.exercises e where e.lesson_id = l.id) < 5`);
  assert.ok(short.length > 500, `${short.length} cortas`);
  const stories = await splitStories();
  const fine = before.l.filter((l) => l.id === 'es-b1-u01-l01' || l.id === 'es-b1-u01-l01-p2');

  await db.exec(UP);
  const after = { l: await lessons(), e: await exercises() };

  // Los mismos ejercicios, iguales; el mismo progreso.
  const bare = (list) => list.map(({ lesson_id: _l, ...e }) => e);
  assert.deepEqual(bare(after.e), bare(before.e));
  assert.deepEqual(await progress(), before.p);

  // Ninguna publicada con menos de 5, ni un ejercicio en una despublicada.
  const count = new Map();
  for (const e of after.e) count.set(e.lesson_id, (count.get(e.lesson_id) ?? 0) + 1);
  const units = new Map();
  for (const l of after.l) {
    if (l.is_published) assert.ok(count.get(l.id) >= 5, `${l.id}: ${count.get(l.id)}`);
    if (/-p\d$/.test(l.id) && !l.is_published) assert.equal(count.get(l.id), undefined, l.id);
    units.set(l.unit_id, [...(units.get(l.unit_id) ?? []), l]);
  }
  // Lo publicado, 1..N y en el mismo orden que antes.
  const was = new Map(before.l.map((l) => [l.id, l.position]));
  for (const [unit, list] of units) {
    if (!/b[12]-u/.test(unit)) continue;
    const on = list.filter((l) => l.is_published).sort((a, b) => a.position - b.position);
    assert.deepEqual(
      on.map((l) => l.position),
      on.map((_, i) => i + 1),
      unit,
    );
    const old = on.map((l) => was.get(l.id));
    assert.deepEqual(
      old,
      [...old].sort((a, b) => a - b),
      unit,
    );
  }
  // No parte ninguna historia: sólo quedan las que ya estaban repartidas y no se tocaron.
  const now = await splitStories();
  assert.deepEqual(
    now.filter((x) => !stories.includes(x)),
    [],
  );

  assert.deepEqual(await sizes('b1-u01-l01'), [['', 8]]); // eran 4 y 4
  assert.deepEqual(await sizes('b2-u01-l01'), [['', 9]]); // eran 3, 3 y 3
  // Las que ya eran de 5 no cambian.
  assert.deepEqual(await sizes('es-b1-u01-l01'), [
    [' · 1/2', 5],
    [' · 2/2', 5],
  ]);
  assert.equal(fine.length, 2);
  const [two] = await rows(
    `select regexp_replace(id, '-p2$', '') base from public.lessons
     where id like 'b2-%-p2' and is_published order by id limit 1`,
  );
  assert.deepEqual(await sizes(two.base), [
    [' · 1/2', 5],
    [' · 2/2', 5],
  ]);

  // Nadie queda trabado: a la rearmada le sigue la que venía después.
  const next = async (id) => {
    const [row] = await rows(
      `select n.id from public.lessons l join public.lessons n on n.unit_id = l.unit_id
         and n.is_published and n.position = l.position + 1 where l.id = $1`,
      [id],
    );
    return row.id;
  };
  assert.equal(await next('b1-u01-l01'), 'b1-u01-l02');
  assert.equal(await next('b2-u01-l01'), 'b2-u01-l02');

  // Otra vez: nada. Atrás: todo como estaba. Y de nuevo: lo mismo.
  await db.exec(UP);
  assert.deepEqual({ l: await lessons(), e: await exercises() }, after);
  await db.exec(DOWN);
  assert.deepEqual({ l: await lessons(), e: await exercises(), p: await progress() }, before);
  await db.exec(UP);
  assert.deepEqual({ l: await lessons(), e: await exercises() }, after);
});
