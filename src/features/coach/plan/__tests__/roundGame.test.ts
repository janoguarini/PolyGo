import type { ArcadeAnswer, ArcadeChallenge, ChallengeKind } from '@shared/arcade';
import { PATTERN_COURSES } from '@shared/coachPatterns';
import {
  buildExtra,
  type ExtraMaterials,
  type PlanItem,
  type PlanMaterials,
  type PlanWord,
} from '@shared/coachPlan';
import type { PlanSession } from '@shared/coachPlanService';
import { roundWords } from '@shared/coachRound';
import type { Exercise } from '@shared/exercises';

import { PICTURE_OBJECTS } from '../../../../../content/ranked-bank/pictures';
import {
  createRoundGame,
  pictureOf,
  roundChallenges,
  roundKinds,
  roundMaterial,
  ROUND_RULES,
  type RoundMaterial,
  type RoundOptions,
} from '../roundGame';

/** Azar repetible. */
const seeded = (n: number) => () => {
  n = (n * 1103515245 + 12345) % 2147483648;
  return n / 2147483648;
};
const ALL: RoundOptions = { pictures: true, audio: true };

const NAMES = ['pan', 'manzana', 'perro', 'casa', 'gato', 'libro', 'lápiz', 'leche'];
const words = ['bread', 'apple', 'dog', 'house', 'cat', 'book', 'pencil', 'milk'].map(
  (text, i) => ({
    id: `w${i}`,
    text,
    translationEs: NAMES[i]!,
    picture: ['🍞', '🍎', '🐶', '🏠', null, null, null, null][i],
  }),
);
const pairs = [
  { id: 'p1', ask: 'Tengo hambre', right: 'I am hungry', wrong: 'I have hungry' },
  { id: 'p2', ask: 'Ella es médica', right: 'She is a doctor', wrong: 'She is doctor' },
  { id: 'p3', ask: 'bread', right: 'pan', wrong: 'manteca', word: true },
];
const sentence = (id: string, answer: string, own: boolean) => ({
  id,
  tokens: answer.split(' '),
  answer,
  acceptedAnswers: [],
  translation: `(${id})`,
  unitId: null,
  own,
});
const material = (over: Partial<RoundMaterial> = {}): RoundMaterial => ({
  pairs,
  words,
  sentences: [
    sentence('mine', 'I have a red car', true),
    sentence('s2', 'We live here now', false),
    sentence('s3', 'They like green tea', false),
  ],
  language: 'en',
  ...over,
});

const right = (c: ArcadeChallenge, solved = 0): ArcadeAnswer => {
  switch (c.kind) {
    case 'swipe':
      return { kind: 'swipe', accept: c.truthful };
    case 'connect':
      return { kind: 'connect', left: solved, right: c.solution[solved]! };
    case 'sentence': {
      const left = [...c.tokens.keys()];
      return {
        kind: 'sentence',
        order: c.answers[0]!.split(' ').map((w) => {
          const at = left.findIndex((i) => c.tokens[i] === w);
          return left.splice(at, 1)[0]!;
        }),
      };
    }
    default:
      return { kind: c.kind, option: c.correctOption };
  }
};
const wrong = (c: ArcadeChallenge): ArcadeAnswer => {
  switch (c.kind) {
    case 'swipe':
      return { kind: 'swipe', accept: !c.truthful };
    case 'connect':
      return { kind: 'connect', left: 0, right: (c.solution[0]! + 1) % 4 };
    case 'sentence':
      return { kind: 'sentence', order: c.tokens.map((_, i) => i) };
    default:
      return { kind: c.kind, option: (c.correctOption + 1) % c.options.length };
  }
};

test('los 5 formatos: nunca dos seguidos, y todos salen en la primera media docena larga', () => {
  for (let seed = 1; seed <= 40; seed++) {
    const at = roundChallenges(material(), { ...ALL, random: seeded(seed) });
    const kinds = Array.from({ length: 30 }, (_, i) => at(i).kind);
    kinds.slice(1).forEach((k, i) => expect(k).not.toBe(kinds[i]));
    expect(new Set(kinds.slice(0, 9)).size).toBeGreaterThanOrEqual(4);
    expect(new Set(kinds).size).toBe(5);
  }
});

