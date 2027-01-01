import { act, renderHook } from '@testing-library/react-native';
import { Dimensions } from 'react-native';

import { useTabVisit } from '../useVisit';

/** La pestaña: `focus()` entra y `blur()` sale. */
let mockEffect: () => () => void;
let leave: () => void;
jest.mock('expo-router', () => ({
  useFocusEffect: (effect: () => () => void) => {
    mockEffect = effect;
  },
}));
const focus = () => act(async () => void (leave = mockEffect()));
const blur = () => act(async () => leave());
const wait = (ms: number) => act(async () => jest.advanceTimersByTime(ms));

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

const scrolled = (y: number) =>
  ({ nativeEvent: { contentOffset: { y }, layoutMeasurement: { height: 600 } } }) as never;
const section = (y: number) => ({ nativeEvent: { layout: { y } } }) as never;

it('se vio cuando asoman el título y la primera fila; en cada visita, de nuevo', async () => {
  const { result } = await renderHook(() => useTabVisit());
  await focus();
  await act(async () => result.current.onSection(section(Dimensions.get('window').height + 500)));
  await wait(700);
  expect(result.current).toMatchObject({ visit: 0, seen: false });
  const top = Dimensions.get('window').height + 500;
  await act(async () => result.current.onScroll(scrolled(top - 600 + 50)));
  expect(result.current.seen).toBe(false);
  await act(async () => result.current.onScroll(scrolled(top - 600 + 95)));
  expect(result.current.seen).toBe(true);
  await blur();
  expect(result.current).toMatchObject({ visit: 1, seen: false });
  // Al tocar la pestaña, la lista vuelve arriba: lo de la visita anterior no cuenta.
  await focus();
  await act(async () => result.current.onScroll(scrolled(0)));
  await wait(700);
  expect(result.current.seen).toBe(false);
});
