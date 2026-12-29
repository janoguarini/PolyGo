import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AppState } from 'react-native';

import type { SessionItem } from '@shared/coachPlan';
import type { Exercise } from '@shared/exercises';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { trackCoach } from '../events';
import { Round, RoundEnd } from '../Round';
import { createRoundGame, roundChallenges, ROUND_RULES, type RoundMaterial } from '../roundGame';
import { roundPairs } from '../roundPairs';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), playCorrectRising: jest.fn() }));
jest.mock('../events', () => ({ trackCoach: jest.fn() }));
jest.mock('@/features/learning/speech', () => ({
  speak: jest.fn(),
  stopSpeaking: jest.fn(),
  prefetchSpeech: jest.fn(),
}));
const mockStored = new Map<string, string>();
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockStored.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStored.set(k, v),
  },
}));

const ex = (id: string, payload: Exercise['payload'], answer: string, accepted: string[] = []) =>
  ({ id, type: payload.type, payload, answer, acceptedAnswers: accepted }) as Exercise;
const tried = (exerciseId: string, correct: boolean, answer = '') => ({
  exerciseId,
  correct,
  answer,
  firstTry: true,
  responseMs: 1,
});

describe('qué errores entran en la ronda', () => {
  const order = (id: string, accepted: string[] = []) =>
    ex(
      id,
      { type: 'order_words', tokens: [], translation: `(${id})` },
      `I have a red ${id}`,
      accepted,
    );
  const items = (over: Record<string, Partial<SessionItem>>) => over as Record<string, SessionItem>;

  it('lo que había puesto, si hoy le salió; lo que puso hoy, si falló', () => {
    const pairs = roundPairs(
      {
        exercises: [order('car'), order('hat')],
        items: items({ car: { given: 'I have a car red' } }),
      },
      [tried('car', true), tried('hat', false, 'I have a hat red')],
    );
    expect(pairs.map((p) => [p.ask, p.right, p.wrong])).toEqual([
      ['(car)', 'I have a red car', 'I have a car red'],
      ['(hat)', 'I have a red hat', 'I have a hat red'],
    ]);
  });

  it('afuera los que tienen otra respuesta válida, los que acertó sin error previo y los repetidos', () => {
    expect(
      roundPairs(
        {
          exercises: [order('car', ['I own a red car']), order('hat'), order('dog'), order('dog')],
          items: {},
        },
        [tried('car', false, 'x y z'), tried('hat', true), tried('dog', false, 'dog a')],
      ).map((p) => p.id),
    ).toEqual(['dog']);
  });

  it('completar: la frase entera de los dos lados', () => {
    const blank = ex(
      'b',
      { type: 'fill_blank', sentence: 'I ___ happy.', translation: 'Estoy feliz.', options: [] },
      'am',
    );
    const from = (given: string) =>
      roundPairs({ exercises: [blank], items: {} }, [tried('b', false, given)])[0]?.wrong;
    expect(from('is')).toBe('I is happy.');
    expect(from('have been')).toBe('I have been happy.');
    expect(from('I is happy.')).toBe('I is happy.');
  });

  it('escuchar o leer un texto no entra', () => {
    const listen = ex('l', { type: 'listen_choice', audioText: 'meet', options: [] }, 'conocer');
    expect(roundPairs({ exercises: [listen], items: {} }, [tried('l', false, 'carne')])).toEqual(
      [],
    );
  });
});

