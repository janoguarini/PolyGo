import { voseoIn } from '../../shared/neutralSpanish';
import { itB1PublishSql } from '../../scripts/build-it-b1-publish-sql';
import { itB1Sql } from '../../scripts/build-it-b1-sql';
import { ITEM_REGISTRY_PATH } from '../comprehension';
import { IT_B1, IT_B1_PATH, IT_COURSE, IT_LEVELS, IT_PATH } from '../it-course';
import { IT_B1_WRITING_TASKS } from '../it/b1';
import { itProblems, itWritingProblems } from '../it-checks';
import { WRITING_TASKS } from '../writing';

const pad = (n: number) => String(n).padStart(2, '0');

/** Italiano B1 U1–U12 (docs/IT_B1.md). */
describe('italiano B1', () => {
  it('12 unidades seguidas, 5 lecciones escritas y 10 en el camino cada una', () => {
    expect(IT_B1.units.map((u) => u.unit.position)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
    for (const u of IT_B1.units) expect(u.unit.lessons).toHaveLength(5);
    expect(IT_B1_PATH).toHaveLength(12);
    for (const p of IT_B1_PATH) {
      expect(p.level).toBe('B1');
      expect(p.lessons).toHaveLength(10);
      expect(p.lessons[0]!.id).toBe(`it-b1-u${pad(p.unit.position)}-l01`);
    }
  });

  it('el validador del italiano no encuentra problemas (A1 U13–U16, A2 y B1)', () => {
    // Una sola pasada: cada llamada recorre todo el curso.
    expect(itProblems()).toEqual([]);
    expect(IT_COURSE.map((l) => l.level)).toEqual(['A1', 'A2']);
    expect(IT_LEVELS.map((l) => l.level)).toEqual(['A1', 'A2', 'B1']);
  });

  it('escritura: una tarea guiada por unidad (L5) y tres libres (U4, U8, U12), válidas y ofrecidas', () => {
    expect(itWritingProblems()).toEqual([]);
    const guided = IT_B1_WRITING_TASKS.filter((t) => t.kind === 'guided');
    const free = IT_B1_WRITING_TASKS.filter((t) => t.kind === 'free');
    expect(guided.map((t) => t.lesson).sort()).toEqual(
      IT_B1.units.map((u) => `it-b1-u${pad(u.unit.position)}-l05`),
    );
    expect(free.map((t) => t.lesson).sort()).toEqual([
      'it-b1-u04-final',
      'it-b1-u08-final',
      'it-b1-u12-final',
    ]);
    for (const t of IT_B1_WRITING_TASKS) expect(WRITING_TASKS).toContain(t);
  });

  it('vive en su propio camino: no cambia IT_PATH (carga del A1/A2, nivelación y Ranked)', () => {
    expect(IT_PATH.every((p) => p.level !== 'B1')).toBe(true);
    expect(IT_PATH).toHaveLength(16);
    expect(ITEM_REGISTRY_PATH).toEqual(expect.arrayContaining(IT_B1_PATH));
  });

  it('sólo enlaza palabras propias del B1 (no depende de publicar otras cargas)', () => {
    const own = new Set(IT_B1_PATH.flatMap((p) => p.unit.words.map((w) => w.id)));
    for (const p of IT_B1_PATH)
      for (const l of p.lessons)
        for (const e of l.exercises)
          for (const id of [...e.words, ...(e.concepts ?? [])]) expect(own.has(id)).toBe(true);
  });

  it('todos los ejercicios escritos tienen su id definitivo (content:ids)', () => {
    for (const u of IT_B1.units)
      for (const l of u.unit.lessons)
        for (const e of l.exercises) expect(e.id).toMatch(/^it\.ex\.[0-9a-z]{14}$/);
  });

  it('el español de apoyo es neutro, con tú (sin voseo)', () => {
    const hits: string[] = [];
    const scan = (value: unknown, where: string, instruction: boolean) => {
      if (typeof value === 'string') {
        const found = voseoIn(value, { instruction });
        if (found.length) hits.push(`${where}: ${found.map((h) => h.form).join(', ')}`);
      } else if (Array.isArray(value)) value.forEach((v) => scan(v, where, instruction));
      else if (value && typeof value === 'object')
        for (const [k, v] of Object.entries(value)) {
          // Respuestas aceptadas y texto en italiano: fuera.
          if (/^(accepted\w*|answer|target|text|exampleEn|lines|prompts|model|patterns)$/.test(k))
            continue;
          const sub = /^(translation|source|base|options|pairs|examples|exampleEs|answer)$/.test(k)
            ? false
            : instruction;
          scan(v, `${where}.${k}`, sub);
        }
    };
    for (const u of IT_B1.units) scan(u.unit, `it B1 U${u.unit.position}`, true);
    scan(IT_B1_WRITING_TASKS, 'escritura', true);
    expect(hits).toEqual([]);
  });

  it('la carga y la publicación son deterministas y sólo tocan el B1', () => {
    const a = itB1Sql();
    expect(itB1Sql().sql).toBe(a.sql);
    expect(a.document.units.map((u) => u.id)).toEqual(
      IT_B1_PATH.map((p) => `it-b1-u${pad(p.unit.position)}`),
    );
    expect(a.document.lessons).toHaveLength(120);
    const pub = itB1PublishSql();
    expect(itB1PublishSql().sql).toBe(pub.sql);
    expect(pub.ids.units).toHaveLength(12);
    expect(pub.ids.draft_items.length).toBeGreaterThan(0);
  });
});
