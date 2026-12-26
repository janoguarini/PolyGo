import type { Exercise } from '@shared/exercises';

import { SKIP_QUESTIONS, pickSkipQuestions, skipOutcome, skipSources } from '../questions';

const exercise = (lessonId: string, type: 'fill_blank' | 'short_answer', n: number): Exercise => ({
  id: `${lessonId}-${type}-${n}`,
  lessonId,
  position: n,
  type,
  skill: 'grammar',
  prompt: '',
  payload:
    type === 'fill_blank'
      ? {
          type,
          sentence: '___',
          translation: '',
          options: [`${lessonId}-${n}`, 'x', 'y'],
        }
      : { type, question: '¿?', translation: '' },
  answer: `${lessonId}-${n}`,
  acceptedAnswers: [],
  explanation: null,
  difficulty: 1,
  recommendedSeconds: 10,
  wordIds: [],
});

const unit = (n: number) => ({
  id: `u${n}`,
  position: n,
  lessons: ['l01', 'l02', 'l03', 'l04', 'rev1', 'listen', 'final'].map((l) => ({
    id: `a1-u${n}-${l}`,
  })),
});
const units = (count: number) => Array.from({ length: count }, (_, i) => unit(i + 1));
const pool = (sources: string[][]) =>
  sources.flat().flatMap((id) => [1, 2].map((n) => exercise(id, 'fill_blank', n)));

describe('preguntas para saltar de nivel', () => {
  it('salen de las últimas lecciones de cada unidad, sin repasos ni examen final', () => {
    expect(skipSources([unit(2), unit(1)])).toEqual([
      ['a1-u1-l02', 'a1-u1-l03', 'a1-u1-l04'],
      ['a1-u2-l02', 'a1-u2-l03', 'a1-u2-l04'],
    ]);
  });

  it('con 12 unidades pregunta una de cada una, en el orden del camino', () => {
    const sources = skipSources(units(12));
    const picked = pickSkipQuestions(sources, pool(sources));
    expect(picked.map((e) => sources.findIndex((ids) => ids.includes(e.lessonId!)))).toEqual(
      Array.from({ length: 12 }, (_, i) => i),
    );
  });

  it.each([5, 17])('con %i unidades también son 12 y ninguna se repite', (count) => {
    const sources = skipSources(units(count));
    const picked = pickSkipQuestions(sources, pool(sources));
    expect(new Set(picked.map((e) => e.id)).size).toBe(SKIP_QUESTIONS);
  });

  it('no usa respuestas abiertas; si no alcanza, no hay prueba', () => {
    const sources = skipSources(units(12));
    const open = sources.flat().map((id) => exercise(id, 'short_answer', 1));
    expect(pickSkipQuestions(sources, open)).toEqual([]);
  });
});

describe('aprobar', () => {
  const answers = (ok: number, bad: number) => [
    ...Array<boolean>(bad).fill(false),
    ...Array<boolean>(ok).fill(true),
  ];
  it('se aprueba con hasta 2 errores', () => {
    expect(skipOutcome(answers(10, 2))).toMatchObject({ finished: true, passed: true, hearts: 1 });
    expect(skipOutcome(answers(9, 2))).toMatchObject({ finished: false, passed: false });
  });
  it('al tercer error termina', () => {
    expect(skipOutcome(answers(0, 3))).toMatchObject({ finished: true, passed: false, hearts: 0 });
  });
});
