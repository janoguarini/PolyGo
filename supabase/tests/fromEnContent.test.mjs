// Cursos para angloparlantes (docs/FROM_EN.md): 20270313120000_from_en_courses.sql y las cargas
// 20270313120100_fr_from_en.sql, 20270313120300_pt_from_en.sql, 20270313120500_it_from_en.sql, 20270313120700_zh_from_en.sql, 20270313120900_de_from_en.sql y 20270313121100_ja_from_en.sql. Cada curso queda completo, oculto,
// sin publicar y en su curso (por el prefijo); el curso desde español no cambia y nadie de siempre ve
// nada.
import { test, describe, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb, createUser, as } from './harness.mjs';

const pending = (name) => readFileSync(new URL(`../pending/${name}`, import.meta.url), 'utf8');

const COURSES = [
  {
    code: 'fr-from-en',
    target: 'fr',
    prefix: 'fre',
    levels: [
      ['A1', 17],
      ['A2', 13],
      ['B1', 12],
    ],
    lessons: 480,
    words: 752,
    exercises: 4198,
    word: ['fre-bonjour', /hello|good morning/i],
    publish: '20270313120200_publish_fr_from_en.sql',
  },
  {
    code: 'pt-from-en',
    target: 'pt',
    prefix: 'pte',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 681,
    exercises: 3867,
    word: ['pte-obrigado', /thank/i],
    publish: '20270313120400_publish_pt_from_en.sql',
  },
  {
    code: 'it-from-en',
    target: 'it',
    prefix: 'ite',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 700,
    exercises: 3827,
    word: ['ite-grazie', /thank/i],
    publish: '20270313120600_publish_it_from_en.sql',
  },
  {
    code: 'zh-from-en',
    target: 'zh',
    prefix: 'zhe',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 641,
    exercises: 3824,
    word: ['zhe-xie-xie', /thank/i],
    publish: '20270313120800_publish_zh_from_en.sql',
  },
  {
    code: 'de-from-en',
    target: 'de',
    prefix: 'dee',
    levels: [
      ['A1', 17],
      ['A2', 13],
      ['B1', 12],
    ],
    lessons: 480,
    words: 705,
    exercises: 4199,
    word: ['dee-danke', /thank/i],
    publish: '20270313121000_publish_de_from_en.sql',
  },
  {
    code: 'ja-from-en',
    target: 'ja',
    prefix: 'jae',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 648,
    exercises: 3938,
    word: ['jae-arigatou-gozaimasu', /thank/i],
    publish: '20270313121200_publish_ja_from_en.sql',
  },
  // Español para francófonos (20270314120000_es_from_fr_course.sql): mismo mecanismo, apoyo en francés.
  {
    code: 'es-from-fr',
    target: 'es',
    source: 'fr',
    prefix: 'esf',
    levels: [
      ['A1', 17],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 470,
    words: 737,
    exercises: 4091,
    word: ['esf-hola', /salut|bonjour/i],
    publish: '20270314120200_publish_es_from_fr.sql',
  },
  // Español para lusófonos (20270322120000_es_from_pt_course.sql): apoyo en portugués de Brasil.
  {
    code: 'es-from-pt',
    target: 'es',
    source: 'pt',
    prefix: 'esp',
    levels: [
      ['A1', 17],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 470,
    words: 737,
    exercises: 4091,
    word: ['esp-hola', /olá|oi/i],
    publish: '20270322120200_publish_es_from_pt.sql',
  },
  // Francés para lusófonos (20270323120000_fr_from_pt_course.sql).
  {
    code: 'fr-from-pt',
    target: 'fr',
    source: 'pt',
    prefix: 'frp',
    levels: [
      ['A1', 17],
      ['A2', 13],
      ['B1', 12],
    ],
    lessons: 480,
    words: 752,
    exercises: 4198,
    word: ['frp-bonjour', /olá|bom dia/i],
    publish: '20270323120200_publish_fr_from_pt.sql',
  },
  // Italiano para lusófonos (20270324120000_it_from_pt_course.sql).
  {
    code: 'it-from-pt',
    target: 'it',
    source: 'pt',
    prefix: 'itp',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 700,
    exercises: 3827,
    word: ['itp-grazie', /obrigad/i],
    publish: '20270324120200_publish_it_from_pt.sql',
  },
  // Chino para lusófonos (20270325120000_zh_from_pt_course.sql).
  {
    code: 'zh-from-pt',
    target: 'zh',
    source: 'pt',
    prefix: 'zhp',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 641,
    exercises: 3825,
    word: ['zhp-xie-xie', /obrigad/i],
    publish: '20270325120200_publish_zh_from_pt.sql',
  },
  // Alemán para lusófonos (20270326120000_de_from_pt_course.sql).
  {
    code: 'de-from-pt',
    target: 'de',
    source: 'pt',
    prefix: 'dep',
    levels: [
      ['A1', 17],
      ['A2', 13],
      ['B1', 12],
    ],
    lessons: 480,
    words: 705,
    exercises: 4199,
    word: ['dep-danke', /obrigad/i],
    publish: '20270326120200_publish_de_from_pt.sql',
  },
  // Japonés para lusófonos (20270327120000_ja_from_pt_course.sql).
  {
    code: 'ja-from-pt',
    target: 'ja',
    source: 'pt',
    prefix: 'jpt',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 648,
    exercises: 3938,
    word: ['jpt-arigatou-gozaimasu', /obrigad/i],
    publish: '20270327120200_publish_ja_from_pt.sql',
  },
  // Español para italohablantes (20270328120000_es_from_it_course.sql).
  {
    code: 'es-from-it',
    target: 'es',
    source: 'it',
    prefix: 'esi',
    levels: [
      ['A1', 17],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 470,
    words: 737,
    exercises: 4091,
    word: ['esi-hola', /ciao|salve/i],
    publish: '20270328120200_publish_es_from_it.sql',
  },
  // Francés para italohablantes (20270329120000_fr_from_it_course.sql).
  {
    code: 'fr-from-it',
    target: 'fr',
    source: 'it',
    prefix: 'fri',
    levels: [
      ['A1', 17],
      ['A2', 13],
      ['B1', 12],
    ],
    lessons: 480,
    words: 752,
    exercises: 4198,
    word: ['fri-bonjour', /buongiorno|ciao/i],
    publish: '20270329120200_publish_fr_from_it.sql',
  },
  // Portugués de Brasil para italohablantes (20270330120000_pt_from_it_course.sql).
  {
    code: 'pt-from-it',
    target: 'pt',
    source: 'it',
    prefix: 'pti',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 681,
    exercises: 3866,
    word: ['pti-obrigado', /grazie/i],
    publish: '20270330120200_publish_pt_from_it.sql',
  },
  // Chino para italohablantes (20270331120000_zh_from_it_course.sql).
  {
    code: 'zh-from-it',
    target: 'zh',
    source: 'it',
    prefix: 'zhi',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 641,
    exercises: 3825,
    word: ['zhi-xie-xie', /grazie/i],
    publish: '20270331120200_publish_zh_from_it.sql',
  },
  // Alemán para italohablantes (20270401120000_de_from_it_course.sql).
  {
    code: 'de-from-it',
    target: 'de',
    source: 'it',
    prefix: 'dei',
    levels: [
      ['A1', 17],
      ['A2', 13],
      ['B1', 12],
    ],
    lessons: 480,
    words: 705,
    exercises: 4199,
    word: ['dei-danke', /grazie/i],
    publish: '20270401120200_publish_de_from_it.sql',
  },
  // Japonés para italohablantes (20270402120000_ja_from_it_course.sql).
  {
    code: 'ja-from-it',
    target: 'ja',
    source: 'it',
    prefix: 'jai',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 648,
    exercises: 3938,
    word: ['jai-arigatou-gozaimasu', /grazie/i],
    publish: '20270402120200_publish_ja_from_it.sql',
  },
  // Italiano para francófonos (20270315120000_it_from_fr_course.sql).
  {
    code: 'it-from-fr',
    target: 'it',
    source: 'fr',
    prefix: 'itf',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 700,
    exercises: 3827,
    word: ['itf-grazie', /merci/i],
    publish: '20270315120200_publish_it_from_fr.sql',
  },
  // Portugués de Brasil para francófonos (20270316120000_pt_from_fr_course.sql).
  {
    code: 'pt-from-fr',
    target: 'pt',
    source: 'fr',
    prefix: 'ptf',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 681,
    exercises: 3867,
    word: ['ptf-obrigado', /merci/i],
    publish: '20270316120200_publish_pt_from_fr.sql',
  },
  // Chino para francófonos (20270317120000_zh_from_fr_course.sql).
  {
    code: 'zh-from-fr',
    target: 'zh',
    source: 'fr',
    prefix: 'zhf',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 641,
    exercises: 3825,
    word: ['zhf-xie-xie', /merci/i],
    publish: '20270317120200_publish_zh_from_fr.sql',
  },
  // Japonés para francófonos (20270318120000_ja_from_fr_course.sql).
  {
    code: 'ja-from-fr',
    target: 'ja',
    source: 'fr',
    prefix: 'jaf',
    levels: [
      ['A1', 16],
      ['A2', 12],
      ['B1', 12],
    ],
    lessons: 460,
    words: 648,
    exercises: 3938,
    word: ['jaf-arigatou-gozaimasu', /merci/i],
    publish: '20270318120200_publish_ja_from_fr.sql',
  },
  // Alemán para francófonos (20270319120000_de_from_fr_course.sql).
  {
    code: 'de-from-fr',
    target: 'de',
    source: 'fr',
    prefix: 'def',
    levels: [
      ['A1', 17],
      ['A2', 13],
      ['B1', 12],
    ],
    lessons: 480,
    words: 705,
    exercises: 4199,
    word: ['def-danke', /merci/i],
    publish: '20270319120200_publish_de_from_fr.sql',
  },
];

async function levelsOf(db, { code, target, prefix }) {
  const { rows } = await db.query(
    `select u.level, count(*)::int as n, bool_or(u.is_published) as any_pub,
            bool_and(u.is_published) as all_pub, bool_and(u.course_code = $1) as own,
            bool_and(u.language_code = $2) as lang
     from public.curriculum_units u where u.id like $3 group by u.level order by u.level`,
    [code, target, `${prefix}-%`],
  );
  return Object.fromEntries(rows.map((r) => [r.level, r]));
}

describe('cargas de los cursos desde inglés', () => {
  let db;
  before(async () => {
    db = await createDb();
  });

  for (const c of COURSES) {
    test(`${c.code}: existe, oculto, desde inglés y con su prefijo`, async () => {
      const { rows } = await db.query(
        `select target_language, source_language, is_default, status, content_prefix
         from public.courses where code = $1`,
        [c.code],
      );
      assert.deepEqual(rows[0], {
        target_language: c.target,
        source_language: c.source ?? 'en',
        is_default: false,
        status: 'hidden',
        content_prefix: c.prefix,
      });
    });

    test(`${c.code}: unidades A1–B1 sin publicar, en su curso y en su idioma`, async () => {
      const levels = await levelsOf(db, c);
      assert.deepEqual(
        Object.values(levels).map((r) => [r.level, r.n]),
        c.levels,
      );
      for (const r of Object.values(levels)) {
        assert.equal(r.any_pub, false);
        assert.equal(r.own, true);
        assert.equal(r.lang, true);
      }
    });

    test(`${c.code}: lecciones (B1 en lecciones cortas), palabras y ejercicios sin publicar`, async () => {
      const like = `${c.prefix}-%`;
      const q = async (sql) => (await db.query(sql, [like])).rows[0];
      const lessons = await q(
        `select count(*)::int n, bool_or(is_published) pub,
                count(*) filter (where id ~ '-b1-.*-p2$')::int parts
         from public.lessons where id like $1`,
      );
      const words = await q(
        `select count(*)::int n, bool_or(is_published) pub, count(distinct course_code)::int c
         from public.words where id like $1`,
      );
      const exercises = await q(
        `select count(*)::int n, bool_or(is_published) pub from public.exercises where id like $1`,
      );
      assert.deepEqual(
        [
          lessons.n,
          lessons.pub,
          lessons.parts,
          words.n,
          words.pub,
          words.c,
          exercises.n,
          exercises.pub,
        ],
        [c.lessons, false, 60, c.words, false, 1, c.exercises, false],
      );
    });

    test(`${c.code}: el apoyo está en el idioma del curso`, async () => {
      const { rows } = await db.query(
        `select translation_es as translation from public.words where id = $1`,
        [c.word[0]],
      );
      assert.match(rows[0].translation, c.word[1]);
    });

    test(`${c.code}: el curso desde español no recibe unidades ajenas`, async () => {
      const { rows } = await db.query(
        `select count(*)::int n from public.curriculum_units where course_code = $1 and id like $2`,
        [`${c.target}-from-es`, `${c.prefix}-%`],
      );
      assert.equal(rows[0].n, 0);
    });

    test(`${c.code}: quien estudia ${c.target} desde español no ve nada del curso nuevo`, async () => {
      const user = await createUser(db, `${c.code}-learner@example.com`);
      await db.query(
        `update public.profiles set target_language = $2, onboarding_completed_at = now() where id = $1`,
        [user, c.target],
      );
      const seen = await as(db, 'authenticated', user, () =>
        db.query(
          `select (select count(*) from public.curriculum_units where id like $1)::int u,
                  (select count(*) from public.words where id like $1)::int w`,
          [`${c.prefix}-%`],
        ),
      );
      assert.deepEqual(seen.rows[0], { u: 0, w: 0 });
    });
  }
});

describe('publicación de los cursos desde inglés (pendiente)', () => {
  let db;
  before(async () => {
    db = await createDb();
  });

  for (const c of COURSES) {
    test(`${c.code}: publica todo A1–B1 y es idempotente`, async () => {
      await db.exec(pending(c.publish));
      const after = await levelsOf(db, c);
      for (const level of ['A1', 'A2', 'B1']) assert.equal(after[level].all_pub, true, level);
      await db.exec(pending(c.publish));
      assert.deepEqual(await levelsOf(db, c), after);
    });
  }
});
