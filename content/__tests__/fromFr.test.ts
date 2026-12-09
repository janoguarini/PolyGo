import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ALL_COURSES, COURSES, courseLanguageConfig } from '../../shared/courses';
import { fromEnCourse, fromEnWritingTasks } from '../from-en/course';
import { DE_FROM_FR_WRITING_TASKS } from '../from-en/generated/writing-de-fr';
import { ES_FROM_FR_WRITING_TASKS } from '../from-en/generated/writing-es-fr';
import { IT_FROM_FR_WRITING_TASKS } from '../from-en/generated/writing-it-fr';
import { PT_FROM_FR_WRITING_TASKS } from '../from-en/generated/writing-pt-fr';
import { ZH_FROM_FR_WRITING_TASKS } from '../from-en/generated/writing-zh-fr';
import { contentLanguage, courseSpec, type CourseKey } from '../from-en/namespaces';
import { targetSource } from '../from-en/sources';
import { fromEnSql } from '../../scripts/build-from-en-sql';

/**
 * Cursos para francófonos (docs/FROM_EN.md §6): el español, el italiano, el portugués, el chino, el japonés y el alemán de siempre con el apoyo en
 * francés.
 */

const CASES: {
  key: CourseKey;
  units: number;
  name: string;
  migration: string;
  writing: typeof ES_FROM_FR_WRITING_TASKS;
  /** Sin curso en shared/courses.ts: el japonés y el alemán siguen ocultos (como ja/de-from-en). */
  notInApp?: boolean;
}[] = [
  {
    key: 'es-fr',
    units: 41,
    name: 'espagnol',
    migration: '20270314120100_es_from_fr.sql',
    writing: ES_FROM_FR_WRITING_TASKS,
  },
  {
    key: 'it-fr',
    units: 40,
    name: 'italien',
    migration: '20270315120100_it_from_fr.sql',
    writing: IT_FROM_FR_WRITING_TASKS,
  },
  {
    key: 'pt-fr',
    units: 40,
    name: 'portugais',
    migration: '20270316120100_pt_from_fr.sql',
    writing: PT_FROM_FR_WRITING_TASKS,
  },
  {
    key: 'zh-fr',
    units: 40,
    name: 'chinois',
    migration: '20270317120100_zh_from_fr.sql',
    writing: ZH_FROM_FR_WRITING_TASKS,
  },
  {
    key: 'ja-fr',
    units: 40,
    name: 'japonais',
    migration: '20270318120100_ja_from_fr.sql',
    writing: [],
    notInApp: true,
  },
  {
    key: 'de-fr',
    units: 42,
    name: 'allemand',
    migration: '20270319120100_de_from_fr.sql',
    writing: DE_FROM_FR_WRITING_TASKS,
    notInApp: true,
  },
];

describe.each(CASES)('$key (content/from-en)', ({ key, units, name, migration, writing, notInApp }) => {
  const { namespace: ns, code } = courseSpec(key);
  const course = fromEnCourse(key);
  const lessons = course.path.flatMap((p) => p.lessons);
  const exercises = lessons.flatMap((l) => l.exercises);

  it('todas las unidades están traducidas y el validador no encuentra problemas', () => {
    expect(course.missing).toEqual([]);
    expect(course.problems).toEqual([]);
    expect(course.path).toHaveLength(units);
    expect(course.code).toBe(code);
  });

  it('lo que se enseña es lo mismo que en el curso de origen', () => {
    const source = targetSource(key).units;
    course.path.forEach((p, i) => {
      const s = source[i]!.unit;
      expect(p.unit.words.map((w) => w.text)).toEqual(s.words.map((w) => w.text));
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

  it('los repasos generados tienen consignas en francés', () => {
    const generated = lessons.filter((l) => l.kind !== 'lesson' && l.kind !== 'context');
    expect(generated.length).toBeGreaterThan(100);
    for (const l of generated) {
      expect(l.title).not.toMatch(/Review|Listening|Words of|Repaso|Escucha|Palabras/);
      for (const e of l.exercises)
        expect(e.prompt.replace(/«[^»]*»/g, '')).not.toMatch(
          /[¿¡]|Translate|Listen|Write|Match|What does|Traduce|Escucha|Escribe|Une /,
        );
    }
    expect(contentLanguage(ns).support).toEqual({ code: 'fr', targetName: name });
  });

  it('B1 viene en lecciones cortas (2 partes por lección escrita)', () => {
    const b1 = course.path.filter((p) => p.level === 'B1').flatMap((p) => p.lessons);
    expect(b1.filter((l) => /-p2$/.test(l.id)).length).toBeGreaterThan(0);
  });

  it('la carga es la salida exacta del generador y no publica nada', () => {
    const file = join(__dirname, '../../supabase/migrations', migration);
    const { sql } = fromEnSql(key);
    expect(sql === readFileSync(file, 'utf8')).toBe(true);
    expect(sql).not.toMatch(/is_published\s*=\s*true|set is_published/i);
    expect(sql).not.toContain(`"language_code":"${ns}"`);
    expect(sql).not.toMatch(/\((lo|la) dice /);
  });

  it('las tareas de escritura generadas están al día', () => {
    expect(writing).toEqual(fromEnWritingTasks(key));
    for (const t of writing) expect(t.id.startsWith(`${ns}.`)).toBe(true);
  });

  it('el curso está oculto en la app y con apoyo en francés', () => {
    if (notInApp) {
      expect(ALL_COURSES.some((x) => x.code === code || x.target === courseSpec(key).target)).toBe(
        false,
      );
      return;
    }
    const c = ALL_COURSES.find((x) => x.code === code)!;
    expect([c.source, c.status, c.isDefault]).toEqual(['fr', 'hidden', false]);
    expect(COURSES.some((x) => x.code === code)).toBe(false);
    expect(courseLanguageConfig(c).support).toEqual({ code: 'fr', targetName: name });
  });
});

describe('los cursos de siempre no cambian', () => {
  it('español para angloparlantes, italiano desde español e inglés para francófonos', () => {
    const support = (code: string) =>
      courseLanguageConfig(ALL_COURSES.find((x) => x.code === code)!).support;
    expect(support('es-from-en')?.code).toBe('en');
    expect(support('it-from-es')).toBeUndefined();
    expect(support('en-from-fr')).toBeUndefined();
  });
});
