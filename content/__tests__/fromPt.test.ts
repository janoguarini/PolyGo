import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  ALL_COURSES,
  COURSES,
  courseLanguageConfig,
  selectableCoursesFor,
} from '../../shared/courses';
import { fromEnCourse, fromEnWritingTasks } from '../from-en/course';
import { ES_FROM_PT_WRITING_TASKS } from '../from-en/generated/writing-es-pt';
import { FR_FROM_PT_WRITING_TASKS } from '../from-en/generated/writing-fr-pt';
import { IT_FROM_PT_WRITING_TASKS } from '../from-en/generated/writing-it-pt';
import { ZH_FROM_PT_WRITING_TASKS } from '../from-en/generated/writing-zh-pt';
import { DE_FROM_PT_WRITING_TASKS } from '../from-en/generated/writing-de-pt';
import { contentLanguage, courseSpec, type CourseKey } from '../from-en/namespaces';
import { targetSource } from '../from-en/sources';
import { RANKED_BANK_SOURCES } from '../ranked-bank';
import { ES_WORD_RUSH_SUPPORT_FR } from '../word-rush/es-support';
import { ES_WORD_RUSH_SUPPORT_PT } from '../word-rush/es-support-pt';
import { fromEnSql } from '../../scripts/build-from-en-sql';
import { asCurrentContent } from '../../scripts/neutral-patch';

/**
 * Cursos para lusófonos (docs/FROM_EN.md §7): el español y el francés de siempre con el apoyo en
 * portugués de Brasil (es-from-pt, prefijo esp; fr-from-pt, prefijo frp). Abiertos el
 * 2026-12-26.
 */

const CASES: {
  key: CourseKey;
  units: number;
  name: string;
  migration: string;
  writing: typeof ES_FROM_PT_WRITING_TASKS;
}[] = [
  {
    key: 'es-pt',
    units: 41,
    name: 'espanhol',
    migration: '20270322120100_es_from_pt.sql',
    writing: ES_FROM_PT_WRITING_TASKS,
  },
  {
    key: 'fr-pt',
    units: 42,
    name: 'francês',
    migration: '20270323120100_fr_from_pt.sql',
    writing: FR_FROM_PT_WRITING_TASKS,
  },
  {
    key: 'it-pt',
    units: 40,
    name: 'italiano',
    migration: '20270324120100_it_from_pt.sql',
    writing: IT_FROM_PT_WRITING_TASKS,
  },
  {
    key: 'zh-pt',
    units: 40,
    name: 'chinês',
    migration: '20270325120100_zh_from_pt.sql',
    writing: ZH_FROM_PT_WRITING_TASKS,
  },
  {
    key: 'de-pt',
    units: 42,
    name: 'alemão',
    migration: '20270326120100_de_from_pt.sql',
    writing: DE_FROM_PT_WRITING_TASKS,
  },
  {
    key: 'ja-pt',
    units: 40,
    name: 'japonês',
    migration: '20270327120100_ja_from_pt.sql',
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
    expect(code).toBe(`${target}-from-pt`);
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

  it('los repasos generados tienen consignas en portugués', () => {
    const generated = lessons.filter((l) => l.kind !== 'lesson' && l.kind !== 'context');
    expect(generated.length).toBeGreaterThan(100);
    for (const l of generated) {
      expect(l.title).not.toMatch(/Review|Listening|Words of|Repaso|Escucha|Palabras|Révision/);
      for (const e of l.exercises)
        expect(e.prompt.replace(/“[^”]*”/g, '')).not.toMatch(
          /[¿¡]|Translate|Listen|Write|Match|What does|Traduce|Escucha|Escribe|Traduis/,
        );
    }
    expect(contentLanguage(ns).support).toEqual({ code: 'pt', targetName: name });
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

  it('el curso está abierto en la app con A1–B1 y con apoyo en portugués', () => {
    const c = ALL_COURSES.find((x) => x.code === code)!;
    expect([c.target, c.source, c.status, c.isDefault]).toEqual([target, 'pt', 'available', false]);
    expect(c.levels).toEqual(['A1', 'A2', 'B1']);
    expect(COURSES.some((x) => x.code === code)).toBe(true);
    expect(selectableCoursesFor('pt').some((x) => x.code === code)).toBe(true);
    expect(courseLanguageConfig(c).support).toEqual({ code: 'pt', targetName: name });
  });

  // El alemán no tiene banco avanzado propio (RANKED_BANK_LANGUAGES).
  (target in RANKED_BANK_SOURCES ? it : it.skip)(
    'Ranked: el banco avanzado del idioma tiene consignas en portugués',
    () => {
      expect(RANKED_BANK_SOURCES[target as keyof typeof RANKED_BANK_SOURCES]).toContain('pt');
    },
  );
});

describe('Ranked del español para lusófonos', () => {
  it('el Word Rush del español tiene consignas en portugués', () => {
    expect([...ES_WORD_RUSH_SUPPORT_PT.keys()]).toEqual([...ES_WORD_RUSH_SUPPORT_FR.keys()]);
  });
});

describe('los cursos de siempre no cambian', () => {
  it('inglés para lusófonos sigue sin apoyo propio', () => {
    const support = (code: string) =>
      courseLanguageConfig(ALL_COURSES.find((x) => x.code === code)!).support;
    expect(support('en-from-pt')).toBeUndefined();
    expect(support('es-from-fr')?.code).toBe('fr');
    expect(support('es-from-en')?.code).toBe('en');
  });
});