describe('la ronda', () => {
  const NAMES = ['pan', 'manzana', 'perro', 'casa', 'gato', 'libro', 'lápiz', 'leche'];
  const material: RoundMaterial = {
    pairs: [
      { id: 'p1', ask: 'Tengo hambre', right: 'I am hungry', wrong: 'I have hungry' },
      { id: 'p2', ask: 'Ella es médica', right: 'She is a doctor', wrong: 'She is doctor' },
      { id: 'p3', ask: 'Tengo un auto rojo', right: 'I have a red car', wrong: 'I have a car red' },
    ],
    words: ['bread', 'apple', 'dog', 'house', 'cat', 'book', 'pencil', 'milk'].map((text, i) => ({
      id: text,
      text,
      translationEs: NAMES[i]!,
    })),
    sentences: [],
    language: 'en',
  };
  const seeded = (n: number) => () => {
    n = (n * 48271) % 2147483647;
    return n / 2147483647;
  };
  /** Una partida que empieza con ese Swipe y sigue con ese formato. */
  const seedWith = (truthful: boolean, second: string) => {
    for (let seed = 1; ; seed++) {
      const at = roundChallenges(material, { pictures: true, audio: true, random: seeded(seed) });
      const c = at(0);
      if (c.kind === 'swipe' && c.truthful === truthful && at(1).kind === second) return seed;
    }
  };
  const onDone = jest.fn();
  const wait = (ms: number) => act(async () => jest.advanceTimersByTime(ms));
  let change: (s: string) => void = () => {};
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    mockStored.clear();
    jest.spyOn(AppState, 'addEventListener').mockImplementation(((_: string, fn: never) => {
      change = fn;
      return { remove: () => {} };
    }) as never);
  });
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });
  const start = async (seed: number) => {
    jest.spyOn(Math, 'random').mockImplementation(seeded(seed));
    await render(<Round material={material} owner="ana.en.es" onDone={onDone} />);
    await fireEvent.press(screen.getByText('Jugar'));
  };
  const score = () => Number(screen.getByTestId('round-score').props.children.replace(/\D/g, ''));
  const swipe = (yes: boolean) =>
    fireEvent.press(screen.getByLabelText(yes ? 'Correcta' : 'Incorrecta'));

  it('es optativa: saltar va directo al final del día', async () => {
    await render(<Round material={material} owner="ana.en.es" onDone={onDone} />);
    await fireEvent.press(screen.getByText('Saltar'));
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(trackCoach).toHaveBeenCalledWith('coach_round_skipped');
  });

  it('acertar suma a la vista y pasa al siguiente', async () => {
    await start(seedWith(true, 'audio'));
    expect(screen.getByText('Swipe Battle')).toBeTruthy();
    await wait(1_000);
    await swipe(true);
    expect(score()).toBeGreaterThanOrEqual(50);
    expect(screen.getByText(`+${score()}`)).toBeTruthy();
    expect(screen.getByText('Audio Blitz')).toBeTruthy();
  });

  it('fallar un Swipe de frase muestra la frase correcta, no la traducción', async () => {
    await start(seedWith(false, 'connect'));
    await wait(1_000);
    const wrong = material.pairs.find((p) => screen.queryByText(p.wrong))!;
    expect(screen.getByText(wrong.ask)).toBeTruthy();
    await swipe(true);
    expect(score()).toBe(0);
    expect(screen.getByText(wrong.right)).toBeTruthy();
    expect(screen.queryByText(wrong.ask)).toBeNull();
  });

  it('un audio que no carga se lee, y se puede responder', async () => {
    const seed = seedWith(true, 'audio');
    await start(seed);
    await wait(1_000);
    await swipe(true);
    const before = score();
    await wait(2_500);
    expect(screen.getByText('Sin audio: lee la palabra')).toBeTruthy();
    const c = roundChallenges(material, { pictures: true, audio: true, random: seeded(seed) })(1);
    if (c.kind !== 'audio') throw new Error('no es audio');
    await fireEvent.press(screen.getByLabelText(c.options[c.correctOption]!));
    expect(score()).toBeGreaterThan(before);
  });

  it('se pausa al salir de la app y sigue donde estaba', async () => {
    await start(1);
    await wait(5_000);
    expect(screen.getByText('25')).toBeTruthy();
    await act(async () => change('background'));
    expect(screen.getByText('En pausa')).toBeTruthy();
    await wait(60_000);
    expect(screen.getByText('25')).toBeTruthy();
    await act(async () => change('active'));
    await wait(5_000);
    expect(screen.getByText('20')).toBeTruthy();
  });

  it('a los 0 segundos termina: puntos, récord del teléfono, y otra vez', async () => {
    mockStored.set('polygo.coach-round.ana.en.es', '10');
    await start(seedWith(true, 'audio'));
    await wait(1_000);
    await swipe(true);
    const points = score();
    await wait(ROUND_RULES.durationMs);
    expect(trackCoach).toHaveBeenCalledWith('coach_round_played', { points, hits: 1, best: 1 });
    expect(screen.getByLabelText(`${points} puntos`)).toBeTruthy();
    expect(screen.getByText('1 acierto · Mejor racha: 1')).toBeTruthy();
    expect(screen.getByText('¡Nuevo récord!')).toBeTruthy();
    expect(mockStored.get('polygo.coach-round.ana.en.es')).toBe(String(points));

    await fireEvent.press(screen.getByText('Jugar otra vez'));
    expect(score()).toBe(0);
    await wait(ROUND_RULES.durationMs + 500);
    expect(screen.queryByText('¡Nuevo récord!')).toBeNull();
    expect(screen.getByText(`Tu récord: ${points}`)).toBeTruthy();
    await fireEvent.press(screen.getByText('Ver mi día'));
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('una respuesta que llega con el reloj en cero no cuenta', () => {
    const game = createRoundGame(material, { pictures: true, audio: true });
    expect(game.answer({ kind: 'swipe', accept: true }, ROUND_RULES.durationMs)).toBeNull();
    expect(game.score()).toEqual({ points: 0, hits: 0, best: 0 });
  });
});

describe('1234 puntos en los 5 idiomas: el número, y la palabra sola', () => {
  afterEach(() => __setInterfaceLanguageForTests('es'));
  it.each([
    ['es', 'puntos'],
    ['en', 'points'],
    ['pt-BR', 'pontos'],
    ['it', 'punti'],
    ['fr', 'points'],
  ] as const)('%s', async (lang, word) => {
    __setInterfaceLanguageForTests(lang);
    await render(
      <RoundEnd
        score={{ points: 1234, hits: 9, best: 4 }}
        owner="ana.en.es"
        onAgain={() => {}}
        onDone={() => {}}
      />,
    );
    expect(screen.getByText(word)).toBeTruthy();
    expect(screen.getByLabelText(new RegExp(`^1\\D?234 ${word}$`))).toBeTruthy();
  });
});
