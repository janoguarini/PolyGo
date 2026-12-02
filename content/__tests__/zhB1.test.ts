import { withNeutralSpanish } from '../../scripts/neutral-patch';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { gradeWithSpec, gradingSpecFor } from '../../shared/grading';
import { languageConfig } from '../../shared/languages';
import { EXTRA_READINGS, readingDictionary, unreadHan } from '../../shared/readings';
import { ZH_B1_READINGS } from '../../shared/zh-b1-readings';
import { ZH_COURSE_READINGS } from '../../shared/zh-course-readings';
import { zhB1PublishSql } from '../../scripts/build-zh-b1-publish-sql';
import { zhB1Sql } from '../../scripts/build-zh-b1-sql';
import { ITEM_REGISTRY_PATH } from '../comprehension';
import { CURRICULUM_PATH } from '../index';
import { WRITING_TASKS } from '../writing';
import { ZH_B1, ZH_B1_PATH, ZH_COURSE, ZH_LEVELS, ZH_PATH } from '../zh-course';
import { zhB1SegmentationChanges, zhProblems, zhWritingProblems } from '../zh-checks';
import { ZH_B1_WRITING_TASKS } from '../zh/b1';
import type { ExerciseDef } from '../types';

/** Chino B1 U1–U12 (docs/ZH_B1.md). */

const units = ZH_B1.units.map((u) => u.unit);
const exercises = units.flatMap((u) => u.lessons.flatMap((l) => l.exercises));
const key = (position: number) => `zh-b1-u${String(position).padStart(2, '0')}`;
const TONE_PROMPT = 'Escucha y elige el tono correcto';

