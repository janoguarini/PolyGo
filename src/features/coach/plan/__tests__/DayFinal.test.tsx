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

it('sus errores se rompen uno por uno y el número sube', async () => {
  moving();
  await show();
  expect(screen.getByText('0')).toBeTruthy();
  expect(screen.queryByLabelText('He is a doctor')).toBeNull();
  await act(async () => jest.advanceTimersByTime(900));
  expect(screen.getByText('1')).toBeTruthy();
  await act(async () => jest.advanceTimersByTime(900));
  // Queda la frase, con el error tachado al lado.
  expect(screen.getByLabelText('I have a red car')).toBeTruthy();
  expect(screen.getByText('I have a car red')).toBeTruthy();
});

it('tocar salta al final', async () => {
  moving();
  await show();
  await fireEvent.press(screen.getByTestId('final-skip'));
  expect(screen.getByLabelText('I have a red car')).toBeTruthy();
  expect(screen.getByText('Mañana: «am» o «are»')).toBeTruthy();
  expect(screen.getByText('Faltan 6 días para tu cofre')).toBeTruthy();
  expect(screen.getByText('Compartir mi día')).toBeTruthy();
});

it('con «reducir movimiento» se ve el resultado desde el principio', async () => {
  await show();
  expect(screen.getByLabelText('I have a red car')).toBeTruthy();
  expect(screen.getByText('5 días de racha')).toBeTruthy();
  expect(screen.getByText('Mañana empezamos por algo que hoy se te escapó.')).toBeTruthy();
});

it('lo Superado es el centro, con el total', async () => {
  await show({
    mastered: [{ ...B, item: { ...B.item, state: 1, last_ok_on: '2026-12-28' } }],
    masteredNow: 17,
  });
  expect(screen.getByText('17')).toBeTruthy();
  expect(screen.getByLabelText('He is a doctor')).toBeTruthy();
  expect(screen.queryByLabelText('I have a red car')).toBeNull();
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