test('al menos la mitad de los Swipe y de las frases son errores suyos de hoy, desde el primero', () => {
  const mine = new Set(['p1', 'p2', 'p3', 'mine']);
  for (let seed = 1; seed <= 40; seed++) {
    const at = roundChallenges(material(), { ...ALL, random: seeded(seed) });
    const seen = { swipe: [0, 0], sentence: [0, 0] };
    for (let i = 0; i < 40; i++) {
      const c = at(i);
      if (c.kind !== 'swipe' && c.kind !== 'sentence') continue;
      const count = seen[c.kind];
      count[1]! += 1;
      if (mine.has(c.kind === 'swipe' ? c.wordId : c.sentenceId)) count[0]! += 1;
      expect(count[0]! * 2).toBeGreaterThanOrEqual(count[1]!);
    }
  }
});

test('Swipe de frase: arriba la frase, abajo lo que significa; al fallar se ve la frase correcta', () => {
  const at = roundChallenges(material(), { ...ALL, random: seeded(3) });
  const own = Array.from({ length: 60 }, (_, i) => at(i)).filter(
    (c) => c.kind === 'swipe' && c.wordId.startsWith('p'),
  );
  expect(new Set(own.map((c) => c.kind === 'swipe' && c.wordId)).size).toBe(3);
  for (const c of own) {
    if (c.kind !== 'swipe') continue;
    const p = pairs.find((x) => x.id === c.wordId)!;
    expect(c.translation).toBe(p.right);
    const said = c.truthful ? p.right : p.wrong;
    expect([c.prompt, c.candidate]).toEqual(p.word ? [p.ask, said] : [said, p.ask]);
  }
});

test.each(['swipe', 'connect', 'sentence', 'audio', 'picture'] as ChallengeKind[])(
  '%s: bien suma y sigue; mal corta la racha, no resta y dice la correcta',
  (kind) => {
    for (const ok of [true, false]) {
      const o = { ...ALL, random: seeded(11) };
      const at = roundChallenges(material(), o);
      const game = createRoundGame(material(), { ...ALL, random: seeded(11) });
      let time = 0;
      // Hasta llegar a ese formato, todo bien.
      while (at(game.current()).kind !== kind) {
        const c = at(game.current());
        for (let i = 0; i < (c.kind === 'connect' ? 4 : 1); i++) {
          expect(game.answer(right(c, i), (time += 300))!.correct).toBe(true);
        }
      }
      const before = game.score();
      const index = game.current();
      const c = at(index);
      const result = game.answer(ok ? right(c) : wrong(c), (time += 300))!;
      expect(result).toMatchObject({ kind, correct: ok });
      expect(result.score - before.points).toBe(result.points);
      if (ok) expect(result.points).toBeGreaterThan(0);
      else {
        expect(result).toMatchObject({ points: 0, combo: 0 });
        if (kind !== 'connect') expect(result.solution).toBeTruthy();
      }
      // Connect sigue en el mismo tablero hasta unir las cuatro.
      expect(game.current()).toBe(kind === 'connect' ? index : index + 1);
      expect(game.score().hits).toBe(before.hits + (ok ? 1 : 0));
    }
  },
);

test('los últimos 10 segundos valen doble, y a los 30 ya no se responde', () => {
  const o = () => ({ ...ALL, random: seeded(5) });
  const at = roundChallenges(material(), o());
  const [normal, frenzy, late] = [15_000, 25_000, 30_000].map((ms) =>
    createRoundGame(material(), o()).answer(right(at(0)), ms),
  );
  expect(frenzy!.points).toBe(normal!.points * 2);
  expect([normal!.frenzy, frenzy!.frenzy, late]).toEqual([false, true, null]);
});

