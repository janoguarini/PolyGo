import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Platform, Text } from 'react-native';

import { __resetPromptGate, claimPrompt, releasePrompt } from '@/lib/promptGate';

import { leaveResults } from '../leaving';
import { ReviewArea } from '../ReviewArea';
import { DAY_MS } from '../rules';

const mockStore = new Map<string, string>();
const mockAvailable = jest.fn();
const mockRequest = jest.fn();
const mockTrack = jest.fn();
let mockLessons = 3;
let mockRanked = 0;
let mockFocused = true;
let mockBroken = false;
/** Algo que pasa justo mientras se guarda. */
let mockOnSave: (() => void) | null = null;
jest.mock('expo-store-review', () => ({
  isAvailableAsync: () => mockAvailable(),
  requestReview: () => mockRequest(),
}));
jest.mock('expo-router', () => ({ useIsFocused: () => mockFocused }));
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => {
      if (mockBroken) throw new Error('llavero');
      return mockStore.get(k) ?? null;
    },
    setItem: async (k: string, v: string) => {
      mockOnSave?.();
      mockStore.set(k, v);
    },
    removeItem: async (k: string) => void mockStore.delete(k),
  },
}));
jest.mock('@/features/auth/AuthProvider', () => ({ useAuth: () => ({ session: {} }) }));
jest.mock('@/features/learning/hooks', () => ({
  useLearningSummary: () => ({ data: { lessons_completed: mockLessons } }),
}));
jest.mock('@/features/profile/hooks', () => ({
  useMyRankedGamesPlayed: () => ({ data: mockRanked }),
}));
jest.mock('@/features/friends/social', () => ({
  useAppActive: () => {
    const { useSyncExternalStore } = jest.requireActual('react');
    return useSyncExternalStore(
      (cb: () => void) => {
        mockWake = cb;
        return () => {};
      },
      () => mockActive,
    );
  },
}));
let mockActive = true;
let mockWake = () => {};

const KEY = 'polygo.storeReview.history';
const OLD = 'polygo.storeReview.asked';
const START = new Date('2027-06-01T12:00:00Z').getTime();
const wait = (ms: number) => act(async () => jest.advanceTimersByTimeAsync(ms));
const ui = (moment: 'ranked_win' | 'rank_up' | 'lesson_3_stars' | null = 'ranked_win') => (
  <ReviewArea moment={moment}>
    <Text>resultados</Text>
  </ReviewArea>
);
const show = (moment?: Parameters<typeof ui>[0]) => render(ui(moment));
const asks = () => (JSON.parse(mockStore.get(KEY) ?? '{"asks":[]}') as { asks: number[] }).asks;
const at = (y: number) => ({ nativeEvent: { pageX: 50, pageY: y } });
const area = () => screen.getByTestId('review-area');

