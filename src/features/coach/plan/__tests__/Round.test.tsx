import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AppState } from 'react-native';

import type { SessionItem } from '@shared/coachPlan';
import type { Exercise } from '@shared/exercises';

import { trackCoach } from '../events';
import { Round, ROUND_MS } from '../Round';
import { roundPairs } from '../roundPairs';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), playCorrectRising: jest.fn() }));
jest.mock('../events', () => ({ trackCoach: jest.fn() }));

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
  const pairs = Array.from({ length: 5 }, (_, i) => ({
    id: String(i),
    ask: `pregunta ${i}`,
    right: `bien ${i}`,
    wrong: `mal ${i}`,
  }));
  const onDone = jest.fn();
  const wait = (ms: number) => act(async () => jest.advanceTimersByTime(ms));
  const tap = async (what: 'right' | 'wrong') => {
    await fireEvent.press(screen.getByTestId(`round-${what}`));
    await wait(what === 'right' ? 250 : 950);
  };
  let change: (s: string) => void = () => {};
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    jest.spyOn(AppState, 'addEventListener').mockImplementation(((_: string, fn: never) => {
      change = fn;
      return { remove: () => {} };
    }) as never);
  });
  afterEach(() => jest.useRealTimers());
  const start = async () => {
    await render(<Round pairs={pairs} onDone={onDone} />);
    await fireEvent.press(screen.getByText('Jugar'));
  };

  it('es optativa: saltar va directo al final del día', async () => {
    await render(<Round pairs={pairs} onDone={onDone} />);
    await fireEvent.press(screen.getByText('Saltar'));
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(trackCoach).toHaveBeenCalledWith('coach_round_skipped');
  });

  it('el combo multiplica con los escalones de Ranked, un error lo corta y al final vale doble', async () => {
    await start();
    await tap('right'); // 100
    await tap('right'); // 200
    await tap('right'); // ×2: 400
    expect(screen.getByText('400')).toBeTruthy();
    await tap('wrong');
    await tap('right'); // 500
    expect(screen.getByText('500')).toBeTruthy();
    await wait(ROUND_MS - 10_000);
    expect(screen.getByText('Puntos dobles')).toBeTruthy();
    await tap('right'); // ×1 ×2: 700
    expect(screen.getByText('700')).toBeTruthy();
    await wait(ROUND_MS);
    expect(trackCoach).toHaveBeenCalledWith('coach_round_played', {
      points: 700,
      hits: 5,
      best: 3,
    });
    await fireEvent.press(screen.getByText('Ver mi día'));
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('se pausa al salir de la app y sigue donde estaba', async () => {
    await start();
    await wait(5_000);
    expect(screen.getByText('25')).toBeTruthy();
    await act(async () => change('background'));
    await wait(60_000);
    expect(screen.getByText('25')).toBeTruthy();
    await act(async () => change('active'));
    await wait(5_000);
    expect(screen.getByText('20')).toBeTruthy();
  });
});
