import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';

import { RELEASE_MS, useCelebrationGate } from '../useCelebrationGate';

let mockSummary = { data: { streak_days: 18 }, dataUpdatedAt: 1 };
jest.mock('../hooks', () => ({ useLearningSummary: () => mockSummary }));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({ data: { profile: { daily_goal_minutes: 10 } } }),
}));
jest.mock('../streak', () => ({
  celebrationFor: (b: { streak_days: number }, a: { streak_days: number }) =>
    a.streak_days > b.streak_days ? { streakDays: a.streak_days } : null,
}));
jest.mock('../components/DailyCelebration', () => {
  const RN = jest.requireActual('react-native');
  return {
    DailyCelebration: ({ onContinue }: { onContinue: () => void }) => (
      <RN.Pressable onPress={onContinue}>
        <RN.Text>Continuar</RN.Text>
      </RN.Pressable>
    ),
  };
});

const action = jest.fn();
function Host({ saved, staysHere }: { saved: boolean; staysHere?: boolean }) {
  const gate = useCelebrationGate({ isSuccess: saved, submittedAt: saved ? 5 : 0 });
  if (gate.screen) return gate.screen;
  return (
    <Pressable onPress={gate.guard(action, { staysHere })}>
      <Text>resultado</Text>
    </Pressable>
  );
}

/** Termina la sesión (la racha sube de 18 a 19) y toca el botón del resultado: sale el festejo. */
async function openCelebration(staysHere?: boolean) {
  await render(<Host saved={false} staysHere={staysHere} />);
  mockSummary = { data: { streak_days: 19 }, dataUpdatedAt: 10 };
  await screen.rerender(<Host saved staysHere={staysHere} />);
  await fireEvent.press(screen.getByText('resultado'));
  expect(screen.getByText('Continuar')).toBeTruthy();
  expect(action).not.toHaveBeenCalled();
}

beforeEach(() => {
  jest.useFakeTimers();
  action.mockClear();
  mockSummary = { data: { streak_days: 18 }, dataUpdatedAt: 1 };
});
afterEach(() => jest.useRealTimers());

it('jugar otra (misma pantalla): «Continuar» arranca y cierra el festejo, que no vuelve', async () => {
  await openCelebration(true);
  await fireEvent.press(screen.getByText('Continuar'));
  expect(action).toHaveBeenCalledTimes(1);
  expect(screen.queryByText('Continuar')).toBeNull();
  await fireEvent.press(screen.getByText('resultado'));
  expect(action).toHaveBeenCalledTimes(2);
  expect(screen.queryByText('Continuar')).toBeNull();
});

it('salir: queda durante la transición, sin repetir la acción, y se cierra si no se salió', async () => {
  await openCelebration();
  await fireEvent.press(screen.getByText('Continuar'));
  await fireEvent.press(screen.getByText('Continuar'));
  expect(action).toHaveBeenCalledTimes(1);
  await act(async () => {
    jest.advanceTimersByTime(RELEASE_MS);
  });
  expect(screen.queryByText('Continuar')).toBeNull();
});
