import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import * as Notifications from 'expo-notifications';

import { __setInterfaceLanguageForTests } from '@/i18n';
import { claimPrompt, releasePrompt } from '@/lib/promptGate';

import { PushOfferPrompt } from '../PushOfferPrompt';
import { OFFER_AGAIN_MS, shouldOfferPush } from '../pushOffer';

const mockStore = new Map<string, string>();
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockStore.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
    removeItem: async (k: string) => void mockStore.delete(k),
  },
}));
jest.mock('expo-notifications', () => ({
  AndroidImportance: { DEFAULT: 3, HIGH: 4 },
  getPermissionsAsync: jest.fn(),
}));
let mockSegment = '(tabs)';
jest.mock('expo-router', () => ({ useSegments: () => [mockSegment] }));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
const mockRegister = jest.fn().mockResolvedValue(undefined);
jest.mock('@/features/friends/push', () => ({
  registerForPush: (...a: unknown[]) => mockRegister(...a),
}));
jest.mock('../hooks', () => ({ permissionKey: ['reminders', 'permission'] }));
const mockRequest = jest.fn();
jest.mock('../notifications', () => ({
  remindersSupported: true,
  requestReminderPermission: () => mockRequest(),
}));

const TITLE = '¿Te avisamos para que no pierdas tu racha?';
const ASKED = 'polygo.push-permission-asked';
const practiced = (at = Date.now()) => mockStore.set('polygo.practice-times', JSON.stringify([at]));

async function show(enabled = true) {
  const client = new QueryClient();
  await render(
    <QueryClientProvider client={client}>
      <PushOfferPrompt enabled={enabled} />
    </QueryClientProvider>,
  );
  await act(async () => {
    await jest.advanceTimersByTimeAsync(1500);
  });
}

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  mockStore.clear();
  mockSegment = '(tabs)';
  __setInterfaceLanguageForTests('es');
  (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
    granted: false,
    canAskAgain: true,
  });
  mockRequest.mockResolvedValue('granted');
});
afterEach(() => jest.useRealTimers());

describe('shouldOfferPush', () => {
  const now = 1_800_000_000_000;
  const base = { asked: false, history: { times: 0, lastAt: 0 }, practiceTimes: [now - 1], now };

  it('sólo después de practicar, y nunca si ya se pidió', () => {
    expect(shouldOfferPush(base)).toBe(true);
    expect(shouldOfferPush({ ...base, practiceTimes: [] })).toBe(false);
    expect(shouldOfferPush({ ...base, asked: true })).toBe(false);
  });

  it('tras «Ahora no»: una vez más, a los 3 días y con una práctica nueva', () => {
    const lastAt = now - OFFER_AGAIN_MS;
    expect(shouldOfferPush({ ...base, history: { times: 1, lastAt } })).toBe(true);
    expect(shouldOfferPush({ ...base, history: { times: 1, lastAt: lastAt + 1 } })).toBe(false);
    expect(
      shouldOfferPush({ ...base, history: { times: 1, lastAt }, practiceTimes: [lastAt - 1] }),
    ).toBe(false);
    expect(shouldOfferPush({ ...base, history: { times: 2, lastAt } })).toBe(false);
  });
});

describe('PushOfferPrompt', () => {
  it('sin prácticas, con el tutorial abierto o fuera de las pestañas no aparece', async () => {
    await show();
    expect(screen.queryByText(TITLE)).toBeNull();
    practiced();
    await show(false);
    expect(screen.queryByText(TITLE)).toBeNull();
    mockSegment = 'lesson';
    await show();
    expect(screen.queryByText(TITLE)).toBeNull();
    expect(mockRequest).not.toHaveBeenCalled();
  });

  it('«Sí» pide el permiso del sistema y registra el teléfono', async () => {
    practiced();
    await show();
    expect(screen.getByText(TITLE)).toBeTruthy();
    expect(mockRequest).not.toHaveBeenCalled();
    await act(async () => {
      await fireEvent.press(screen.getByText('Sí, avísenme'));
      await jest.advanceTimersByTimeAsync(10);
    });
    expect(mockRequest).toHaveBeenCalledTimes(1);
    expect(mockTrack).toHaveBeenCalledWith('push_permission', {
      result: 'granted',
      source: 'prompt',
    });
    expect(mockRegister).toHaveBeenCalledWith({ ask: false });
    expect(mockStore.get(ASKED)).toBe('1');
  });

  it('«Ahora no» no gasta el permiso del sistema', async () => {
    practiced();
    await show();
    await fireEvent.press(screen.getByText('Ahora no'));
    expect(mockRequest).not.toHaveBeenCalled();
    expect(mockStore.has(ASKED)).toBe(false);
    expect(JSON.parse(mockStore.get('polygo.push-offer')!).times).toBe(1);
    expect(screen.queryByText(TITLE)).toBeNull();
  });

  it('con otro aviso abierto espera, sin gastar el ofrecimiento', async () => {
    practiced();
    claimPrompt('otro');
    await show();
    releasePrompt('otro');
    expect(screen.queryByText(TITLE)).toBeNull();
    expect(mockStore.has('polygo.push-offer')).toBe(false);
  });
});
