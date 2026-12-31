// Lecciones cortas B1/B2 (scripts/build-short-lessons-sql.ts), probadas en PGlite: la base con todas
// las migraciones (que cargan el B1/B2), después la
// migración de supabase/pending/ y su deshacer (ops/short-lessons/rollback.sql). Todo en esta base
// desechable.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb, createUser } from './harness.mjs';
import { shortLessonsPlan, shortLessonsSql } from '../../scripts/build-short-lessons-sql.ts';

const MIGRATION = '20270222120000_short_lessons_b1_b2.sql';
const pendingDir = new URL('../pending/', import.meta.url);
const pending = (name) => readFileSync(new URL(name, pendingDir), 'utf8');
const rollbackSql = readFileSync(
  new URL('../../ops/short-lessons/rollback.sql', import.meta.url),
  'utf8',
);

const plan = shortLessonsPlan();
const BASES = plan.bases.map((b) => b.id);

let db;
let user;

const lessonsState = async () =>
  (
    await db.query(
      `select l.id, l.unit_id, l.position, l.title_es, l.is_published, (l.intro is null) no_intro
       from public.lessons l join public.curriculum_units u on u.id = l.unit_id
       where u.level in ('B1', 'B2') order by l.id`,
    )
  ).rows;
const exercisesState = async () =>
  (
    await db.query(
      `select e.id, e.lesson_id, e.position from public.exercises e
       join public.lessons l on l.id = e.lesson_id
       join public.curriculum_units u on u.id = l.unit_id
       where u.level in ('B1', 'B2') order by e.id`,
    )
  ).rows;

before(async () => {
  // Las migraciones cargan todo el B1/B2 (sin publicar; la publicación no cambia el corte).
  db = await createDb();
  user = await createUser(db, 'corta@example.com');
  await db.query(
    `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy, first_completed_at, last_completed_at)
     values ($1, 'b1-u01-l01', 2, 0.9, 0.8, now(), now()), ($1, 'b2-u01-l02', 1, 1, 1, now(), now())`,
    [user],
  );
});

test('el archivo de supabase/pending/ es la salida exacta del generador', () => {
  assert.equal(pending(MIGRATION), shortLessonsSql(plan).sql);
  assert.equal(rollbackSql, shortLessonsSql(plan).rollback);
});

test('parte, mueve, renumera, copia el progreso; no se aplica dos veces; el deshacer vuelve atrás', async () => {
  const lessonsBefore = await lessonsState();
  const exercisesBefore = await exercisesState();
  assert.equal(lessonsBefore.length, 1560);

  await db.exec(pending(MIGRATION));

  const lessons = await lessonsState();
  const exercises = await exercisesState();
  assert.equal(lessons.length, 1560 + plan.parts.length);
  // Mismos ejercicios (ids y posiciones); sólo cambian de lección los del plan.
  assert.equal(exercises.length, exercisesBefore.length);
  const moved = new Map(plan.moves.map((m) => [m.exercise, m.lesson]));
  exercises.forEach((e, i) => {
    const old = exercisesBefore[i];
    assert.equal(e.id, old.id);
    assert.equal(e.position, old.position);
    assert.equal(e.lesson_id, moved.get(e.id) ?? old.lesson_id);
  });
  // Posiciones 1..N sin huecos en cada unidad.
  const byUnit = new Map();
  for (const l of lessons) byUnit.set(l.unit_id, [...(byUnit.get(l.unit_id) ?? []), l.position]);
  for (const [unit, positions] of byUnit) {
    const sorted = [...positions].sort((a, b) => a - b);
    assert.deepEqual(
      sorted,
      sorted.map((_, i) => i + 1),
      unit,
    );
  }
  // Ninguna lección queda con menos de 3 ejercicios ni más de 6.
  const count = new Map();
  for (const e of exercises) count.set(e.lesson_id, (count.get(e.lesson_id) ?? 0) + 1);
  for (const id of [...BASES, ...plan.parts.map((p) => p.id)]) {
    assert.ok(count.get(id) >= 3 && count.get(id) <= 6, `${id}: ${count.get(id)}`);
  }
  // Títulos, publicación e introducción.
  const byId = new Map(lessons.map((l) => [l.id, l]));
  const before1 = new Map(lessonsBefore.map((l) => [l.id, l]));
  for (const b of plan.bases) {
    assert.equal(byId.get(b.id).title_es, `${before1.get(b.id).title_es} · 1/${b.total}`);
  }
  for (const p of plan.parts) {
    const l = byId.get(p.id);
    assert.equal(l.title_es, `${before1.get(p.base).title_es} · ${p.part}/${p.total}`);
    assert.equal(l.is_published, before1.get(p.base).is_published);
    assert.ok(l.no_intro);
  }
  // Cada posición calculada en SQL es la del plan (shortLessons).
  assert.equal(plan.positions.length, lessons.length);
  for (const p of plan.positions) assert.equal(byId.get(p.id)?.position, p.position, p.id);
  // Orden en el mapa: B1 U1 = L1 · L1.2 · L2 · L2.2 · Repaso 1 …
  assert.deepEqual(
    lessons
      .filter((l) => l.unit_id === 'b1-u01')
      .sort((a, b) => a.position - b.position)
      .map((l) => l.id)
      .slice(0, 5),
    ['b1-u01-l01', 'b1-u01-l01-p2', 'b1-u01-l02', 'b1-u01-l02-p2', 'b1-u01-rev1'],
  );
  assert.deepEqual(
    lessons
      .filter((l) => l.unit_id === 'b2-u01')
      .sort((a, b) => a.position - b.position)
      .map((l) => l.id)
      .slice(0, 7),
    [
      'b2-u01-l01',
      'b2-u01-l01-p2',
      'b2-u01-l01-p3',
      'b2-u01-l02',
      'b2-u01-l02-p2',
      'b2-u01-l02-p3',
      'b2-u01-rev1',
    ],
  );
  // Progreso copiado a las partes nuevas.
  const progress = (
    await db.query(
      `select lesson_id, times_completed, best_accuracy::float8 best from public.user_lesson_progress where user_id = $1 order by lesson_id`,
      [user],
    )
  ).rows;
  assert.deepEqual(
    progress.map((p) => [p.lesson_id, p.times_completed, p.best]),
    [
      ['b1-u01-l01', 2, 0.9],
      ['b1-u01-l01-p2', 2, 0.9],
      ['b2-u01-l02', 1, 1],
      ['b2-u01-l02-p2', 1, 1],
      ['b2-u01-l02-p3', 1, 1],
    ],
  );

  // Segunda vez: aborta sin tocar nada.
  await assert.rejects(db.exec(pending(MIGRATION)), /ya aplicada/);

  // Deshacer.
  await db.exec(rollbackSql);
  assert.deepEqual(await lessonsState(), lessonsBefore);
  assert.deepEqual(await exercisesState(), exercisesBefore);
  const after = (
    await db.query(
      `select lesson_id from public.user_lesson_progress where user_id = $1 order by 1`,
      [user],
    )
  ).rows.map((r) => r.lesson_id);
  assert.deepEqual(after, ['b1-u01-l01', 'b2-u01-l02']);
});
