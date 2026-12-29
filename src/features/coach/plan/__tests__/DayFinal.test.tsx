import { act, fireEvent, render, screen } from '@testing-library/react-native';
import * as Reanimated from 'react-native-reanimated';

import { DayFinal, type SaveState } from '../DayFinal';
import type { DayPhrase, DayResult } from '../result';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), playCorrectRising: jest.fn() }));
jest.mock('../events', () => ({ trackCoach: jest.fn(), useSeen: jest.fn() }));
jest.mock('../PlusOffer', () => ({ PlusOffer: () => null }));
jest.mock('../ShareDay', () => ({ ShareDay: () => null }));
jest.mock('@/features/share/ShareAchievement', () => ({ canShareImages: true }));
jest.mock('@/features/learning/hooks', () => ({
  useLearningSummary: () => ({ data: { active_today: true, streak_days: 5 } }),
}));

const COUNTS = { to_train: 24, got_it: 3, mastered: 16, from_ranked: 0, from_lessons: 24 };
const phrase = (key: string, text: string, given: string): DayPhrase => ({
  text,
  given,
  meaning: null,
  item: { key, origin: 'lesson', failed_at: 'x', state: 0 },
});
const A = phrase('a', 'I have a red car', 'I have a car red');
const B = phrase('b', 'He is a doctor', 'He is doctor');
const RESULT: DayResult = {
  right: 7,
  total: 10,
  mastered: [],
  got: [A, B],
  improved: A,
  escaped: null,
  topic: null,
  learned: 0,
  missedOwn: 1,
  gotToday: 2,
  gotTotal: 2,
  before: COUNTS,
  after: { ...COUNTS, to_train: 22, got_it: 5 },
  masteredBefore: 16,
  masteredNow: 16,
};
const show = (result: Partial<DayResult> = {}, saved: SaveState = 'saved') =>
  render(
    <DayFinal
      result={{ ...RESULT, ...result }}
      today="2026-12-29"
      language="en"
      planDay={1}
      practiced="El orden"
      tomorrow="Mañana: «am» o «are»"
      usesFree
      saved={saved}
      onPlus={() => {}}
      onDone={() => {}}
    />,
  );
const moving = () => jest.spyOn(Reanimated, 'useReducedMotion').mockReturnValue(false);

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

const ONE = 'Antes: I have a car red. Ahora: I have a red car';
const TWO = 'Antes: He is doctor. Ahora: He is a doctor';

it('sus errores pasan uno por uno, cada uno con la correcta desde el primer cuadro, y el número sube', async () => {
  moving();
  await show();
  expect(screen.getByText('1')).toBeTruthy();
  const seen = new Set<string>();
  for (let ms = 0; ms <= 4000; ms += 50) {
    // Nunca uno sin la otra, ni dos a la vez.
    const now = [ONE, TWO].filter((l) => screen.queryByLabelText(l));
    expect(now).toHaveLength(1);
    seen.add(now[0]!);
    await act(async () => jest.advanceTimersByTime(50));
  }
  expect([...seen]).toEqual([TWO, ONE]);
  expect(screen.getByText('2')).toBeTruthy();
});

it('tocar salta al final', async () => {
  moving();
  await show();
  await fireEvent.press(screen.getByTestId('final-skip'));
  expect(screen.getByLabelText(ONE)).toBeTruthy();
  expect(screen.getByText('Mañana: «am» o «are»')).toBeTruthy();
  expect(screen.getByText('Faltan 6 días para tu cofre')).toBeTruthy();
  expect(screen.getByText('Compartir mi día')).toBeTruthy();
});

it('con «reducir movimiento» se ve el resultado desde el principio', async () => {
  await show();
  expect(screen.getByLabelText(ONE)).toBeTruthy();
  expect(screen.getByText('5 días de racha')).toBeTruthy();
  expect(screen.getByText('Mañana empezamos por algo que hoy se te escapó.')).toBeTruthy();
});

it('lo Superado es el centro, con el total', async () => {
  await show({
    mastered: [{ ...B, item: { ...B.item, state: 1, last_ok_on: '2026-12-28' } }],
    masteredNow: 17,
  });
  expect(screen.getByText('17')).toBeTruthy();
  expect(screen.getByLabelText(TWO)).toBeTruthy();
  expect(screen.queryByLabelText(ONE)).toBeNull();
  expect(screen.getByText(/Te salió ayer. Te salió otra vez hoy/)).toBeTruthy();
});

it('si nada suyo salió, muestra lo que practicó, sin inventar ni ofrecer compartir', async () => {
  await show({ got: [], improved: null, right: 3 });
  expect(screen.getByText('Hoy costó, y sirve')).toBeTruthy();
  expect(screen.getByText('El orden')).toBeTruthy();
  expect(screen.queryByText('Compartir mi día')).toBeNull();
});

it('sin conexión no muestra una racha que no se confirmó', async () => {
  await show({}, 'later');
  expect(screen.queryByText('5 días de racha')).toBeNull();
  expect(screen.getByText('Se suma cuando vuelva internet')).toBeTruthy();
});

describe('«Seguir entrenando»', () => {
  const extra = (props: Partial<Parameters<typeof DayFinal>[0]>) =>
    render(
      <DayFinal
        result={RESULT}
        today="2026-12-29"
        language="en"
        planDay={1}
        practiced={null}
        tomorrow={null}
        usesFree={false}
        saved="saved"
        onPlus={() => {}}
        onDone={() => {}}
        {...props}
      />,
    );

  it('el final de una sesión extra lo dice, sin día, cofre ni tarjeta para compartir', async () => {
    const onMore = jest.fn();
    await extra({ extra: true, onMore });
    expect(screen.getByText('Sesión extra')).toBeTruthy();
    expect(screen.queryByText(/día 1/)).toBeNull();
    expect(screen.queryByText(/cofre/)).toBeNull();
    expect(screen.queryByText('Compartir mi día')).toBeNull();
    await fireEvent.press(screen.getByText('Seguir entrenando'));
    expect(onMore).toHaveBeenCalled();
  });

  it('palabras nuevas: es el título sin errores, y va aparte cuando también hubo', async () => {
    await extra({ extra: true, result: { ...RESULT, got: [], improved: null, learned: 5 } });
    expect(screen.getByText('Aprendiste 5 palabras nuevas')).toBeTruthy();
    expect(screen.queryByText('Hoy costó, y sirve')).toBeNull();
    await extra({ extra: true, result: { ...RESULT, learned: 1 } });
    expect(screen.getByText('Aprendiste 1 palabra nueva')).toBeTruthy();
    // El número grande sigue siendo el de sus errores.
    expect(screen.getByText('errores que hoy sí te salieron')).toBeTruthy();
  });

  it('cuando no queda nada, el botón dice a dónde sigue', async () => {
    await extra({ extra: true, onMore: jest.fn(), moreLabel: 'Sigue con tu próxima lección' });
    expect(screen.getByText('Sigue con tu próxima lección')).toBeTruthy();
    expect(screen.queryByText('Seguir entrenando')).toBeNull();
  });

  it('sin Plus no está', async () => {
    await show();
    expect(screen.queryByText('Seguir entrenando')).toBeNull();
  });
});
