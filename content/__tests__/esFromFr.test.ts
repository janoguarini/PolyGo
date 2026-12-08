import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ALL_COURSES, COURSES, courseLanguageConfig } from '../../shared/courses';
import { fromEnCourse, fromEnWritingTasks } from '../from-en/course';
import { ES_FROM_FR_WRITING_TASKS } from '../from-en/generated/writing-es-fr';
import { contentLanguage } from '../from-en/namespaces';
import { targetSource } from '../from-en/sources';
import { fromEnSql } from '../../scripts/build-from-en-sql';

/**
 * Español para francófonos (docs/FROM_EN.md §6): el español de siempre con el apoyo en francés.
 */

describe('es-from-fr (content/from-en, clave es-fr)', () => {
  const course = fromEnCourse('es-fr');
  const lessons = course.path.flatMap((p) => p.lessons);
  const exercises = lessons.flatMap((l) => l.exercises);

  it('todas las unidades están traducidas y el validador no encuentra problemas', () => {
    expect(course.missing).toEqual([]);
    expect(course.problems).toEqual([]);
    expect(course.path).toHaveLength(41);
    expect(course.code).toBe('es-from-fr');
  });

  it('el español que se enseña es el mismo que en el curso para angloparlantes', () => {
    const source = targetSource('es-fr').units;
    course.path.forEach((p, i) => {
      const s = source[i]!.unit;
      expect(p.unit.words.map((w) => w.text)).toEqual(s.words.map((w) => w.text));
    });
  });

  it('ids propios con el prefijo esf', () => {
    for (const p of course.path) {
      expect(p.language).toBe('esf');
      for (const w of p.unit.words) expect(w.id.startsWith('esf-')).toBe(true);
    }
    for (const l of lessons) expect(l.id.startsWith('esf-')).toBe(true);
    for (const e of exercises) if (e.id) expect(e.id.startsWith('esf.')).toBe(true);
  });

  it('los repasos generados tienen consignas en francés', () => {
    const generated = lessons.filter((l) => l.kind !== 'lesson' && l.kind !== 'context');
    expect(generated.length).toBeGreaterThan(100);
    for (const l of generated) {
      expect(l.title).not.toMatch(/Review|Listening|Words of|Repaso/);
      for (const e of l.exercises)
        expect(e.prompt).not.toMatch(/Translate|Listen|Write|Match|What does|Traduce/);
    }
    expect(contentLanguage('esf').support).toEqual({ code: 'fr', targetName: 'espagnol' });
  });

  it('B1 viene en lecciones cortas (2 partes por lección escrita)', () => {
    const b1 = course.path.filter((p) => p.level === 'B1').flatMap((p) => p.lessons);
    expect(b1.filter((l) => /-p2$/.test(l.id)).length).toBeGreaterThan(0);
  });

  it('la carga es la salida exacta del generador y no publica nada', () => {
    const file = join(__dirname, '../../supabase/migrations/20270314120100_es_from_fr.sql');
    const { sql } = fromEnSql('es-fr');
    expect(sql === readFileSync(file, 'utf8')).toBe(true);
    expect(sql).not.toMatch(/is_published\s*=\s*true|set is_published/i);
    expect(sql).not.toContain('"language_code":"esf"');
  });

  it('las tareas de escritura generadas están al día', () => {
    expect(ES_FROM_FR_WRITING_TASKS).toEqual(fromEnWritingTasks('es-fr'));
    for (const t of ES_FROM_FR_WRITING_TASKS) expect(t.id.startsWith('esf.')).toBe(true);
  });

  it('el curso está oculto en la app y con apoyo en francés', () => {
    const c = ALL_COURSES.find((x) => x.code === 'es-from-fr')!;
    expect([c.target, c.source, c.status, c.isDefault]).toEqual(['es', 'fr', 'hidden', false]);
    expect(COURSES.some((x) => x.code === 'es-from-fr')).toBe(false);
    expect(courseLanguageConfig(c).support).toEqual({ code: 'fr', targetName: 'espagnol' });
    // El español para angloparlantes no cambia.
    const esEn = ALL_COURSES.find((x) => x.code === 'es-from-en')!;
    expect(courseLanguageConfig(esEn).support?.code).toBe('en');
  });
});
