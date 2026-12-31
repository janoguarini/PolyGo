import { act, fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppTour } from '../AppTour';

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};
const wrapper = ({ children }: { children: ReactNode }) => (
  <SafeAreaProvider initialMetrics={metrics}>{children}</SafeAreaProvider>
);

jest.mock('expo-haptics', () => ({ selectionAsync: jest.fn() }));

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

it('un solo cartel: el camino, con la primera lección y Ranked', async () => {
  const onLesson = jest.fn();
  const onRanked = jest.fn();
  const onExit = jest.fn();
  await render(<AppTour ranked onLesson={onLesson} onRanked={onRanked} onExit={onExit} />, {
    wrapper,
  });
  // Sin la lección en pantalla (en la prueba no hay camino), el cartel sale centrado.
  await act(async () => {
    for (let i = 0; i < 80; i++) await jest.advanceTimersByTimeAsync(150);
  });
  expect(screen.getByText('Aquí practicas')).toBeTruthy();
  await fireEvent.press(screen.getByText('Empezar lección'));
  expect(onLesson).toHaveBeenCalledTimes(1);
  await fireEvent.press(screen.getByText('Jugar una Ranked'));
  expect(onRanked).toHaveBeenCalledTimes(1);
  await fireEvent.press(screen.getByText('Ahora no'));
  expect(onExit).toHaveBeenCalledTimes(1);
});
