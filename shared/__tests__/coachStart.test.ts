import { coachItemKey } from '../coachSession';
import { classifyRanked, type PendingRankedRow } from '../coachStart';
import type { Exercise } from '../exercises';

const EN_ES = { target: 'en', source: 'es' };
const row = (r: Partial<PendingRankedRow>): PendingRankedRow => ({
  id: 1,
  kind: 'swipe',
  prompt: 'goodbye',
  expected: 'adiós',
  given: null,
  given_word: null,
  ...r,
});

describe('errores de Ranked por tema', () => {
  it('une el error al mismo tema que en una lección', () => {
    const swipe = classifyRanked(row({ given: 'chau', given_word: 'bye' }), EN_ES);
    expect(swipe[0]).toMatchObject({ pattern: 'confusion' });
    expect([...swipe[0]!.pair!].sort()).toEqual(['bye', 'goodbye']);
    const picture = classifyRanked(
      row({ kind: 'picture', prompt: '🍎', expected: 'apple', given: 'pear' }),
      EN_ES,
    );
    expect(picture.length).toBeGreaterThan(0);
  });

  it('no adivina: sin respuesta, con una traducción de varias palabras o en un curso sin Coach', () => {
    expect(classifyRanked(row({}), EN_ES)).toEqual([]);
    expect(classifyRanked(row({ given: 'chau' }), EN_ES)).toEqual([]);
    expect(classifyRanked(row({ given: 'adiós', given_word: 'Goodbye' }), EN_ES)).toEqual([]);
    expect(
      classifyRanked(row({ given: 'chau', given_word: 'bye' }), { target: 'de', source: 'es' }),
    ).toEqual([]);
  });
});

describe('clave del ítem', () => {
  const ex = (id: string, payload: unknown, answer: string) =>
    ({ id, payload, answer }) as unknown as Exercise;

  it('es la misma en otra sesión: no depende del id ni del orden de las opciones', () => {
    const blank = (id: string, options: string[]) =>
      ex(id, { type: 'fill_blank', sentence: 'She has ___ three books.', options }, 'written');
    const key = coachItemKey(blank('coach-0-duel-1', ['written', 'write']));
    expect(key).toBe('fill_blank:she has written three books');
    expect(coachItemKey(blank('coach-2-fix-0', ['write', 'written']))).toBe(key);
  });

  it('distingue preguntas con la misma respuesta', () => {
    const ask = (question: string) =>
      coachItemKey(ex('x', { type: 'short_answer', question }, 'Yes, I do.'));
    expect(ask('Do you work?')).not.toBe(ask('Do you study?'));
  });
});
