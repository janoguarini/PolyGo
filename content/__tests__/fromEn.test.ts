import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ALL_COURSES, COURSES, courseLanguageConfig } from '../../shared/courses';
import { fromEnCourse, fromEnWritingTasks } from '../from-en/course';
import { FR_FROM_EN_WRITING_TASKS } from '../from-en/generated/writing-fr';
import { contentLanguage } from '../from-en/namespaces';
import { targetSource } from '../from-en/sources';
import { fromEnSql } from '../../scripts/build-from-en-sql';

/**
 * Francés para angloparlantes (docs/FROM_EN.md): el francés de siempre con el apoyo en inglés.
 */

const course = fromEnCourse('fr');
const lessons = course.path.flatMap((p) => p.lessons);
const exercises = lessons.flatMap((l) => l.exercises);

describe('fr-from-en (content/from-en)', () => {
  it('las 42 unidades están traducidas y el validador no encuentra problemas', () => {
    expect(course.missing).toEqual([]);
    expect(course.problems).toEqual([]);
    expect(course.path).toHaveLength(42);
  });

  it('el francés que se enseña es el mismo que en el curso desde español', () => {
    const source = targetSource('fr').units;
    course.path.forEach((p, i) => {
      const s = source[i]!.unit;
      expect(p.unit.words.map((w) => w.text)).toEqual(s.words.map((w) => w.text));
      expect(p.unit.lessons.flatMap((l) => l.exercises.map((e) => e.answer)).length).toBe(
        s.lessons.flatMap((l) => l.exercises).length,
      );
    });
  });

  it('ids propios: unidades, lecciones, palabras e ítems con el prefijo fre', () => {
    for (const p of course.path) {
      expect(p.language).toBe('fre');
      for (const w of p.unit.words) expect(w.id).toMatch(/^fre-/);
    }
    for (const l of lessons) expect(l.id).toMatch(/^fre-/);
    for (const e of exercises) if (e.id) expect(e.id).toMatch(/^fre\./);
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
      for (const e of l.exercises) expect(e.prompt).not.toMatch(/[¿¡]|Traduce|Escucha|Escribe|Une /);
    }
    expect(contentLanguage('fre').support).toEqual({ code: 'en', targetName: 'French' });
  });

  it('B1 viene en lecciones cortas (2 partes por lección escrita)', () => {
    const b1 = course.path.filter((p) => p.level === 'B1').flatMap((p) => p.lessons);
    expect(b1.filter((l) => /-p2$/.test(l.id))).toHaveLength(60);
  });

  it('la carga es la salida exacta del generador y no publica nada', () => {
    const migration = readFileSync(
      join(__dirname, '../../supabase/migrations/20270313120100_fr_from_en.sql'),
      'utf8',
    );
    const { sql } = fromEnSql('fr');
    expect(sql === migration).toBe(true);
    expect(sql).not.toMatch(/is_published\s*=\s*true|set is_published/i);
    expect(sql).not.toContain('"language_code":"fre"');
  });

  it('las tareas de escritura generadas están al día (scripts/build-from-en-writing.ts)', () => {
    expect(FR_FROM_EN_WRITING_TASKS).toEqual(fromEnWritingTasks('fr'));
    const lessonIds = new Set(lessons.map((l) => l.id));
    for (const t of FR_FROM_EN_WRITING_TASKS) {
      expect(t.id).toMatch(/^fre\./);
      if (t.lesson && !/-final$/.test(t.lesson)) expect(lessonIds.has(t.lesson)).toBe(true);
    }
  });

  it('los cursos desde inglés están ocultos en la app y con apoyo en inglés', () => {
    for (const code of ['fr-from-en', 'pt-from-en']) {
      const c = ALL_COURSES.find((x) => x.code === code)!;
      expect([c.source, c.status, c.isDefault]).toEqual(['en', 'hidden', false]);
      expect(COURSES.some((x) => x.code === code)).toBe(false);
      expect(courseLanguageConfig(c).support?.code).toBe('en');
    }
    // Los cursos de siempre no cambian.
    const frEs = ALL_COURSES.find((x) => x.code === 'fr-from-es')!;
    expect(courseLanguageConfig(frEs).support).toBeUndefined();
  });
});
