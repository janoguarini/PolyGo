import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { lessonOutbox } from '@/features/learning/lessonOutbox';
import { LessonOutboxReplay } from '@/features/learning/LessonOutboxReplay';
import { __setInterfaceLanguageForTests } from '@/i18n';

import { useEnergy } from '../api';
import { EnergyPanel } from '../components/Energy';
import { NoEnergyState } from '../components/NoEnergyState';
import { __resetUnconfirmed } from '../unconfirmed';

/**
 * Una lección pendiente por falta de energía y la pantalla «sin energía» o el panel de Aprender abiertos,
 * con todo de verdad (cola, reenvío, energía y botón) menos el servidor y el video.
 */

const mockServer = {
  energy: 0,
  saved: [] as string[],
  charges: 0,
  /** Lo que falta para la próxima. */
  next: 3_600_000,
  gift: false,
};
const mockAds = { on: true, outcome: 'watched' };
let mockFocused = true;
let mockVariant = 'control';

jest.mock('@/lib/secureStorage', () => {
  const m = new Map<string, string>();
  const store = {
    getItem: async (k: string) => m.get(k) ?? null,
    setItem: async (k: string, v: string) => void m.set(k, v),
    removeItem: async (k: string) => void m.delete(k),
  };
  return { deviceStorage: store, sessionStorage: store, mockMemory: m };
});
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('expo-haptics', () => ({
  notificationAsync: jest.fn(),
  NotificationFeedbackType: { Success: 'success' },
}));
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), dismissTo: jest.fn() },
  useIsFocused: () => mockFocused,
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({
    rpc: async () => ({
      data: {
        plus: false,
        plus_expires_at: null,
        energy: mockServer.energy,
        max: 5,
        regen_seconds: 10_800,
        lesson_cost: 1,
        next_unit_at: new Date(Date.now() + mockServer.next).toISOString(),
        full_at: null,
        server_now: new Date().toISOString(),
      },
      error: null,
    }),
  }),
}));
jest.mock('@/features/learning/api', () => {
  const actual = jest.requireActual('@/features/learning/api');
  return {
    ...actual,
    submitLearningSession: async (i: { sessionId: string }) => {
      if (mockServer.energy < 1) throw new actual.LearningSessionHttpError('no_energy');
      mockServer.energy--;
      mockServer.charges++;
      mockServer.saved.push(i.sessionId);
      return { session_id: i.sessionId, duplicate: false, achievements_unlocked: [] };
    },
  };
});
jest.mock('@/features/coach/coachFinish', () => ({
  coachOutbox: { replay: async () => 0 },
  sendCoachFinish: jest.fn(),
}));
jest.mock('@/features/ads', () => ({
  adsEnabled: true,
  adsCanServe: () => true,
  useAdsState: () => mockAds.on,
  rewardedEnergyAd: {
    preload: jest.fn(),
    show: async () => ({ outcome: mockAds.outcome }),
    lastError: null,
    failedInARow: 2,
  },
}));
jest.mock('../adEnergy', () => ({
  CLAIM_RETRY_MS: 0,
  startAdWatch: async () => 'ticket',
  claimAdEnergy: async () => {
    mockServer.energy++;
    return 'granted';
  },
  adGiftAfterFailure: async () => {
    mockServer.energy++;
    return 'granted';
  },
}));
jest.mock('../purchases', () => ({
  storeSupported: () => false,
  plusOfferQuery: () => ({ queryKey: ['offer'], queryFn: async () => null }),
}));
jest.mock('@/features/experiments', () => ({
  EXPERIMENTS: { noEnergyPlus: 'x' },
  useForced: () => ({}),
  useExperiment: () => ({ variant: mockVariant, forced: mockVariant === 'test', settled: true }),
}));

let qc: QueryClient;
let view: Awaited<ReturnType<typeof render>>;
const settle = (ms = 0) => act(() => jest.advanceTimersByTimeAsync(ms));
const NoEnergy = () => {
  const energy = useEnergy().view;
  return energy ? <NoEnergyState view={energy} source="lesson" /> : null;
};
const app = (ui: ReactElement | null) => (
  <QueryClientProvider client={qc}>
    <LessonOutboxReplay />
    {ui}
  </QueryClientProvider>
);
/** `pending` lecciones terminadas que el servidor ya rechazó por falta de energía. */
async function start(ui: ReactElement | null, pending = 1) {
  for (let i = 1; i <= pending; i++) {
    const sessionId = `s${i}`;
    await lessonOutbox.put('u1', {
      kind: 'lesson',
      sessionId,
      lessonId: `l${i}`,
      attempts: [],
      startedAt: new Date(Date.now() - (30 - i * 10) * 60_000),
    });
    lessonOutbox.release(sessionId);
  }
  view = await render(app(ui));
  await settle(100);
}
const watchVideo = async () => {
  await fireEvent.press(screen.getByText(WATCH));
  await settle(1_000);
};

