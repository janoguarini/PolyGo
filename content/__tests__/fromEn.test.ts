import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  ALL_COURSES,
  COURSES,
  courseLanguageConfig,
  selectableCoursesFor,
} from '../../shared/courses';
import { fromEnCourse, fromEnWritingTasks } from '../from-en/course';
import { DE_FROM_EN_WRITING_TASKS } from '../from-en/generated/writing-de';
import { FR_FROM_EN_WRITING_TASKS } from '../from-en/generated/writing-fr';
import { IT_FROM_EN_WRITING_TASKS } from '../from-en/generated/writing-it';
import { JA_FROM_EN_WRITING_TASKS } from '../from-en/generated/writing-ja';
import { PT_FROM_EN_WRITING_TASKS } from '../from-en/generated/writing-pt';
import { ZH_FROM_EN_WRITING_TASKS } from '../from-en/generated/writing-zh';
import { contentLanguage, type FromEnTarget } from '../from-en/namespaces';
import { targetSource } from '../from-en/sources';
import { fromEnSql } from '../../scripts/build-from-en-sql';
import { asCurrentContent } from '../../scripts/neutral-patch';

/**
 * Cursos para angloparlantes (docs/FROM_EN.md): el idioma de siempre con el apoyo en inglés.
 */

const CASES: {
  target: FromEnTarget;
  ns: string;
  units: number;
  name: string;
  migration: string;
  writing: typeof FR_FROM_EN_WRITING_TASKS;
}[] = [
  {
    target: 'fr',
    ns: 'fre',
    units: 42,
    name: 'French',
    migration: '20270313120100_fr_from_en.sql',
    writing: FR_FROM_EN_WRITING_TASKS,
  },
  {
    target: 'pt',
    ns: 'pte',
    units: 40,
    name: 'Portuguese',
    migration: '20270313120300_pt_from_en.sql',
    writing: PT_FROM_EN_WRITING_TASKS,
  },
  {
    target: 'it',
    ns: 'ite',
    units: 40,
    name: 'Italian',
    migration: '20270313120500_it_from_en.sql',
    writing: IT_FROM_EN_WRITING_TASKS,
  },
  {
    target: 'zh',
    ns: 'zhe',
    units: 40,
    name: 'Chinese',
    migration: '20270313120700_zh_from_en.sql',
    writing: ZH_FROM_EN_WRITING_TASKS,
  },
  {
    target: 'de',
    ns: 'dee',
    units: 42,
    name: 'German',
    migration: '20270313120900_de_from_en.sql',
    writing: DE_FROM_EN_WRITING_TASKS,
  },
  {
    target: 'ja',
    ns: 'jae',
    units: 40,
    name: 'Japanese',
    migration: '20270313121100_ja_from_en.sql',
    writing: JA_FROM_EN_WRITING_TASKS,
  },
];

describe.each(CASES)(
  '$target-from-en (content/from-en)',
  ({ target, ns, units, name, migration: file, writing }) => {
    const course = fromEnCourse(target);
    const lessons = course.path.flatMap((p) => p.lessons);
    const exercises = lessons.flatMap((l) => l.exercises);

    it('todas las unidades están traducidas y el validador no encuentra problemas', () => {
      expect(course.missing).toEqual([]);
      expect(course.problems).toEqual([]);
      expect(course.path).toHaveLength(units);
    });

    it('el francés que se enseña es el mismo que en el curso desde español', () => {
      const source = targetSource(target).units;
      course.path.forEach((p, i) => {
        const s = source[i]!.unit;
        expect(p.unit.words.map((w) => w.text)).toEqual(s.words.map((w) => w.text));
        expect(p.unit.lessons.flatMap((l) => l.exercises.map((e) => e.answer)).length).toBe(
          s.lessons.flatMap((l) => l.exercises).length,
        );
      });
    });

    it('ids propios: unidades, lecciones, palabras e ítems con el prefijo del curso', () => {
      for (const p of course.path) {
        expect(p.language).toBe(ns);
        for (const w of p.unit.words) expect(w.id.startsWith(`${ns}-`)).toBe(true);
      }
      for (const l of lessons) expect(l.id.startsWith(`${ns}-`)).toBe(true);
      for (const e of exercises) if (e.id) expect(e.id.startsWith(`${ns}.`)).toBe(true);
      // Los repasos reusan ejercicios escritos (mismo ítem): la unicidad se mira en las lecciones escritas.
      const ids = lessons
        .filter((l) => l.kind === 'lesson')
        .flatMap((l) => l.exercises.map((e) => e.id))
        .filter(Boolean);
      expect(new Set(ids).size).toBe(ids.length);
    });

    it('los repasos generados tienen consignas en inglés', () => {
      const generated = lessons.filter((l) => l.kind !== 'lesson' && l.kind !== 'context');
      expect(generated.length).toBeGreaterThan(100);
      for (const l of generated) {
        expect(l.title).not.toMatch(/Repaso|Escucha|Palabras/);
        for (const e of l.exercises)
          expect(e.prompt).not.toMatch(/[¿¡]|Traduce|Escucha|Escribe|Une /);
      }
      expect(contentLanguage(ns).support).toEqual({ code: 'en', targetName: name });
    });

    it('B1 viene en lecciones cortas (2 partes por lección escrita)', () => {
      const b1 = course.path.filter((p) => p.level === 'B1').flatMap((p) => p.lessons);
      expect(b1.filter((l) => /-p2$/.test(l.id))).toHaveLength(60);
    });

    it('la carga es la salida exacta del generador y no publica nada', () => {
      const migration = asCurrentContent(
        readFileSync(join(__dirname, '../../supabase/migrations', file), 'utf8'),
      );
      const { sql } = fromEnSql(target);
      expect(sql === migration).toBe(true);
      expect(sql).not.toMatch(/is_published\s*=\s*true|set is_published/i);
      expect(sql).not.toContain(`"language_code":"${ns}"`);
      expect(sql).not.toMatch(/\((lo|la) dice /);
    });

    it('las tareas de escritura generadas están al día (scripts/build-from-en-writing.ts)', () => {
      expect(writing).toEqual(fromEnWritingTasks(target));
      const lessonIds = new Set(lessons.map((l) => l.id));
      for (const t of writing) {
        expect(t.id.startsWith(`${ns}.`)).toBe(true);
        if (t.lesson && !/-final$/.test(t.lesson)) expect(lessonIds.has(t.lesson)).toBe(true);
      }
    });
  },
);

describe('cursos desde inglés en la app', () => {
  it('los cursos desde inglés están abiertos en la app con A1–B1 y con apoyo en inglés', () => {
    const codes = [
      'fr-from-en',
      'pt-from-en',
      'it-from-en',
      'zh-from-en',
      'de-from-en',
      'ja-from-en',
    ];
    for (const code of codes) {
      const c = ALL_COURSES.find((x) => x.code === code)!;
      expect([c.source, c.status, c.isDefault, c.levels]).toEqual([
        'en',
        'available',
        false,
        ['A1', 'A2', 'B1'],
      ]);
      expect(COURSES.some((x) => x.code === code)).toBe(true);
      expect(courseLanguageConfig(c).support?.code).toBe('en');
    }
    // Desde inglés se eligen el español (por defecto, A1–B2) y los seis nuevos, por posición.
    expect(selectableCoursesFor('en').map((x) => x.code)).toEqual(['es-from-en', ...codes]);
    // Los cursos de siempre no cambian.
    const frEs = ALL_COURSES.find((x) => x.code === 'fr-from-es')!;
    expect(courseLanguageConfig(frEs).support).toBeUndefined();
  });
});
