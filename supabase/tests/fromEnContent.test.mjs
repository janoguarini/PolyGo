// Francés para angloparlantes (docs/FROM_EN.md): 20270313120000_from_en_courses.sql y la carga
// 20270313120100_fr_from_en.sql. El curso queda completo, oculto, sin publicar y en su curso (por el
// prefijo fre-); el francés desde español no cambia y nadie de siempre ve nada.
import { test, describe, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb, createUser, as } from './harness.mjs';

const pending = (name) => readFileSync(new URL(`../pending/${name}`, import.meta.url), 'utf8');

async function levelsOf(db) {
  const { rows } = await db.query(
    `select u.level, count(*)::int as n, bool_or(u.is_published) as any_pub,
            bool_and(u.is_published) as all_pub, bool_and(u.course_code = 'fr-from-en') as own,
            bool_and(u.language_code = 'fr') as fr
     from public.curriculum_units u where u.id like 'fre-%' group by u.level order by u.level`,
  );
  return Object.fromEntries(rows.map((r) => [r.level, r]));
}

describe('carga de fr-from-en', () => {
  let db;
  before(async () => {
    db = await createDb();
  });

  test('el curso existe, oculto, desde inglés y con el prefijo fre', async () => {
    const { rows } = await db.query(
      `select target_language, source_language, is_default, status, content_prefix
       from public.courses where code = 'fr-from-en'`,
    );
    assert.deepEqual(rows[0], {
      target_language: 'fr',
      source_language: 'en',
      is_default: false,
      status: 'hidden',
      content_prefix: 'fre',
    });
  });

  test('42 unidades A1–B1, sin publicar, en su curso y en francés', async () => {
    const levels = await levelsOf(db);
    assert.deepEqual(
      Object.values(levels).map((r) => [r.level, r.n]),
      [
        ['A1', 17],
        ['A2', 13],
        ['B1', 12],
      ],
    );
    for (const r of Object.values(levels)) {
      assert.equal(r.any_pub, false);
      assert.equal(r.own, true);
      assert.equal(r.fr, true);
    }
  });

  test('lecciones (B1 en lecciones cortas), palabras y ejercicios sin publicar', async () => {
    const q = async (sql) => (await db.query(sql)).rows[0];
    const lessons = await q(
      `select count(*)::int n, bool_or(is_published) pub,
              count(*) filter (where id ~ '^fre-b1-.*-p2$')::int parts
       from public.lessons where id like 'fre-%'`,
    );
    const words = await q(
      `select count(*)::int n, bool_or(is_published) pub, count(distinct course_code)::int c
       from public.words where id like 'fre-%'`,
    );
    const exercises = await q(
      `select count(*)::int n, bool_or(is_published) pub from public.exercises where id like 'fre-%'`,
    );
    assert.equal(lessons.n, 480);
    assert.equal(lessons.pub, false);
    assert.equal(lessons.parts, 60);
    assert.equal(words.n, 752);
    assert.equal(words.pub, false);
    assert.equal(words.c, 1);
    assert.equal(exercises.n, 4198);
    assert.equal(exercises.pub, false);
  });

  test('el apoyo está en inglés: traducción de una palabra', async () => {
    const { rows } = await db.query(
      `select w.translation_es as translation from public.words w where w.id = 'fre-bonjour'`,
    );
    assert.match(rows[0].translation, /hello|good morning/i);
  });

  test('el francés desde español no cambia: ninguna unidad ajena en su curso', async () => {
    const { rows } = await db.query(
      `select count(*)::int n from public.curriculum_units
       where course_code = 'fr-from-es' and id like 'fre-%'`,
    );
    assert.equal(rows[0].n, 0);
  });

  test('quien estudia francés desde español no ve nada del curso nuevo', async () => {
    const user = await createUser(db, 'fr-learner@example.com');
    await db.query(
      `update public.profiles set target_language = 'fr', onboarding_completed_at = now() where id = $1`,
      [user],
    );
    const seen = await as(db, 'authenticated', user, () =>
      db.query(
        `select (select count(*) from public.curriculum_units where id like 'fre-%')::int u,
                (select count(*) from public.words where id like 'fre-%')::int w`,
      ),
    );
    assert.deepEqual(seen.rows[0], { u: 0, w: 0 });
  });
});

describe('publicación de fr-from-en (pendiente)', () => {
  let db;
  before(async () => {
    db = await createDb();
  });

  test('publica todo A1–B1 y es idempotente', async () => {
    await db.exec(pending('20270313120200_publish_fr_from_en.sql'));
    const after = await levelsOf(db);
    for (const level of ['A1', 'A2', 'B1']) assert.equal(after[level].all_pub, true, level);
    await db.exec(pending('20270313120200_publish_fr_from_en.sql'));
    assert.deepEqual(await levelsOf(db), after);
  });
});
