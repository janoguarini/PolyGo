import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  ALL_COURSES,
  COURSES,
  courseLanguageConfig,
  selectableCoursesFor,
} from '../../shared/courses';
import { fromEnCourse, fromEnWritingTasks } from '../from-en/course';
import { ES_FROM_IT_WRITING_TASKS } from '../from-en/generated/writing-es-it';
import { FR_FROM_IT_WRITING_TASKS } from '../from-en/generated/writing-fr-it';
import { DE_FROM_IT_WRITING_TASKS } from '../from-en/generated/writing-de-it';
import { ZH_FROM_IT_WRITING_TASKS } from '../from-en/generated/writing-zh-it';
import { PT_FROM_IT_WRITING_TASKS } from '../from-en/generated/writing-pt-it';
import { contentLanguage, courseSpec, type CourseKey } from '../from-en/namespaces';
import { targetSource } from '../from-en/sources';
import { RANKED_BANK_SOURCES } from '../ranked-bank';
import { ES_WORD_RUSH_SUPPORT_FR } from '../word-rush/es-support';
import { ES_WORD_RUSH_SUPPORT_IT } from '../word-rush/es-support-it';
import { fromEnSql } from '../../scripts/build-from-en-sql';
import { asCurrentContent } from '../../scripts/neutral-patch';

/**
 * Cursos para italohablantes (docs/FROM_EN.md §8): los cursos de siempre con el apoyo en italiano
 * (es-from-it, prefijo esi; fr-from-it, prefijo fri). Abiertos el 2026-12-26.
 */

const CASES: {
  key: CourseKey;
  units: number;
  name: string;
  migration: string;
  writing: typeof ES_FROM_IT_WRITING_TASKS;
}[] = [
  {
    key: 'es-it',
    units: 41,
    name: 'spagnolo',
    migration: '20270328120100_es_from_it.sql',
    writing: ES_FROM_IT_WRITING_TASKS,
  },
  {
    key: 'fr-it',
    units: 42,
    name: 'francese',
    migration: '20270329120100_fr_from_it.sql',
    writing: FR_FROM_IT_WRITING_TASKS,
  },
  {
    key: 'pt-it',
    units: 40,
    name: 'portoghese',
    migration: '20270330120100_pt_from_it.sql',
    writing: PT_FROM_IT_WRITING_TASKS,
  },
  {
    key: 'zh-it',
    units: 40,
    name: 'cinese',
    migration: '20270331120100_zh_from_it.sql',
    writing: ZH_FROM_IT_WRITING_TASKS,
  },
  {
    key: 'de-it',
    units: 42,
    name: 'tedesco',
    migration: '20270401120100_de_from_it.sql',
    writing: DE_FROM_IT_WRITING_TASKS,
  },
  {
    key: 'ja-it',
    units: 40,
    name: 'giapponese',
    migration: '20270402120100_ja_from_it.sql',
    writing: [],
  },
];

describe.each(CASES)('$key (content/from-en)', ({ key, units, name, migration, writing }) => {
  const { namespace: ns, code, target } = courseSpec(key);
  const course = fromEnCourse(key);
  const lessons = course.path.flatMap((p) => p.lessons);
  const exercises = lessons.flatMap((l) => l.exercises);

  it('todas las unidades están traducidas y el validador no encuentra problemas', () => {
    expect(course.missing).toEqual([]);
    expect(course.problems).toEqual([]);
    expect(course.path).toHaveLength(units);
    expect(code).toBe(`${target}-from-it`);
  });

  it('lo que se enseña es lo mismo que en el curso de origen', () => {
    const source = targetSource(key).units;
    course.path.forEach((p, i) => {
      expect(p.unit.words.map((w) => w.text)).toEqual(source[i]!.unit.words.map((w) => w.text));
    });
  });

  it('ids propios con el prefijo del curso', () => {
    for (const p of course.path) {
      expect(p.language).toBe(ns);
      for (const w of p.unit.words) expect(w.id.startsWith(`${ns}-`)).toBe(true);
    }
    for (const l of lessons) expect(l.id.startsWith(`${ns}-`)).toBe(true);
    for (const e of exercises) if (e.id) expect(e.id.startsWith(`${ns}.`)).toBe(true);
  });

  it('los repasos generados tienen consignas en italiano', () => {
    const generated = lessons.filter((l) => l.kind !== 'lesson' && l.kind !== 'context');
    expect(generated.length).toBeGreaterThan(100);
    for (const l of generated) {
      expect(l.title).not.toMatch(
        /Review|Listening|Words of|Repaso|Escucha|Palabras|Révision|Revisão/,
      );
      for (const e of l.exercises)
        expect(e.prompt.replace(/“[^”]*”/g, '')).not.toMatch(
          /[¿¡]|Translate|Listen|Write|Match|What does|Traduce |Escucha|Escribe|Traduis|Traduza/,
        );
    }
    expect(contentLanguage(ns).support).toEqual({ code: 'it', targetName: name });
  });

  it('la carga es la salida exacta del generador y no publica nada', () => {
    const file = join(__dirname, '../../supabase/migrations', migration);
    const { sql } = fromEnSql(key);
    expect(sql === asCurrentContent(readFileSync(file, 'utf8'))).toBe(true);
    expect(sql).not.toMatch(/is_published\s*=\s*true|set is_published/i);
    expect(sql).not.toContain(`"language_code":"${ns}"`);
    expect(sql).not.toMatch(/\((lo|la) dice /);
  });

  it('las tareas de escritura generadas están al día', () => {
    expect(writing).toEqual(fromEnWritingTasks(key));
    for (const t of writing) expect(t.id.startsWith(`${ns}.`)).toBe(true);
  });

  it('el curso está abierto en la app con A1–B1 y con apoyo en italiano', () => {
    const c = ALL_COURSES.find((x) => x.code === code)!;
    expect([c.target, c.source, c.status, c.isDefault]).toEqual([target, 'it', 'available', false]);
    expect(c.levels).toEqual(['A1', 'A2', 'B1']);
    expect(COURSES.some((x) => x.code === code)).toBe(true);
    expect(selectableCoursesFor('it').some((x) => x.code === code)).toBe(true);
    expect(courseLanguageConfig(c).support).toEqual({ code: 'it', targetName: name });
  });

  (target in RANKED_BANK_SOURCES ? it : it.skip)(
    'Ranked: el banco avanzado del idioma tiene consignas en italiano',
    () => {
      expect(RANKED_BANK_SOURCES[target as keyof typeof RANKED_BANK_SOURCES]).toContain('it');
    },
  );
});

describe('Ranked del español para italohablantes', () => {
  it('el Word Rush del español tiene consignas en italiano', () => {
    expect([...ES_WORD_RUSH_SUPPORT_IT.keys()]).toEqual([...ES_WORD_RUSH_SUPPORT_FR.keys()]);
  });
});

describe('los cursos de siempre no cambian', () => {
  it('inglés para italohablantes sigue sin apoyo propio', () => {
    const support = (code: string) =>
      courseLanguageConfig(ALL_COURSES.find((x) => x.code === code)!).support;
    expect(support('en-from-it')).toBeUndefined();
    expect(support('es-from-pt')?.code).toBe('pt');
    expect(support('es-from-en')?.code).toBe('en');
  });
});
