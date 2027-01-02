import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Linking, Platform, View } from 'react-native';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { openStoreReview, reviewUrls } from '../openStore';
import { ReviewCard } from '../ReviewCard';
import { DAY_MS } from '../rules';

const mockStore = new Map<string, string>();
const mockTrack = jest.fn();
const mockRequest = jest.fn();
let mockLessons = 3;
let mockBroken = false;
jest.mock('expo-store-review', () => ({
  isAvailableAsync: () => mockRequest(),
  requestReview: () => mockRequest(),
}));
jest.mock('expo-router', () => ({
  useFocusEffect: (fn: () => void) => jest.requireActual('react').useEffect(fn, [fn]),
}));
jest.mock('expo-constants', () => ({
  __esModule: true,
  default: {
    expoConfig: {
      ios: { appStoreUrl: 'https://apps.apple.com/app/id1' },
      android: { package: 'com.x' },
    },
  },
}));
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => {
      if (mockBroken) throw new Error('llavero');
      return mockStore.get(k) ?? null;
    },
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
  },
}));
jest.mock('@/features/auth/AuthProvider', () => ({ useAuth: () => ({ session: {} }) }));
jest.mock('@/features/learning/hooks', () => ({
  useLearningSummary: () => ({ data: { lessons_completed: mockLessons } }),
}));
jest.mock('@/features/profile/hooks', () => ({ useMyRankedGamesPlayed: () => ({ data: 0 }) }));
/** Dónde quedó la tarjeta en la pantalla (1334 de alto en Jest); negativo = no se ve. */
let mockY = -1;
Object.assign((View as unknown as { prototype: object }).prototype, {
  measureInWindow: (cb: (...n: number[]) => void) => cb(0, mockY, 350, 148),
});

const START = new Date(2027, 5, 1, 12).getTime();
const open = jest.spyOn(Linking, 'openURL');
const wait = (ms: number) => act(async () => jest.advanceTimersByTimeAsync(ms));
const saved = () => JSON.parse(mockStore.get('polygo.storeReview.history') ?? 'null');
const card = () => screen.queryByRole('button', { name: 'Califica PolyGo' });
const on = async (day: number) => {
  jest.setSystemTime(START + day * DAY_MS);
  await render(<ReviewCard />);
  await wait(1000);
};
const events = () => mockTrack.mock.calls.map(([name]) => name);

beforeEach(() => {
  jest.clearAllMocks();
  jest.useFakeTimers({ now: START });
  __setInterfaceLanguageForTests('es');
  mockStore.clear();
  mockY = -1;
  mockLessons = 3;
  mockBroken = false;
  mockY = 300;
  open.mockResolvedValue(true as never);
});
afterEach(() => jest.useRealTimers());

it('desde 3 actividades; si no se puede leer lo guardado, no', async () => {
  mockLessons = 2;
  await on(0);
  expect(card()).toBeNull();
  await screen.unmount();
  mockLessons = 3;
  mockBroken = true;
  await on(0);
  expect(card()).toBeNull();
});

it('al tocarla abre la tienda, nunca el cuadro, y no vuelve', async () => {
  await on(0);
  expect(card()!.props.accessibilityHint).toBe('Abre la tienda');
  await fireEvent.press(card()!);
  await wait(10);
  expect(open).toHaveBeenCalledWith('https://apps.apple.com/app/id1?action=write-review');
  expect(mockRequest).not.toHaveBeenCalled();
  expect(events()).toContain('store_review_store_opened');
  expect(card()).toBeNull();
  await screen.unmount();
  await on(400);
  expect(card()).toBeNull();
});

it('si la tienda no abrió, sigue ahí', async () => {
  open.mockRejectedValue(new Error('no'));
  await on(0);
  await fireEvent.press(card()!);
  await wait(10);
  expect(card()).toBeTruthy();
  expect(events()).not.toContain('store_review_store_opened');
  expect(saved()?.storeAt ?? null).toBeNull();
});

it('cerrada: vuelve a los 30 días', async () => {
  await on(0);
  await fireEvent.press(screen.getByRole('button', { name: 'Cerrar' }));
  await wait(10);
  expect(card()).toBeNull();
  expect(events()).toContain('store_review_card_dismissed');
  await screen.unmount();
  await on(29);
  expect(card()).toBeNull();
  await screen.unmount();
  await on(30.1);
  expect(card()).toBeTruthy();
});

it('cuenta como vista sólo a la vista, una vez por día; a los 3 días se va 30', async () => {
  mockY = 1300; // más abajo de la pantalla
  await on(0);
  expect(events()).toEqual([]);
  mockY = 300;
  await wait(1000);
  await wait(5000);
  await screen.unmount();
  await on(0);
  expect(events()).toEqual(['store_review_card_shown']);
  await screen.unmount();
  for (const [day, seen] of [
    [2, true],
    [5, true],
    [6, false],
    [34, false],
    [35.1, true],
  ] as const) {
    await on(day);
    expect(card() !== null).toBe(seen);
    await screen.unmount();
  }
  expect(events()).toHaveLength(4);
});

it('en cada plataforma, su enlace; en Android, si Play no abre, la ficha', async () => {
  expect(reviewUrls('ios', {})).toEqual([]);
  expect(reviewUrls('web', {})).toEqual([]);
  const os = Platform.OS;
  Platform.OS = 'android';
  open.mockRejectedValueOnce(new Error('sin Play'));
  expect(await openStoreReview('settings')).toBe(true);
  Platform.OS = os;
  expect(open.mock.calls).toEqual([
    ['market://details?id=com.x&showAllReviews=true'],
    ['https://play.google.com/store/apps/details?id=com.x'],
  ]);
  expect(mockTrack).toHaveBeenCalledWith('store_review_store_opened', { from: 'settings' });
  expect(saved().storeAt).toBe(START);
});