const WATCH = 'Ver video · +1 de energía';
const SAVED = 'Tu lección quedó guardada';
const ANOTHER = 'Mira otro video para seguir';
const PLUS_ONE = '¡+1 de energía!';
const NOTICE = /vuelve a abrir PolyGo antes de las/;

beforeEach(() => {
  jest.useFakeTimers({ now: Date.parse('2026-12-31T12:00:00Z') });
  __setInterfaceLanguageForTests('es');
  __resetUnconfirmed();
  jest.requireMock('@/lib/secureStorage').mockMemory.clear();
  Object.assign(mockServer, { energy: 0, saved: [], charges: 0, next: 3_600_000 });
  Object.assign(mockAds, { on: true, outcome: 'watched' });
  mockFocused = true;
  mockVariant = 'control';
  qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
});
afterEach(async () => {
  await view.unmount();
  qc.clear();
  jest.useRealTimers();
});

describe.each([
  ['«sin energía» desde el camino', <NoEnergy key="a" />, 'control'],
  ['«sin energía», prueba B', <NoEnergy key="b" />, 'test'],
  ['panel de Aprender', <EnergyPanel key="c" />, 'control'],
])('%s', (_name, ui, variant) => {
  beforeEach(() => {
    mockVariant = variant;
  });

  it('el video guarda la pendiente, lo confirma y ofrece otro; el segundo ya es para seguir', async () => {
    await start(ui);
    expect(screen.getAllByText(NOTICE)).toHaveLength(1);
    await watchVideo();
    expect(mockServer).toMatchObject({ saved: ['s1'], charges: 1, energy: 0 });
    expect(screen.getAllByText(SAVED)).toHaveLength(1);
    expect(screen.getByText(ANOTHER)).toBeTruthy();
    expect(screen.queryByText(PLUS_ONE)).toBeNull();
    expect(screen.queryByText(NOTICE)).toBeNull();
    // Queda a la vista, aunque la energía se vuelva a leer.
    await settle(11 * 60_000);
    expect(screen.getByText(SAVED)).toBeTruthy();
    await watchVideo();
    expect(screen.queryByText(SAVED)).toBeNull();
    expect(screen.getByText(PLUS_ONE)).toBeTruthy();
    expect(mockServer).toMatchObject({ charges: 1, energy: 1 });
  });

  it('«+1» no aparece ni un momento si la energía es para la pendiente', async () => {
    await start(ui);
    await fireEvent.press(screen.getByText(WATCH));
    for (let i = 0; i < 20; i++) {
      expect(screen.queryByText(PLUS_ONE)).toBeNull();
      await settle(1);
    }
    expect(screen.getByText(SAVED)).toBeTruthy();
  });

  it('dos pendientes: confirma la que se guardó y sigue avisando de la otra', async () => {
    await start(ui, 2);
    await watchVideo();
    expect(mockServer.saved).toEqual(['s1']);
    expect(screen.getAllByText(SAVED)).toHaveLength(1);
    expect(screen.getAllByText(NOTICE)).toHaveLength(1);
    await watchVideo();
    expect(mockServer.saved).toEqual(['s1', 's2']);
    expect(screen.getAllByText(SAVED)).toHaveLength(1);
    expect(screen.queryByText(NOTICE)).toBeNull();
  });

  it('sin videos: sólo la confirmación cuando la guarda la recarga', async () => {
    mockAds.on = false;
    mockServer.next = 10 * 60_000;
    await start(ui);
    expect(screen.getByText(NOTICE)).toBeTruthy();
    mockServer.energy = 1;
    await settle(11 * 60_000);
    expect(mockServer.saved).toEqual(['s1']);
    expect(screen.getByText(SAVED)).toBeTruthy();
    expect(screen.queryByText(ANOTHER)).toBeNull();
  });

  it('el regalo también', async () => {
    mockAds.outcome = 'not_ready';
    await start(ui);
    await watchVideo();
    expect(mockServer.saved).toEqual(['s1']);
    expect(screen.getByText(SAVED)).toBeTruthy();
    expect(screen.queryByText(/va por nuestra cuenta/)).toBeNull();
  });

  it('sin nada pendiente, como siempre', async () => {
    await start(ui, 0);
    expect(screen.queryByText(NOTICE)).toBeNull();
    await watchVideo();
    expect(screen.getByText(PLUS_ONE)).toBeTruthy();
    expect(screen.queryByText(SAVED)).toBeNull();
  });
});

it('Aprender debajo de otra pantalla no repite la confirmación al volver', async () => {
  mockFocused = false;
  await start(<EnergyPanel />);
  mockServer.energy = 1;
  await act(() => qc.invalidateQueries({ queryKey: ['learning', 'energy'] }));
  await settle(1_000);
  expect(mockServer.saved).toEqual(['s1']);
  mockFocused = true;
  await view.rerender(app(<EnergyPanel />));
  await settle();
  expect(screen.queryByText(SAVED)).toBeNull();
});
