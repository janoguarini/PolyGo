import type { SessionItem } from '@shared/coachPlan';
import type { Exercise } from '@shared/exercises';

import { dayResult, daysBetween, newParts } from '../result';

const exercise = (id: string, over: Partial<Exercise> = {}): Exercise =>
  ({
    id,
    type: 'translate_write',
    payload: { type: 'translate_write', source: 'x' },
    answer: 'Nice to meet you too',
    ...over,
  }) as Exercise;
const COUNTS = { to_train: 3, got_it: 1, mastered: 16, from_ranked: 0, from_lessons: 3 };
const session = (items: Record<string, Partial<SessionItem>>) => ({
  exercises: Object.keys(items).map((id) => exercise(id)),
  items: Object.fromEntries(
    Object.entries(items).map(([id, i]) => [id, { key: id, origin: 'lesson', ...i }]),
  ) as Record<string, SessionItem>,
  counts: COUNTS,
});
const answer = (exerciseId: string, correct: boolean, firstTry = true) => ({
  exerciseId,
  correct,
  firstTry,
  answer: '',
  responseMs: 1,
});
const TODAY = '2026-12-29';

describe('dayResult', () => {
  it('Superado sólo si le salió otro día y hoy otra vez', () => {
    const s = session({
      a: {
        state: 1,
        last_ok_on: '2026-12-28',
        failed_at: 'x',
        given: 'Nice to meet you',
        expected: 'Nice to meet you too',
      },
      b: { state: 1, last_ok_on: null, failed_at: 'x' },
      c: { state: 1, last_ok_on: TODAY, failed_at: 'x' },
    });
    const r = dayResult(s, [answer('a', true), answer('b', true), answer('c', true)], TODAY, null);
    expect(r.mastered.map((p) => p.item.key)).toEqual(['a']);
    expect([r.masteredBefore, r.masteredNow]).toEqual([16, 17]);
  });

  it('palabras nuevas: cuenta las que salieron enteras; fallar los dos ejercicios es un solo error', () => {
    const s = session(
      Object.fromEntries(
        ['x', 'y', 'z'].flatMap((id) =>
          [1, 2].map((n) => [`${id}${n}`, { origin: 'coach', unit: `word:${id}`, new: true }]),
        ),
      ),
    );
    const wrong = new Set(['y2', 'z1', 'z2']);
    const r = dayResult(
      s,
      Object.keys(s.items).map((id) => answer(id, !wrong.has(id))),
      TODAY,
      null,
    );
    expect(r.learned).toBe(1);
    expect([r.got, r.mastered, r.missedOwn]).toEqual([[], [], 0]);
    expect(r.after).toEqual({ ...COUNTS, to_train: 5, from_lessons: 5 });
  });

  it('los números del servidor mandan', () => {
    const s = session({ a: { state: 1, last_ok_on: '2026-12-28', failed_at: 'x' } });
    const r = dayResult(s, [answer('a', true)], TODAY, {
      saved: true,
      mastered: [],
      counts_before: { ...COUNTS, mastered: 20 },
      counts: { ...COUNTS, mastered: 20 },
    });
    expect(r.mastered).toEqual([]);
    expect(r.masteredNow).toBe(20);
  });

  it('no inventa una mejora: si nada fallado salió bien, no hay', () => {
    const s = session({ a: { origin: 'coach' }, b: { failed_at: 'x' } });
    const r = dayResult(
      s,
      [answer('a', true), answer('b', false), answer('b', true, false)],
      TODAY,
      null,
    );
    expect(r.improved).toBeNull();
    expect([r.right, r.total]).toEqual([1, 2]);
  });

  it('la frase de otro día que se escapó', () => {
    const s = session({ a: { state: 1, last_ok_on: '2026-12-28', failed_at: 'x', review: true } });
    expect(dayResult(s, [answer('a', false)], TODAY, null).escaped?.item.key).toBe('a');
  });
});

describe('newParts', () => {
  const marked = (a: string | null, b: string) =>
    newParts(a, b)
      .map((p) => (p.isNew ? `[${p.text.trim()}]` : p.text))
      .join('');
  it('marca sólo lo que faltaba', () => {
    expect(marked('Nice to meet you', 'Nice to meet you too')).toBe('Nice to meet you [too]');
    expect(marked('He is doctor', 'He is a doctor')).toBe('He is [a]doctor');
    expect(marked('mi name is ama', 'My name is Ana.')).toBe('[My]name is [Ana.]');
    expect(marked(null, 'Hello')).toBe('Hello');
    expect(marked('我去北京', '我明天去北京')).toBe('我[明天]去北京');
    expect(
      newParts('He is doctor', 'He is a doctor')
        .map((p) => p.text)
        .join(''),
    ).toBe('He is a doctor');
  });
});

it('daysBetween', () => {
  expect(daysBetween('2026-12-28', '2027-01-02')).toBe(5);
});

it('las mismas palabras en otro orden: se marca el tramo que se movió', () => {
  const parts = newParts('I have a car red', 'I have a red car');
  expect(parts.filter((p) => p.isNew).map((p) => p.text.trim())).toEqual(['red car']);
  expect(parts.map((p) => p.text).join('')).toBe('I have a red car');
});
