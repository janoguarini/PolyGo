import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';

import type { XpState } from '../api';
import { requestLevelUp } from '../levelUpBus';
import { previewState, scenarioTotal } from '../preview';
import { CONFIRM_MS, useLevelUpGate } from '../useLevelUpGate';

let mockXp: XpState | undefined;
jest.mock('../api', () => ({ useXp: () => ({ data: mockXp }) }));
jest.mock('../levelUpBus', () => ({ requestLevelUp: jest.fn() }));
jest.mock('../LevelUpMoment', () => {
  const RN = jest.requireActual('react-native');
  return {
    LevelUpMoment: ({ from, to, onClose }: { from: number; to: number; onClose: () => void }) => (
      <RN.Pressable onPress={onClose}>
        <RN.Text>{`nivel ${from}→${to}`}</RN.Text>
      </RN.Pressable>
    ),
  };
});

const exit = jest.fn();
const again = jest.fn();
const before = previewState(scenarioTotal(8, 0) - 10, 7, []);
const after = previewState(before.total + 20, 7, []);

function Host({ gain }: { gain?: number }) {
  const gate = useLevelUpGate({
    before,
    predictedGain: gain,
    actions: { exit, again },
    staysHere: 'again',
  });
  if (gate.screen) return gate.screen;
  return (
    <>
      <Pressable onPress={gate.guard('exit')}>
        <Text>{gate.expected ? 'Siguiente' : 'Salir'}</Text>
      </Pressable>
      <Pressable onPress={gate.guard('again')}>
        <Text>Otra</Text>
      </Pressable>
      {gate.waiting ? <Text>esperando</Text> : null}
    </>
  );
}

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  mockXp = before;
});
afterEach(() => jest.useRealTimers());

it('sin subir de nivel, el botón hace lo suyo', async () => {
  await render(<Host gain={5} />);
  await fireEvent.press(screen.getByText('Salir'));
  expect(exit).toHaveBeenCalledTimes(1);
});

it('subió: nada se abre solo; «Siguiente» muestra el nivel y recién después sale, una vez', async () => {
  mockXp = after;
  await render(<Host gain={20} />);
  await act(async () => jest.advanceTimersByTime(30_000));
  await fireEvent.press(screen.getByText('Siguiente'));
  expect(exit).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByText('nivel 7→8'));
  await fireEvent.press(screen.getByText('nivel 7→8'));
  expect(exit).toHaveBeenCalledTimes(1);
  await screen.unmount();
  expect(requestLevelUp).not.toHaveBeenCalled();
});

it('jugar otra: se cierra en el momento y no vuelve', async () => {
  mockXp = after;
  await render(<Host />);
  await fireEvent.press(screen.getByText('Otra'));
  await fireEvent.press(screen.getByText('nivel 7→8'));
  expect(again).toHaveBeenCalledTimes(1);
  expect(screen.getByText('Salir')).toBeTruthy();
});

it('espera la confirmación del servidor; si no llega, sigue igual', async () => {
  await render(<Host gain={20} />);
  await fireEvent.press(screen.getByText('Siguiente'));
  expect(screen.getByText('esperando')).toBeTruthy();
  mockXp = after;
  await screen.rerender(<Host gain={20} />);
  expect(screen.getByText('nivel 7→8')).toBeTruthy();
  await screen.unmount();

  mockXp = before;
  await render(<Host gain={20} />);
  await fireEvent.press(screen.getByText('Siguiente'));
  await act(async () => jest.advanceTimersByTime(CONFIRM_MS));
  expect(exit).toHaveBeenCalledTimes(1);
});

it('si sale sin verlas, quedan pedidas para después', async () => {
  mockXp = after;
  await render(<Host gain={20} />);
  await screen.unmount();
  expect(requestLevelUp).toHaveBeenCalledWith({ from: 7, to: 8 });
});