beforeEach(() => {
  jest.clearAllMocks();
  jest.useFakeTimers({ now: START });
  __resetPromptGate();
  mockStore.clear();
  mockAvailable.mockResolvedValue(true);
  mockRequest.mockResolvedValue(undefined);
  mockLessons = 3;
  mockRanked = 0;
  mockFocused = mockActive = true;
  mockBroken = false;
  mockOnSave = null;
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

it('se pide a los 2 segundos, una vez, y mide cuál es', async () => {
  await show('lesson_3_stars');
  await wait(1900);
  expect(mockRequest).not.toHaveBeenCalled();
  await wait(200);
  expect(mockRequest).toHaveBeenCalledTimes(1);
  expect(asks()).toHaveLength(1);
  expect(mockTrack.mock.calls).toEqual([
    ['store_review_requested', { moment: 'lesson_3_stars', times: 1 }],
  ]);
  await wait(10_000);
  expect(mockRequest).toHaveBeenCalledTimes(1);
});

it('2 actividades no; 3 sí, sumando lecciones y Ranked', async () => {
  mockLessons = 1;
  mockRanked = 1;
  await show();
  await wait(5000);
  expect(mockRequest).not.toHaveBeenCalled();
  mockRanked = 2; // llegó el dato con la que acaba de terminar
  await screen.rerender(ui());
  await wait(2100);
  expect(mockRequest).toHaveBeenCalledTimes(1);
});

it('sin un buen momento no; cuando se cumple, cuenta desde ahí', async () => {
  await show(null);
  await wait(5000);
  await screen.rerender(ui('rank_up'));
  await wait(1900);
  expect(mockRequest).not.toHaveBeenCalled();
  await wait(200);
  expect(mockRequest).toHaveBeenCalledTimes(1);
});

it('tocar algo antes lo cancela sin gastar el intento', async () => {
  await show();
  await wait(1000);
  await fireEvent(area(), 'touchStart', at(10));
  await fireEvent(area(), 'touchEnd', at(12));
  await wait(10_000);
  expect(mockRequest).not.toHaveBeenCalled();
  expect(asks()).toEqual([]);
});

it('lo que se tocó antes de tiempo (cerrar el festejo) no lo cancela', async () => {
  await show(null);
  await fireEvent(area(), 'touchStart', at(10));
  await fireEvent(area(), 'touchEnd', at(10));
  await screen.rerender(ui('rank_up'));
  await wait(2100);
  expect(mockRequest).toHaveBeenCalledTimes(1);
});

it('desplazar empieza los 2 segundos de nuevo', async () => {
  for (const end of ['touchEnd', 'touchCancel']) {
    mockStore.clear();
    __resetPromptGate();
    mockRequest.mockClear();
    await show();
    await wait(1500);
    await fireEvent(area(), 'touchStart', at(300));
    await wait(5000); // con el dedo apoyado no sale
    await fireEvent(area(), end, at(100));
    await wait(1900);
    expect(mockRequest).not.toHaveBeenCalled();
    await wait(200);
    expect(mockRequest).toHaveBeenCalledTimes(1);
    await screen.unmount();
  }
});

it('el botón de salir lo cancela en el instante, aunque la pantalla siga ahí esperando el anuncio', async () => {
  await show();
  await wait(1900);
  await act(async () => expect(leaveResults()).toBe(false));
  await wait(10_000);
  expect(mockRequest).not.toHaveBeenCalled();
  expect(asks()).toEqual([]);
});

it('salió antes de que se cumpliera todo: tampoco aparece encima del anuncio', async () => {
  await show(null);
  await act(async () => void leaveResults());
  await screen.rerender(ui('lesson_3_stars'));
  await wait(10_000);
  expect(mockRequest).not.toHaveBeenCalled();
});

it('tocó salir justo mientras se anotaba: no se pide y el intento no se gasta', async () => {
  await show();
  mockOnSave = () => {
    mockOnSave = null;
    leaveResults();
  };
  await wait(2100);
  expect(mockRequest).not.toHaveBeenCalled();
  expect(asks()).toEqual([]);
});

it('si se pidió, esa salida lo sabe; los resultados siguientes, no', async () => {
  await show();
  await wait(2100);
  expect(leaveResults()).toBe(true);
  await screen.unmount();
  expect(leaveResults()).toBe(false);
  await show();
  expect(leaveResults()).toBe(false);
});

it('otra pantalla encima o la app atrás: espera', async () => {
  mockFocused = false;
  await show();
  await wait(5000);
  mockFocused = true;
  mockActive = false;
  await screen.rerender(ui());
  await wait(5000);
  expect(mockRequest).not.toHaveBeenCalled();
  mockActive = true;
  await act(async () => mockWake());
  await wait(2100);
  expect(mockRequest).toHaveBeenCalledTimes(1);
});

it('TestFlight no gasta el intento', async () => {
  mockAvailable.mockResolvedValue(false);
  await show();
  await wait(5000);
  expect(mockRequest).not.toHaveBeenCalled();
  expect(asks()).toEqual([]);
});

it('si falla el almacenamiento, no se pide', async () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  mockBroken = true;
  await show();
  await wait(5000);
  expect(mockRequest).not.toHaveBeenCalled();
  expect(warn).toHaveBeenCalled();
});

describe('quien ya lo vio en la 1.0.1', () => {
  const asked = async (old: string, days: number) => {
    jest.setSystemTime(START + days * DAY_MS);
    __resetPromptGate();
    mockRequest.mockClear();
    if (!mockStore.has(KEY)) mockStore.set(OLD, old);
    await show();
    await wait(2100);
    await screen.unmount();
    return mockRequest.mock.calls.length;
  };

  it('con la fecha sana: 30 días desde esa fecha', async () => {
    const old = new Date(START - 10 * DAY_MS).toISOString();
    expect(await asked(old, 0)).toBe(0);
    expect(await asked(old, 19)).toBe(0);
    expect(await asked(old, 20)).toBe(1);
    expect(mockTrack).toHaveBeenCalledWith('store_review_requested', {
      moment: 'ranked_win',
      times: 2,
    });
  });

  it('con la fecha rota: 30 días desde hoy, sin correrse', async () => {
    expect(await asked('x', 0)).toBe(0);
    expect(await asked('x', 15)).toBe(0);
    expect(await asked('x', 31)).toBe(1);
  });

  it('con lo nuevo ilegible, también desde hoy', async () => {
    mockStore.set(KEY, '{roto');
    expect(await asked('', 0)).toBe(0);
    expect(asks()).toHaveLength(1);
  });
});

it('con otro cartel en los últimos 60 segundos espera al próximo buen momento', async () => {
  claimPrompt('push-offer');
  releasePrompt('push-offer');
  await wait(50_000);
  await show();
  await wait(20_000);
  expect(mockRequest).not.toHaveBeenCalled();
  expect(asks()).toEqual([]);
  await screen.unmount();
  await show();
  await wait(2100);
  expect(mockRequest).toHaveBeenCalledTimes(1);
});

it('y si se pidió, los demás esperan 60 segundos', async () => {
  await show();
  await wait(2100);
  expect(claimPrompt('streak-widget')).toBe(false);
  await wait(60_000);
  expect(claimPrompt('streak-widget')).toBe(true);
});

it('Android mide cuánto tardó en volver; iPhone no', async () => {
  const os = Platform.OS;
  Platform.OS = 'android';
  mockRequest.mockImplementation(() => new Promise((done) => setTimeout(done, 1700)));
  await show();
  await wait(4000);
  Platform.OS = os;
  expect(mockTrack).toHaveBeenCalledWith('store_review_returned', { ms: 1700 });
});
