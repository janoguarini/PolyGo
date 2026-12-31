import type { Exercise, ExercisePayload } from '@shared/exercises';

import { pickNewWordHints } from '../newWordHints';

const ex = (
  id: string,
  position: number,
  payload: ExercisePayload,
  wordIds: string[],
): Exercise => ({
  id,
  lessonId: 'l1',
  position,
  type: payload.type,
  skill: 'vocabulary',
  prompt: '',
  payload,
  answer: 'hola',
  acceptedAnswers: [],
  explanation: null,
  difficulty: 1,
  recommendedSeconds: 10,
  wordIds,
});

const choice = (word: string): ExercisePayload => ({
  type: 'translation_choice',
  word,
  options: ['hola', 'adiós'],
});

describe('pickNewWordHints', () => {
  it('marca sólo la primera elección de traducción de cada palabra nunca vista', () => {
    const list = [
      ex('e3', 3, choice('hello'), ['w1']),
      ex('e1', 1, { type: 'image_choice', emoji: '👋', options: ['hello'] }, ['w1']),
      ex('e2', 2, choice('hello'), ['w1']),
      ex('e4', 4, choice('bye'), ['w2']),
    ];
    expect([...pickNewWordHints(list, new Set())]).toEqual(['e2', 'e4']);
  });

  it('no marca palabras ya vistas ni nada mientras no se sabe qué vio', () => {
    const list = [ex('e1', 1, choice('hello'), ['w1']), ex('e2', 2, choice('bye'), ['w2'])];
    expect([...pickNewWordHints(list, new Set(['w1']))]).toEqual(['e2']);
    expect(pickNewWordHints(list, null).size).toBe(0);
  });
});
