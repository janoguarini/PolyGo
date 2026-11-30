import { frB1PublishSql } from '../../scripts/build-fr-b1-publish-sql';
import { frB1Sql } from '../../scripts/build-fr-b1-sql';
import { gradeWithSpec, gradingSpecFor } from '../../shared/grading';
import { languageConfig } from '../../shared/languages';
import { voseoIn } from '../../shared/neutralSpanish';
import { ITEM_REGISTRY_PATH } from '../comprehension';
import { FR_B1, FR_B1_PATH, FR_COURSE, FR_PATH } from '../fr-course';
import { FR_B1_WRITING_TASKS } from '../fr/b1';
import { frProblems, frWritingProblems } from '../fr-checks';
import { WRITING_TASKS } from '../writing';

const pad = (n: number) => String(n).padStart(2, '0');
const exercises = FR_B1.units.flatMap((u) => u.unit.lessons.flatMap((l) => l.exercises));

/** Francés B1 U1–U12 (docs/FR_B1.md). */
describe('francés B1', () => {
  it('12 unidades seguidas, 5 lecciones escritas y 10 en el camino cada una', () => {
    expect(FR_B1.units.map((u) => u.unit.position)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
    for (const u of FR_B1.units) expect(u.unit.lessons).toHaveLength(5);
    expect(FR_B1_PATH).toHaveLength(12);
    for (const p of FR_B1_PATH) {
      expect(p.level).toBe('B1');
      expect(p.lessons).toHaveLength(10);
      expect(p.lessons[0]!.id).toBe(`fr-b1-u${pad(p.unit.position)}-l01`);
    }
  });

  it('el validador del francés no encuentra problemas (A1, A2 y B1)', () => {
    // Una sola pasada: cada llamada recorre todo el curso.
    expect(frProblems()).toEqual([]);
    expect(FR_COURSE.map((l) => l.level)).toEqual(['A1', 'A2']);
  });

  it('escritura: una tarea guiada por unidad (L5) y tres libres (U4, U8, U12), válidas y ofrecidas', () => {
    expect(frWritingProblems()).toEqual([]);
    const guided = FR_B1_WRITING_TASKS.filter((t) => t.kind === 'guided');
    const free = FR_B1_WRITING_TASKS.filter((t) => t.kind === 'free');
    expect(guided.map((t) => t.lesson).sort()).toEqual(
      FR_B1.units.map((u) => `fr-b1-u${pad(u.unit.position)}-l05`),
    );
    expect(free.map((t) => t.lesson).sort()).toEqual([
      'fr-b1-u04-final',
      'fr-b1-u08-final',
      'fr-b1-u12-final',
    ]);
    for (const t of FR_B1_WRITING_TASKS) expect(WRITING_TASKS).toContain(t);
  });

  it('vive en su propio camino: no cambia FR_PATH (carga del A1/A2, nivelación y Ranked)', () => {
    expect(FR_PATH.every((p) => p.level !== 'B1')).toBe(true);
    expect(FR_PATH).toHaveLength(30);
    expect(ITEM_REGISTRY_PATH).toEqual(expect.arrayContaining(FR_B1_PATH));
    // La app no ofrece el B1 hasta publicarlo (decisión aparte).
    expect([...languageConfig('fr').levels]).toEqual(['A1', 'A2']);
  });

  it('todos los ejercicios escritos tienen su id definitivo (content:ids)', () => {
    for (const e of exercises) expect(e.id).toMatch(/^fr\.ex\.[0-9a-z]{14}$/);
  });

  it('sólo enlaza palabras propias del B1 (publicarlo no depende de otra carga)', () => {
    const own = new Set(FR_B1.units.flatMap((u) => u.unit.words.map((w) => w.id)));
    for (const e of exercises)
      for (const id of [...e.words, ...(e.concepts ?? [])])
        expect([e.id, own.has(id)]).toEqual([e.id, true]);
  });

  it('los audios del B1 van a 0.95', () => {
    for (const e of exercises)
      if (e.payload.type === 'context_choice' && e.payload.stimulus.kind === 'listening')
        expect([e.payload.stimulus.id, e.payload.stimulus.rate]).toEqual([
          e.payload.stimulus.id,
          0.95,
        ]);
  });

  it('escribe el francés con apóstrofo recto y sin espacio antes de ? y !', () => {
    for (const e of exercises) {
      const text = JSON.stringify(e.payload) + e.answer + (e.acceptedAnswers ?? []).join(' ');
      expect([e.id, /’/.test(text)]).toEqual([e.id, false]);
      expect([e.id, / [?!]/.test(text)]).toEqual([e.id, false]);
    }
  });

  it('el español de apoyo es neutro, sin voseo', () => {
    const hits: string[] = [];
    const scan = (where: string, text: string | undefined, instruction = true) => {
      if (!text) return;
      for (const h of voseoIn(text, { instruction })) hits.push(`${where}: ${h.form}`);
    };
    for (const { unit } of FR_B1.units) {
      const at = `U${unit.position}`;
      [unit.title, unit.description, unit.objective, unit.grammar?.explanation].forEach((t) =>
        scan(at, t),
      );
      unit.grammar?.examples.forEach((x) => scan(at, x.base, false));
      unit.words.forEach((w) => {
        scan(w.id, w.translation, false);
        scan(w.id, w.exampleEs, false);
      });
      for (const l of unit.lessons) {
        [l.title, l.objective, l.intro?.explanation, ...(l.takeaways ?? [])].forEach((t) =>
          scan(`${at} ${l.title}`, t),
        );
        l.intro?.examples.forEach((x) => scan(`${at} ${l.title}`, x.base, false));
        for (const e of l.exercises) {
          scan(e.id!, e.explanation);
          if (e.payload.type === 'context_choice') {
            scan(e.id!, e.payload.question);
            scan(e.id!, e.payload.stimulus.setting);
          }
        }
      }
    }
    for (const t of FR_B1_WRITING_TASKS)
      [t.title, t.instructions, ...t.checklist, ...t.requirements.map((r) => r.label)].forEach(
        (x) => scan(t.id, x),
      );
    expect(hits).toEqual([]);
  });

  it('el servidor corrige como correctas la respuesta y las aceptadas de la producción', () => {
    for (const e of exercises.filter((x) => ['translate_write', 'short_answer'].includes(x.type))) {
      const spec = gradingSpecFor(e.type, e.mode);
      for (const value of [e.answer, ...(e.acceptedAnswers ?? [])])
        expect([
          e.id,
          value,
          gradeWithSpec(
            spec,
            { answer: e.answer, accepted_answers: e.acceptedAnswers ?? [], payload: e.payload },
            { kind: 'text', value },
          ).correct,
        ]).toEqual([e.id, value, true]);
    }
  });

  it('la carga y la publicación son deterministas y sólo tocan el B1', () => {
    const a = frB1Sql();
    expect(frB1Sql().sql).toBe(a.sql);
    expect(a.document.units.map((u) => u.id)).toEqual(
      FR_B1_PATH.map((p) => `fr-b1-u${pad(p.unit.position)}`),
    );
    expect(a.document.lessons).toHaveLength(120);
    expect(a.sql).not.toMatch(/is_published\s*=\s*true|set is_published/i);
    const pub = frB1PublishSql();
    expect(frB1PublishSql().sql).toBe(pub.sql);
    expect(pub.ids.units).toHaveLength(12);
    expect(pub.ids.draft_items.length).toBe(
      exercises.filter((e) => e.type === 'context_choice').length,
    );
    expect(pub.sql).not.toMatch(/public\.languages/);
  });
});
