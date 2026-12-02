// Coach: errores clasificados (20270217120000_coach_error_classifications). Reproduce lo que hace la
// Edge Function coach-patterns con las mismas funciones SQL, como service_role, sobre una lección
// real respondida con errores por la ruta corregida del servidor.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { createDb, createUser, as } from './harness.mjs';
import { helpers, answerAll, wrongAnswer, j } from './learningHelpers.mjs';
import {
  buildCoachPatterns,
  classificationRow,
  CLASSIFIER_VERSION,
} from '../../shared/coachPatterns.ts';

let db;
let h;

before(async () => {
  db = await createDb();
  h = helpers(db);
});

/** Lección inglesa terminada con todo mal (primer intento), por la ruta del servidor. */
async function lessonWithErrors(user) {
  const lessonId = await h.lessonWith('fill_blank');
  await db.query(
    `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy,
       last_accuracy, first_completed_at, last_completed_at)
     values ($1, $2, 1, 0.5, 0.5, now(), now()) on conflict do nothing`,
    [user, lessonId],
  );
  const sessionId = randomUUID();
  await h.startLesson(user, sessionId, lessonId);
  // Lo presentado hace rato: una lección no se termina en menos de 1,5 s por ejercicio. Las
  // presentaciones son inmutables (trigger): se atrasan con los triggers apagados, como phase5.test.
  await db.query('set session_replication_role = replica');
  try {
    await db.query(
      `update public.exercise_presentations set presented_at = now() - interval '20 minutes' where session_id = $1`,
      [sessionId],
    );
  } finally {
    await db.query('set session_replication_role = origin');
  }
  const snaps = await h.snapshotsOf(user, sessionId);
  await h.submitLesson(
    user,
    sessionId,
    lessonId,
    answerAll(snaps, wrongAnswer, { client_verdict: 'incorrect' }),
  );
  return snaps.length;
}

/** Lo que hace coach-patterns. */
async function coach(user, version = CLASSIFIER_VERSION) {
  return h.service(async () => {
    const pending = await h.call('coach_pending_errors', [user, version, 300]);
    const rows = pending.map(classificationRow).map((r) => ({ ...r, classifier_version: version }));
    const written = rows.length ? await h.call('coach_save_classifications', [user, j(rows)]) : 0;
    const recent = await h.call('coach_recent_classifications', [user, 300]);
    return { pending, written, recent, response: buildCoachPatterns(recent) };
  });
}

test('clasifica los errores de una lección, los guarda y arma los patrones', async () => {
  const u = await createUser(db, 'coach_patterns_a@test.dev');
  const n = await lessonWithErrors(u);
  const wrong = Number(
    (
      await h.one(
        `select count(*) n from public.exercise_attempt_gradings
         where user_id = $1 and attempt_no = 1 and verdict = 'incorrect'`,
        [u],
      )
    ).n,
  );
  assert.ok(wrong > 0 && wrong <= n);

  const first = await coach(u);
  assert.equal(first.pending.length, wrong);
  assert.equal(first.written, wrong);
  assert.equal(first.pending[0].target_language, 'en');
  assert.equal(first.pending[0].source_language, 'es');
  assert.ok(first.pending.every((p) => p.payload && p.response && 'answer' in p));
  assert.equal(first.recent.rows.length, wrong);
  assert.equal(first.response.supported, true);
  assert.equal(first.response.errors, wrong);

  // Cada fila trae lo que vio la persona (20270218120000): tipo, pregunta o frase, y las válidas.
  for (const r of first.recent.rows) {
    assert.equal(typeof r.exercise_type, 'string', 'exercise_type');
    assert.ok(Array.isArray(r.accepted) && r.accepted.length > 0, 'accepted');
  }
  assert.ok(first.recent.rows.some((r) => typeof r.stimulus === 'string' && r.stimulus.length > 0));

  // Segunda vez: nada pendiente, mismo resultado.
  const again = await coach(u);
  assert.equal(again.pending.length, 0);
  assert.deepEqual(again.response, first.response);
});

test('otra versión del clasificador reclasifica todo', async () => {
  const u = await createUser(db, 'coach_patterns_version@test.dev');
  await lessonWithErrors(u);
  const v1 = await coach(u);
  const v2 = await coach(u, 'patterns.9.9.9');
  assert.equal(v2.pending.length, v1.pending.length);
  const versions = await h.all(
    'select distinct classifier_version v from public.error_classifications where user_id = $1',
    [u],
  );
  assert.deepEqual(
    versions.map((r) => r.v),
    ['patterns.9.9.9'],
  );
});

test('no se guardan clasificaciones de errores ajenos', async () => {
  const a = await createUser(db, 'coach_patterns_owner@test.dev');
  const b = await createUser(db, 'coach_patterns_other@test.dev');
  await lessonWithErrors(a);
  const pendingA = await h.service(() =>
    h.call('coach_pending_errors', [a, CLASSIFIER_VERSION, 300]),
  );
  const rows = pendingA.map(classificationRow);
  const written = await h.service(() => h.call('coach_save_classifications', [b, j(rows)]));
  assert.equal(written, 0);
  const { n } = await h.one(
    'select count(*)::int n from public.error_classifications where user_id = $1',
    [a],
  );
  assert.equal(n, 0);
});

test('sólo el curso activo: un curso de otro idioma no mezcla sus errores', async () => {
  const u = await createUser(db, 'coach_patterns_course@test.dev');
  await lessonWithErrors(u);
  await coach(u);
  // Se pasa a un curso que no es de inglés: lo de inglés no aparece.
  const other = await h.one(
    `select code from public.courses where target_language <> 'en' order by code limit 1`,
  );
  assert.ok(other, 'hace falta un curso que no sea de inglés');
  await db.query('update public.profiles set active_course_code = $2 where id = $1', [
    u,
    other.code,
  ]);
  const r = await coach(u);
  assert.equal(r.recent.rows.length, 0);
  assert.equal(r.response.errors, 0);
});

test('la app no puede llamar las funciones ni leer la tabla', async () => {
  const u = await createUser(db, 'coach_patterns_rls@test.dev');
  for (const sql of [
    `select public.coach_pending_errors('${u}', 'x', 10)`,
    `select public.coach_save_classifications('${u}', '[]'::jsonb)`,
    `select public.coach_recent_classifications('${u}', 10)`,
    'select * from public.error_classifications',
  ]) {
    await assert.rejects(
      as(db, 'authenticated', u, () => db.query(sql)),
      /permission denied/,
      sql,
    );
  }
});

test('coach_save_classifications rechaza lo que no es una lista', async () => {
  const u = await createUser(db, 'coach_patterns_bad@test.dev');
  await assert.rejects(
    h.service(() => h.call('coach_save_classifications', [u, j({ attempt_id: 1 })])),
    /invalid_request/,
  );
});