test('con poco contenido no se ofrece, y sin audio o sin dibujos se juega con el resto', () => {
  const kinds = (m: Partial<RoundMaterial>, o: Partial<RoundOptions> = {}) =>
    roundKinds(material(m), { ...ALL, ...o });
  expect(kinds({ pairs: pairs.slice(0, 2) })).toEqual([]);
  expect(kinds({ words: words.slice(0, 3) })).toEqual([]);
  // 4 palabras: ni Connect ni, sin dibujos, Imagen.
  expect(kinds({ words: words.slice(0, 4), sentences: [] }, { pictures: false })).toEqual([]);
  expect(kinds({ words: words.slice(0, 4) }, { pictures: false })).toEqual([
    'swipe',
    'audio',
    'sentence',
  ]);
  // Ninguna frase que haya fallado: ordenar frases no sale.
  expect(kinds({ sentences: [sentence('s2', 'We live here now', false)] })).not.toContain(
    'sentence',
  );
  expect(kinds({}, { audio: false })).toEqual(['swipe', 'connect', 'sentence', 'picture']);
  const at = roundChallenges(material(), { ...ALL, audio: false, random: seeded(2) });
  for (let i = 0; i < 60; i++) expect(at(i).kind).not.toBe('audio');
});

const ex = (id: string, payload: Exercise['payload'], answer: string, accepted: string[] = []) =>
  ({ id, type: payload.type, payload, answer, acceptedAnswers: accepted }) as Exercise;

test('las frases salen del día, con sus otros órdenes; las que no los tienen cargados, no', () => {
  const order = (id: string, answer: string, accepted: string[] = []) =>
    ex(id, { type: 'order_words', tokens: answer.split(' '), translation: id }, answer, accepted);
  const session = {
    course: { target: 'en', source: 'es' },
    items: { a: { key: 'a', origin: 'lesson', given: 'car red' } },
    exercises: [
      order('a', 'I have tea today', ['Today I have tea']),
      order('b', 'He eats and drinks'),
      order('c', 'I run'),
      order('d', 'We are at home'),
    ],
  } as unknown as PlanSession;
  const m = roundMaterial(session, [
    { exerciseId: 'd', correct: false, answer: 'x', firstTry: true, responseMs: 1 },
  ]);
  expect(m.sentences.map((s) => [s.id, s.own, s.acceptedAnswers])).toEqual([
    ['a', true, ['Today I have tea']],
    ['d', true, []],
  ]);
  // Un día empezado antes de esta versión no trae palabras: sin ronda, sin error.
  expect(roundKinds(m, ALL)).toEqual([]);
});

test('sesión extra de palabras nuevas: la ronda se juega con ellas y con las opciones que vio', () => {
  const fresh = words.slice(0, 5).map((w) => ({
    id: w.id,
    text: w.text,
    translation_es: w.translationEs,
    emoji: null,
    ipa: null,
    romanization: null,
    example_en: 'x',
    example_es: 'x',
  }));
  const seen = { text: 'milk', translation: 'leche', emoji: null, failed: false, last_at: null };
  const payload = buildExtra(
    {
      target_language: 'en',
      source_language: 'es',
      counts: {},
      items: [],
      practiced: [],
      plan: { id: 'p', week: 1, days: [] },
      words: [{ id: 'w7', state: 0, ...seen }],
      new_words: fresh,
    } as unknown as ExtraMaterials,
    'semilla',
  )!;
  const attempts = payload.exercises.map((e) => ({
    exerciseId: e.id,
    correct: true,
    answer: e.answer,
    firstTry: true,
    responseMs: 1,
  }));
  const m = roundMaterial({ ...payload, review: null }, attempts);
  expect(m.extra).toBe(true);
  // Las 5 de la sesión y una que ya estudió, para llegar al mínimo.
  expect(m.words.map((w) => w.id)).toEqual(['w0', 'w1', 'w2', 'w3', 'w4', 'w7']);
  expect(m.pairs).toHaveLength(5);
  for (const p of m.pairs) {
    expect(p.word).toBe(true);
    expect(p.wrong).not.toBe(p.right);
  }
  expect(roundKinds(m, { pictures: false, audio: true })).toEqual(['swipe', 'audio', 'connect']);
  const game = createRoundGame(m, { pictures: false, audio: true, random: seeded(4) });
  expect(game.views()).toHaveLength(2);
});