describe('chino B1', () => {
  it('12 unidades seguidas, 5 lecciones escritas y 10 en el camino cada una', () => {
    expect(units.map((u) => u.position)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    for (const u of units) expect(u.lessons).toHaveLength(5);
    expect(ZH_B1_PATH).toHaveLength(12);
    for (const p of ZH_B1_PATH) {
      expect(p.level).toBe('B1');
      expect(p.lessons).toHaveLength(10);
      expect(p.lessons[0]!.id).toBe(`${key(p.unit.position)}-l01`);
      expect(p.lessons.at(-1)!.id).toBe(`${key(p.unit.position)}-final`);
    }
  });

  it('el validador del chino no encuentra problemas (A1 U13–U16, A2 y B1, y su escritura)', () => {
    // Una sola pasada: cada llamada recorre todo el curso.
    expect([...zhProblems(), ...zhWritingProblems()]).toEqual([]);
    expect(ZH_COURSE.map((l) => l.level)).toEqual(['A1', 'A2']);
    expect(ZH_LEVELS.map((l) => l.level)).toEqual(['A1', 'A2', 'B1']);
  });

  it('densidad del B1: 14–20 palabras, 8–10 ejercicios por lección, comprensión y tonos en cada unidad', () => {
    for (const u of units) {
      expect(u.words.length).toBeGreaterThanOrEqual(14);
      expect(u.words.length).toBeLessThanOrEqual(20);
      for (const l of u.lessons) {
        expect([u.position, l.title, l.exercises.length >= 8 && l.exercises.length <= 10]).toEqual([
          u.position,
          l.title,
          true,
        ]);
        expect(l.exercises.some((e) => e.type === 'listen_choice')).toBe(true);
        for (const e of l.exercises.slice(-2))
          expect(['translate_write', 'short_answer']).toContain(e.type);
      }
      const all = u.lessons.flatMap((l) => l.exercises);
      const stimuli = new Map<string, string>();
      for (const e of all)
        if (e.payload.type === 'context_choice')
          stimuli.set(e.payload.stimulus.id, e.payload.stimulus.kind);
      expect([u.position, stimuli.size >= 4 && stimuli.size <= 5]).toEqual([u.position, true]);
      expect([u.position, [...new Set(stimuli.values())].sort()]).toEqual([
        u.position,
        ['listening', 'reading'],
      ]);
      expect(all.filter((e) => e.prompt === TONE_PROMPT).length).toBeGreaterThanOrEqual(2);
      expect(u.grammar?.examples).toHaveLength(3);
      expect(u.review?.status).toBe('draft');
    }
  });

  it('los audios del B1 van a 0.9 (A1 0.8, A2 0.85)', () => {
    for (const e of exercises)
      if (e.payload.type === 'context_choice' && e.payload.stimulus.kind === 'listening')
        expect(e.payload.stimulus.rate).toBe(0.9);
  });

  it('enlaza sólo palabras propias del B1 (publicarlo no depende de otra publicación)', () => {
    const own = new Set(units.flatMap((u) => u.words.map((w) => w.id)));
    for (const e of exercises)
      for (const id of [...e.words, ...(e.concepts ?? [])])
        expect([e.id, own.has(id)]).toEqual([e.id, true]);
    for (const u of units) for (const w of u.words) expect(w.id).toMatch(/^zh-b1-/);
  });

  it('escritura: una tarea guiada por unidad (L5) y tres libres (U4, U8, U12), válidas y ofrecidas', () => {
    const guided = ZH_B1_WRITING_TASKS.filter((t) => t.kind === 'guided');
    const free = ZH_B1_WRITING_TASKS.filter((t) => t.kind === 'free');
    expect(guided.map((t) => t.lesson).sort()).toEqual(units.map((u) => `${key(u.position)}-l05`));
    expect(free.map((t) => t.lesson).sort()).toEqual([
      'zh-b1-u04-final',
      'zh-b1-u08-final',
      'zh-b1-u12-final',
    ]);
    for (const t of ZH_B1_WRITING_TASKS) {
      expect(t.id).toMatch(/^zh\.b1\.wt\./);
      expect(t.modelReading).toBeTruthy();
      expect(WRITING_TASKS).toContain(t);
    }
  });

  it('vive en su propio camino: no cambia ZH_PATH ni lo que la app ofrece del chino', () => {
    expect(ZH_PATH.every((p) => p.level !== 'B1')).toBe(true);
    expect(ZH_PATH).toHaveLength(16);
    expect(ITEM_REGISTRY_PATH).toEqual(expect.arrayContaining(ZH_B1_PATH));
    // Publicado el 2026-11-30: la app ofrece el B1.
    expect(languageConfig('zh').levels).toEqual(['A1', 'A2', 'B1']);
  });

  it('las lecturas nuevas son propias, se usan y no cambian el pinyin del A1/A2', () => {
    for (const k of Object.keys(ZH_B1_READINGS)) {
      expect(ZH_COURSE_READINGS[k]).toBeUndefined();
      expect(EXTRA_READINGS[k]).toBe(ZH_B1_READINGS[k]);
    }
    const used = new Set(ZH_B1.units.flatMap((u) => [...u.support, ...u.names]));
    for (const k of Object.keys(ZH_B1_READINGS)) expect([k, used.has(k)]).toEqual([k, true]);
    for (const u of ZH_B1.units) expect(u.support.length).toBeLessThanOrEqual(90);
    expect(zhB1SegmentationChanges()).toEqual([]);
  });

  it('todo el chino del B1 tiene pinyin para mostrar encima con el diccionario de la app', () => {
    const dict = readingDictionary([
      ...CURRICULUM_PATH.filter((p) => p.language === 'zh').flatMap((p) => p.unit.words),
      ...ZH_PATH.flatMap((p) => p.unit.words),
      ...ZH_B1_PATH.flatMap((p) => p.unit.words),
    ]);
    const texts = ZH_B1_PATH.flatMap(({ unit, lessons }) => [
      ...unit.words.flatMap((w) => [w.text, w.exampleEn]),
      ...lessons.flatMap((l) => [
        ...(l.intro?.examples.map((x) => x.target) ?? []),
        ...l.exercises.flatMap((e) => [
          e.answer,
          ...(e.acceptedAnswers ?? []),
          JSON.stringify(e.payload),
        ]),
      ]),
    ]);
    expect([...new Set(texts.flatMap((t) => unreadHan(t, dict)))]).toEqual([]);
  });

  it('el servidor corrige como correctas la respuesta y las aceptadas, y no una respuesta sin tonos', () => {
    for (const e of exercises.filter((x) => ['translate_write', 'short_answer'].includes(x.type))) {
      const spec = gradingSpecFor(e.type, e.mode);
      const content = {
        answer: e.answer,
        accepted_answers: e.acceptedAnswers ?? [],
        payload: e.payload,
      };
      for (const value of [e.answer, ...(e.acceptedAnswers ?? [])])
        expect([
          e.id,
          value,
          gradeWithSpec(spec, content, { kind: 'text', value }).correct,
        ]).toEqual([e.id, value, true]);
    }
    const e = exercises.find((x) => x.answer === 'wǒ de àihào shì tán gāngqín') as ExerciseDef;
    const spec = gradingSpecFor(e.type, e.mode);
    const content = {
      answer: e.answer,
      accepted_answers: e.acceptedAnswers ?? [],
      payload: e.payload,
    };
    expect(
      gradeWithSpec(spec, content, { kind: 'text', value: 'wo de aihao shi tan gangqin' }).correct,
    ).toBe(false);
    expect(gradeWithSpec(spec, content, { kind: 'text', value: '我的爱好是弹钢琴' }).correct).toBe(
      true,
    );
  });

  it('cubre la gramática prevista, repartida por unidad', () => {
    const textOf = (position: number) =>
      units
        .find((u) => u.position === position)!
        .lessons.flatMap((l) =>
          l.exercises.map(
            (e) =>
              `${e.answer} ${(e.acceptedAnswers ?? []).join(' ')} ${JSON.stringify(e.payload)}`,
          ),
        )
        .join(' ');
    const expected: [number, string[]][] = [
      [1, ['曾经', '从来没', '第一次', '是去年去西班牙留学']],
      [2, ['听着音乐', '笑着', '锻炼了一年了', '感兴趣']],
      [3, ['突然', '后来', '终于', '结果', '原来']],
      [4, ['为了', '以后', '搬家就请你来玩', '快退休了']],
      [5, ['把报告写完', '发给经理', '桌子上', '的张经理']],
      [6, ['听不懂', '买不到', '来不及', '看不懂', '建议', '最好']],
      [7, ['只要', '就', '只有', '才', '运动，身体越好', '要是', '千万别']],
      [8, ['找到', '学会', '弄坏', '看见', '拿过来', '发过去']],
      [9, ['被人偷了', '被污染了', '虽然', '不但', '而且']],
      [10, ['听说', '据说', '告诉', '是不是', '让我们']],
      [11, ['热闹得多', '没有农村那么', '不如', '连早饭都', '来说']],
      [12, ['投诉', '麻烦您', '由于', '因此', '否则', '尽快']],
    ];
    for (const [position, structures] of expected)
      for (const s of structures)
        expect([position, s, textOf(position).includes(s)]).toEqual([position, s, true]);
  });

  it('todos los ejercicios escritos tienen su id definitivo (content:ids)', () => {
    for (const e of exercises) expect(e.id).toMatch(/^zh\.ex\.[0-9a-z]{14}$/);
  });

  it('la carga y la publicación son las salidas exactas del generador y sólo tocan el B1', () => {
    const a = zhB1Sql();
    expect(zhB1Sql().sql).toBe(a.sql);
    // La carga histórica más la corrección de español neutro (scripts/neutral-patch.ts).
    expect(
      withNeutralSpanish(
        readFileSync(join(__dirname, '../../supabase/migrations/20270130120000_zh_b1.sql'), 'utf8'),
      ),
    ).toBe(a.sql);
    expect(a.document.units.map((u) => u.id)).toEqual(ZH_B1_PATH.map((p) => key(p.unit.position)));
    expect(a.document.lessons).toHaveLength(120);
    expect(a.sql).not.toMatch(/is_published\s*=\s*true|set is_published/i);
    const pub = zhB1PublishSql();
    expect(zhB1PublishSql().sql).toBe(pub.sql);
    expect(
      readFileSync(
        join(__dirname, '../../supabase/migrations/20270130120100_publish_zh_b1.sql'),
        'utf8',
      ),
    ).toBe(pub.sql);
    expect(pub.ids.units).toHaveLength(12);
    expect(pub.ids.draft_items.length).toBe(
      exercises.filter((e) => e.type === 'context_choice').length,
    );
  });
});
