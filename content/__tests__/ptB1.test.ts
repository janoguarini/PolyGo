import { ptB1PublishSql } from '../../scripts/build-pt-b1-publish-sql';
import { ptB1Sql } from '../../scripts/build-pt-b1-sql';
import { voseoIn } from '../../shared/neutralSpanish';
import { ITEM_REGISTRY_PATH } from '../comprehension';
import { PT_B1, PT_B1_PATH, PT_COURSE, PT_PATH } from '../pt-course';
import { PT_B1_WRITING_TASKS } from '../pt/b1';
import { ptProblems, ptWritingProblems } from '../pt-checks';
import { WRITING_TASKS } from '../writing';

/** Portugués de Brasil B1 U1–U12 (docs/PT_B1.md). */
describe('portugués B1', () => {
  it('12 unidades seguidas, 5 lecciones escritas y 10 en el camino cada una', () => {
    expect(PT_B1.units.map((u) => u.unit.position)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
    for (const u of PT_B1.units) expect(u.unit.lessons).toHaveLength(5);
    expect(PT_B1_PATH).toHaveLength(12);
    for (const p of PT_B1_PATH) {
      expect(p.level).toBe('B1');
      expect(p.lessons).toHaveLength(10);
      expect(p.lessons[0]!.id).toBe(`pt-b1-u${String(p.unit.position).padStart(2, '0')}-l01`);
    }
  });

  it('el validador del portugués no encuentra problemas (A1 U13–U16, A2 y B1)', () => {
    // Una sola pasada: cada llamada recorre todo el curso.
    expect(ptProblems()).toEqual([]);
    expect(PT_COURSE.map((l) => l.level)).toEqual(['A1', 'A2']);
  });

  it('escritura: una tarea guiada por unidad (L5) y tres libres (U4, U8, U12), válidas y ofrecidas', () => {
    expect(ptWritingProblems()).toEqual([]);
    const guided = PT_B1_WRITING_TASKS.filter((t) => t.kind === 'guided');
    const free = PT_B1_WRITING_TASKS.filter((t) => t.kind === 'free');
    expect(guided.map((t) => t.lesson).sort()).toEqual(
      PT_B1.units.map((u) => `pt-b1-u${String(u.unit.position).padStart(2, '0')}-l05`),
    );
    expect(free.map((t) => t.lesson).sort()).toEqual([
      'pt-b1-u04-final',
      'pt-b1-u08-final',
      'pt-b1-u12-final',
    ]);
    for (const t of PT_B1_WRITING_TASKS) expect(WRITING_TASKS).toContain(t);
  });

  it('el español de apoyo es neutro (sin voseo) en consignas, explicaciones y traducciones', () => {
    const instruction = new Set([
      'title',
      'description',
      'objective',
      'explanation',
      'takeaways',
      'instructions',
      'label',
      'checklist',
      'prompt',
    ]);
    const spanish = new Set([
      ...instruction,
      'base',
      'translation',
      'exampleEs',
      'question',
      'setting',
    ]);
    const hits: string[] = [];
    const walk = (v: unknown, key: string | null) => {
      if (typeof v === 'string') {
        if (key && spanish.has(key))
          for (const h of voseoIn(v, { instruction: instruction.has(key) }))
            hits.push(`${h.form} — «${v.slice(0, 80)}»`);
      } else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
      else if (v && typeof v === 'object') {
        const o = v as Record<string, unknown>;
        for (const [k, x] of Object.entries(o))
          walk(x, k === 'options' && o.type === 'context_choice' ? 'question' : k);
      }
    };
    walk(
      PT_B1.units.map((u) => u.unit),
      null,
    );
    walk(PT_B1_WRITING_TASKS, null);
    expect(hits).toEqual([]);
  });

  it('vive en su propio camino: no cambia PT_PATH (carga del A1/A2, nivelación y Ranked)', () => {
    expect(PT_PATH.every((p) => p.level !== 'B1')).toBe(true);
    expect(PT_PATH).toHaveLength(16);
    expect(ITEM_REGISTRY_PATH).toEqual(expect.arrayContaining(PT_B1_PATH));
  });

  it('todos los ejercicios escritos tienen su id definitivo (content:ids)', () => {
    for (const u of PT_B1.units)
      for (const l of u.unit.lessons)
        for (const e of l.exercises) expect(e.id).toMatch(/^pt\.ex\.[0-9a-z]{14}$/);
  });

  it('la carga y la publicación son deterministas y sólo tocan el B1', () => {
    const a = ptB1Sql();
    expect(ptB1Sql().sql).toBe(a.sql);
    expect(a.document.units.map((u) => u.id)).toEqual(
      PT_B1_PATH.map((p) => `pt-b1-u${String(p.unit.position).padStart(2, '0')}`),
    );
    expect(a.document.lessons).toHaveLength(120);
    const pub = ptB1PublishSql();
    expect(ptB1PublishSql().sql).toBe(pub.sql);
    expect(pub.ids.units).toHaveLength(12);
    expect(pub.ids.draft_items.length).toBeGreaterThan(0);
  });
});