describe('las palabras que manda el servidor', () => {
  const word = (id: string, failed: boolean): PlanWord => ({
    id,
    text: `word ${id}`,
    translation: `palabra ${id}`,
    emoji: null,
    failed,
    state: 0,
    last_at: null,
  });
  const item = (over: Partial<PlanItem>) =>
    ({ key: 'k', state: 0, word_ids: [], exercise: null, ...over }) as PlanItem;
  const ctx = (items: PlanItem[], list: PlanWord[]) =>
    ({ target_language: 'en', source_language: 'es', items, words: list }) as PlanMaterials;

  test('hasta 24, primero las que falló, sin repetir, también las de Ranked', () => {
    const seen = Array.from({ length: 40 }, (_, i) => word(`s${i}`, false));
    const out = roundWords(
      ctx(
        [
          item({
            word_ids: ['w1'],
            exercise: ex(
              '',
              { type: 'translation_choice', word: 'butter', options: [] },
              'manteca',
            ),
          }),
          item({ kind: 'swipe', prompt: 'shy', expected: 'tímido' }),
          item({ kind: 'audio', prompt: 'bread', expected: 'pan' }),
          item({ kind: 'sentence', prompt: 'x', expected: 'I am here' }),
        ],
        [word('f', true), { ...word('b', true), text: 'Bread' }, ...seen],
      ),
    );
    expect(out).toHaveLength(24);
    expect(out.slice(0, 5).map((w) => w.text)).toEqual([
      'butter',
      'shy',
      'bread',
      'word f',
      'word s0',
    ]);
  });

  test('los 9 cursos con Coach: hay ronda y los dibujos son de lo que dice la palabra', () => {
    expect(PATTERN_COURSES).toHaveLength(9);
    const column = { en: 2, es: 3, pt: 4, it: 5, fr: 6, zh: 7 } as const;
    for (const course of PATTERN_COURSES) {
      const [target, source] = course.split('<') as [keyof typeof column, keyof typeof column];
      const rows = PICTURE_OBJECTS.slice(0, 20);
      const list = rows.map((r, i) => ({
        ...word(String(i), i < 3),
        text: r[column[target]].split(' / ')[0]!,
        translation: r[column[source]],
      }));
      const mine = { ...ctx([], list), target_language: target, source_language: source };
      const session = {
        course: { target, source },
        items: Object.fromEntries(
          list.slice(0, 3).map((w) => [w.id, { key: w.id, origin: 'word', given: 'xxx' }]),
        ),
        exercises: list
          .slice(0, 3)
          .map((w) =>
            ex(w.id, { type: 'translation_choice', word: w.text, options: [] }, w.translation),
          ),
        round: roundWords(mine),
      } as unknown as PlanSession;
      const tried = list.slice(0, 3).map((w) => ({
        exerciseId: w.id,
        correct: true,
        answer: '',
        firstTry: true,
        responseMs: 1,
      }));
      const m = roundMaterial(session, tried);
      expect([course, roundKinds(m, ALL).length]).toEqual([course, 4]);
      const at = roundChallenges(m, { ...ALL, random: seeded(7) });
      for (let i = 0; i < 40; i++) {
        const c = at(i);
        if (c.kind !== 'picture') continue;
        const row = rows.find((r) => r[0] === c.emoji)!;
        expect(row[column[target]].split(' / ')).toContain(c.options[c.correctOption]);
      }
    }
  });

  test('la misma palabra con otro significado no lleva dibujo', () => {
    const course = { target: 'en', source: 'es' } as const;
    expect(pictureOf({ text: 'Bread', translationEs: 'el pan' }, course)).toBe('🍞');
    expect(pictureOf({ text: 'bread', translationEs: 'empanar' }, course)).toBeNull();
  });
});

test('las reglas propias', () => {
  expect(ROUND_RULES).toMatchObject({ durationMs: 30_000, frenzyMs: 10_000, connectPairs: 4 });
});
