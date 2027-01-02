import {
  focusManager,
  onlineManager,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AppState } from 'react-native';

import type { EnergySnapshot } from '@shared/energy';

import { __resetUnconfirmed } from '@/features/plus/unconfirmed';
import { __resetWarmLessons, WarmLesson } from '@/features/learning/lessonWarmup';
import { lessonOutbox } from '@/features/learning/lessonOutbox';
import { LessonOutboxReplay } from '@/features/learning/LessonOutboxReplay';
import { __setInterfaceLanguageForTests } from '@/i18n';

import LessonScreen from '../lesson/[id]';

/**
 * Terminar una lección y seguir con la próxima, con todo de verdad menos el servidor: la cola del
 * teléfono, la energía, la precarga y la pantalla. El servidor de mentira cobra, desbloquea y rechaza con
 * los mismos códigos y en el mismo orden que submit_learning_session.
 */

const mockTrack = jest.fn();
const mockRouter = { back: jest.fn(), replace: jest.fn(), dismissTo: jest.fn(), push: jest.fn() };
let mockParams: { id: string; from?: string };

const LESSONS = ['l1', 'l2', 'l3'];
const mockServer = {
  energy: 5,
  plus: false,
  done: new Set<string>(),
  saved: new Set<string>(),
  /** Lecciones guardadas hoy, también las repetidas. */
  today: new Set<string>(),
  charges: 0,
  starts: [] as string[],
  locked: 0,
  submits: 0,
  /** Lo próximo que hace el guardado: esperar, cortar la red o fallar. */
  gate: null as Promise<void> | null,
  fail: null as Error | null,
  /** Cofres de estrellas: null, sin la migración; si no, las estrellas que ya tenía y los abiertos. */
  stars: null as null | { base: number; opened: number[]; fail?: boolean },
  now: 0,
};
const mockUnlocked = (id: string) =>
  mockServer.done.has(id) || id === 'l1' || mockServer.done.has(LESSONS[LESSONS.indexOf(id) - 1]!);

jest.mock('expo-router', () => ({
  router: {
    back: () => mockRouter.back(),
    push: (x: unknown) => mockRouter.push(x),
    replace: (x: unknown) => mockRouter.replace(x),
    dismissTo: (x: unknown) => mockRouter.dismissTo(x),
  },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/lib/secureStorage', () => {
  const m = new Map<string, string>();
  const store = {
    getItem: async (k: string) => m.get(k) ?? null,
    setItem: async (k: string, v: string) => void m.set(k, v),
    removeItem: async (k: string) => void m.delete(k),
  };
  return { deviceStorage: store, sessionStorage: store, mockMemory: m };
});
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('@/lib/metaEvents', () => ({ metaFirstLesson: jest.fn() }));
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({
    rpc: async (fn: string, args?: { p_stars: number }) => {
      if (fn.endsWith('_star_chest') || fn === 'get_star_chests') {
        if (!mockServer.stars) return { data: null, error: { code: 'PGRST202', message: '' } };
        const { base, opened } = mockServer.stars;
        const total = base + 3 * mockServer.done.size;
        if (args) {
          if (mockServer.stars.fail)
            return { data: null, error: { code: '500', message: 'sin conexión' } };
          opened.push(args.p_stars);
          return {
            data: { stars: args.p_stars, polys: 50, balance: 150, duplicate: false },
            error: null,
          };
        }
        const ready = [10, 25, 50, 100]
          .filter((n) => n <= total && !opened.includes(n))
          .map((stars) => ({ stars, polys: 50 }));
        const next = { stars: 100, polys: 50 };
        return { data: { enabled: true, total, opened: [...opened], ready, next }, error: null };
      }
      const { plus, energy, now } = mockServer;
      const at = (ms: number) => new Date(now + ms).toISOString();
      const data: EnergySnapshot = {
        plus,
        plus_expires_at: null,
        energy,
        max: 5,
        regen_seconds: 10_800,
        lesson_cost: 1,
        next_unit_at: plus || energy >= 5 ? null : at(3_600_000),
        full_at: plus || energy >= 5 ? null : at(3_600_000 + (4 - energy) * 10_800_000),
        server_now: at(0),
      };
      return { data, error: null };
    },
  }),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({
    data: { profile: { target_language: 'en', active_course: 'en-from-es' } },
  }),
}));
jest.mock('@shared/courses', () => ({
  ...jest.requireActual('@shared/courses'),
  activeCourseOf: () => ({ code: 'en-from-es', target: 'en' }),
}));
jest.mock('@/features/learning/api', () => {
  const actual = jest.requireActual('@/features/learning/api');
  const refuse = (code: string) => new actual.LearningSessionHttpError(code);
  return {
    ...actual,
    fetchCurriculum: async () => [
      {
        id: 'u1',
        level: 'A1',
        position: 1,
        lessons: ['l1', 'l2', 'l3'].map((id, i) => ({ id, unitId: 'u1', position: i })),
      },
    ],
    fetchLessonProgress: async () =>
      [...mockServer.done].map((lessonId) => ({ lessonId, timesCompleted: 1, bestAccuracy: 1 })),
    fetchLessonsDoneOn: async () => [...mockServer.today],
    fetchLessonContent: async (id: string) => ({
      lesson: { id, title: `Lección ${id}`, takeaways: [] },
      exercises: [],
      words: {},
    }),
    fetchSeenWordIds: async () => [],
    startLessonPresentation: async (_s: string, id: string) => {
      mockServer.starts.push(id);
      if (!mockUnlocked(id)) {
        mockServer.locked++;
        throw refuse('lesson_locked');
      }
      return [];
    },
    submitLearningSession: async (i: { sessionId: string; lessonId: string; startedAt: Date }) => {
      mockServer.submits++;
      if (mockServer.gate) await mockServer.gate;
      if (mockServer.fail) throw mockServer.fail;
      if (mockServer.saved.has(i.sessionId)) return { session_id: i.sessionId, duplicate: true };
      if (i.startedAt.getTime() < mockServer.now - 3 * 3600_000) throw refuse('invalid_started_at');
      if (!mockUnlocked(i.lessonId)) throw refuse('lesson_locked');
      if (!mockServer.plus) {
        if (mockServer.energy < 1) throw refuse('no_energy');
        mockServer.energy--;
        mockServer.charges++;
      }
      mockServer.saved.add(i.sessionId);
      mockServer.done.add(i.lessonId);
      mockServer.today.add(i.lessonId);
      return { session_id: i.sessionId, duplicate: false, achievements_unlocked: [] };
    },
  };
});
jest.mock('@/features/learning/presentation', () => ({
  matchPresentations: (p: unknown, c: unknown) =>
    p && c ? { byExercise: new Map(), shownOptions: {} } : null,
  toGradedAttempts: () => [],
}));
let mockAccuracy = 1;
jest.mock('@/features/learning/player', () => ({
  sessionStats: () => ({ accuracy: mockAccuracy, firstTryCorrect: 3, total: 3, mistakes: [] }),
}));
jest.mock('@/features/learning/components/SessionPlayer', () => {
  const RN = jest.requireActual('react-native');
  return {
    SessionPlayer: ({ onFinished }: { onFinished: (s: unknown) => void }) => (
      <RN.Pressable onPress={() => onFinished({ attempts: [] })}>
        <RN.Text>JUGANDO</RN.Text>
      </RN.Pressable>
    ),
  };
});
jest.mock('@/features/learning/components/SessionResults', () => {
  const RN = jest.requireActual('react-native');
  return {
    SessionResults: (p: {
      saved: boolean;
      saveProblem: { title: string; retryLabel?: string } | null;
      primaryLabel: string;
      onPrimary: () => void;
      onRetrySave: () => void;
      stars?: React.ReactNode;
      notice?: React.ReactNode;
    }) => (
      <RN.View>
        <RN.Text>{p.saved ? 'GUARDADA' : 'SIN GUARDAR'}</RN.Text>
        <RN.Text>{p.saveProblem?.title ?? 'sin problema'}</RN.Text>
        {p.stars}
        {p.notice}
        {p.saveProblem?.retryLabel ? (
          <RN.Pressable onPress={p.onRetrySave}>
            <RN.Text>{p.saveProblem.retryLabel}</RN.Text>
          </RN.Pressable>
        ) : null}
        <RN.Pressable onPress={p.onPrimary}>
          <RN.Text>{p.primaryLabel}</RN.Text>
        </RN.Pressable>
      </RN.View>
    ),
  };
});
jest.mock('@/features/plus/components/NoEnergyState', () => {
  const RN = jest.requireActual('react-native');
  return { NoEnergyState: () => <RN.Text>SIN ENERGÍA</RN.Text> };
});
jest.mock('@/features/coach/coachFinish', () => ({
  coachOutbox: { replay: async () => 0 },
  sendCoachFinish: jest.fn(),
}));
const mockCoachNotice = jest.fn();
jest.mock('@/features/coach/plan/LessonCoachNotice', () => ({
  useLessonCoachNotice: (on: boolean) => (mockCoachNotice(on), null),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/features/coach/plan/SimulationFrame', () => ({
  SimulationFrame: ({ children }: { children: React.ReactNode }) => children,
}));
const mockAd = jest.fn();
jest.mock('@/features/ads', () => ({
  withPacedAd: (fn: () => void) => () => {
    mockAd();
    fn();
  },
}));
jest.mock('@/features/ads/AdActivity', () => ({ AdActivityRecorder: () => null }));
const mockAffordable = jest.fn();
jest.mock('@/features/cosmetics/affordable', () => ({
  useAffordableNotice: (on: boolean) => (mockAffordable(on), null),
  useTopAffordable: () => null,
}));
jest.mock('@/features/cosmetics/AffordableNotice', () => ({ AffordableNotice: () => null }));
jest.mock('@/features/learning/components/WritingPracticeCard', () => ({
  WritingPracticeCard: () => null,
}));
jest.mock('@/features/learning/listeningPause', () => ({ loadListeningPause: jest.fn() }));
jest.mock('@/features/learning/speakingPause', () => ({ loadSpeakingPause: jest.fn() }));
jest.mock('@/features/learning/SessionLanguageProvider', () => ({
  SessionLanguageProvider: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock('@/features/learning/useCelebrationGate', () => ({
  useCelebrationGate: () => ({ guard: (action: () => void) => action }),
}));
jest.mock('@/features/reminders/practiceLog', () => ({ recordPractice: jest.fn() }));
jest.mock('@/features/polys/instantLessonPolys', () => ({ grantLessonPolysInstantly: () => 0 }));
jest.mock('@/features/xp/api', () => ({ useXp: () => ({ data: undefined }) }));
jest.mock('@/features/xp/XpRewardCard', () => ({ XpRewardCard: () => null }));
let mockMoment: string | null = null;
jest.mock('@/features/storeReview/ReviewArea', () => ({
  ReviewArea: (p: { moment: string | null; children: React.ReactNode }) => {
    mockMoment = p.moment;
    return p.children;
  },
}));
let mockLevelUp = false;
jest.mock('@/features/xp/useLevelUpGate', () => ({
  useLevelUpGate: () => ({
    expected: mockLevelUp,
    waiting: false,
    screen: null,
    guard: () => () => {},
  }),
}));

let qc: QueryClient;
/** Lo que está debajo (Aprender y el reenvío) y la lección, como en la app. */
function App({ learn }: { learn?: string }) {
  return (
    <QueryClientProvider client={qc}>
      <LessonOutboxReplay />
      {learn ? <WarmLesson lessonId={learn} /> : null}
      <LessonScreen key={mockParams.id} />
    </QueryClientProvider>
  );
}
const settle = (ms = 0) => act(() => jest.advanceTimersByTimeAsync(ms));
let view: Awaited<ReturnType<typeof render>>;
async function open(id: string, learn?: string) {
  mockParams = { id };
  view = await render(<App learn={learn} />);
  await settle();
  await settle();
}
const press = async (label: string) => {
  await fireEvent.press(screen.getByText(label));
  await settle();
  await settle();
};
/** Lo que hace el router: abre la pantalla nueva con esos parámetros. */
async function follow() {
  const call = mockRouter.replace.mock.calls.at(-1) as [{ params: typeof mockParams }];
  mockParams = call[0].params;
  await view.rerender(<App />);
  await settle();
  await settle();
}
const events = (name: string) =>
  mockTrack.mock.calls.filter(([e]) => e === name).map(([, p]) => p as object);
const deferred = () => {
  let done!: () => void;
  const promise = new Promise<void>((r) => (done = r));
  return { promise, done };
};
const network = () => new TypeError('Network request failed');
let foreground: (s: string) => void = () => {};

beforeEach(() => {
  jest.useFakeTimers({ now: Date.parse('2026-12-30T12:00:00Z') });
  __setInterfaceLanguageForTests('es');
  __resetUnconfirmed();
  __resetWarmLessons();
  jest.requireMock('@/lib/secureStorage').mockMemory.clear();
  mockTrack.mockClear();
  Object.values(mockRouter).forEach((f) => f.mockClear());
  Object.assign(mockServer, {
    energy: 5,
    plus: false,
    done: new Set(),
    saved: new Set(),
    today: new Set(),
    charges: 0,
    starts: [],
    locked: 0,
    submits: 0,
    gate: null,
    fail: null,
    stars: null,
  });
  mockLevelUp = false;
  mockAccuracy = 1;
  mockMoment = null;
  [mockAd, mockAffordable, mockCoachNotice].forEach((f) => f.mockClear());
  Object.defineProperty(mockServer, 'now', { get: () => Date.now(), configurable: true });
  jest.spyOn(AppState, 'addEventListener').mockImplementation((_e, fn) => {
    foreground = fn as (s: string) => void;
    return { remove: () => {} } as never;
  });
  qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  onlineManager.setOnline(true);
  focusManager.setFocused(true);
});
afterEach(async () => {
  await view.unmount();
  qc.clear();
  onlineManager.setOnline(true);
  jest.useRealTimers();
  jest.restoreAllMocks();
});

it('la presentación de la próxima se pide recién con el guardado confirmado, nunca antes', async () => {
  const save = deferred();
  mockServer.gate = save.promise;
  await open('l1', 'l1');
  const before = mockServer.starts.length;
  await press('JUGANDO');
  await settle(5_000);
  expect(mockServer.starts.length).toBe(before);
  // El contenido sí se baja enseguida.
  expect(qc.getQueryData(['learning', 'lesson', 'l2'])).toBeTruthy();
  save.done();
  await settle(100);
  expect(screen.getByText('GUARDADA')).toBeTruthy();
  expect(mockServer.starts.slice(before)).toEqual(['l2']);
  await press('Siguiente lección');
  await follow();
  expect(screen.getByText('JUGANDO')).toBeTruthy();
  expect(mockServer.locked).toBe(0);
  expect(events('lesson_opened').at(-1)).toEqual({
    from: 'next',
    preloaded: true,
    ms: expect.any(Number),
  });
});

it('Siguiente al instante: espera el guardado con «Cargando» y arranca apenas se confirma', async () => {
  const save = deferred();
  mockServer.gate = save.promise;
  await open('l1');
  await press('JUGANDO');
  await press('Siguiente lección');
  await follow();
  await settle(2_000);
  expect(screen.getByText('Cargando lección…')).toBeTruthy();
  expect(mockServer.starts).toEqual(['l1']);
  save.done();
  await settle(100);
  expect(screen.getByText('JUGANDO')).toBeTruthy();
  expect(mockServer.locked).toBe(0);
  expect(events('lesson_opened').at(-1)).toMatchObject({ from: 'next', preloaded: false });
});

it('última energía: Siguiente al instante muestra «sin energía» antes de jugar', async () => {
  mockServer.energy = 1;
  const save = deferred();
  mockServer.gate = save.promise;
  await open('l1');
  await press('JUGANDO');
  await press('Siguiente lección');
  await follow();
  expect(screen.getByText('SIN ENERGÍA')).toBeTruthy();
  save.done();
  await settle(100);
  expect(screen.getByText('SIN ENERGÍA')).toBeTruthy();
  expect(mockServer.charges).toBe(1);
  // Con un video, sigue.
  mockServer.energy = 1;
  await act(() => qc.invalidateQueries({ queryKey: ['learning', 'energy'] }));
  await settle(100);
  expect(screen.getByText('JUGANDO')).toBeTruthy();
});

it('última energía sin red: tampoco deja jugar otra, y al volver la conexión se guarda una sola vez', async () => {
  mockServer.energy = 1;
  await open('l1');
  await act(() => onlineManager.setOnline(false));
  await press('JUGANDO');
  expect(screen.getByText('No se pudo guardar por la conexión')).toBeTruthy();
  await press('Siguiente lección');
  await follow();
  expect(screen.getByText('SIN ENERGÍA')).toBeTruthy();
  await act(() => onlineManager.setOnline(true));
  await settle(5_000);
  expect(mockServer.saved.size).toBe(1);
  expect(mockServer.charges).toBe(1);
});

it('sin red y con energía: la próxima lo dice, ofrece reintentar el guardado y arranca al volver', async () => {
  mockServer.fail = network();
  await open('l1');
  await press('JUGANDO');
  await press('Siguiente lección');
  await follow();
  await settle(60_000);
  expect(screen.getByText('Tu lección anterior no se pudo guardar por la conexión')).toBeTruthy();
  expect(screen.queryByText('No pudimos cargar la lección.')).toBeNull();
  expect(mockServer.starts).toEqual(['l1']);
  mockServer.fail = null;
  await press('Reintentar guardado');
  await settle(1_000);
  expect(screen.getByText('JUGANDO')).toBeTruthy();
  expect(mockServer.charges).toBe(1);
  expect(mockServer.locked).toBe(0);
});

it('falla y se recupera desde los resultados', async () => {
  mockServer.fail = network();
  await open('l1');
  await press('JUGANDO');
  await settle(60_000);
  expect(screen.getByText('No se pudo guardar por la conexión')).toBeTruthy();
  mockServer.fail = null;
  await press('Reintentar guardado');
  await settle(1_000);
  expect(screen.getByText('GUARDADA')).toBeTruthy();
  expect(screen.getByText('sin problema')).toBeTruthy();
  expect(mockServer.charges).toBe(1);
});

it('el servidor guardó pero la respuesta se perdió: el reenvío no la guarda ni la cobra otra vez', async () => {
  await open('l1');
  const lost = deferred();
  mockServer.gate = lost.promise;
  await press('JUGANDO');
  // La primera llega a la base; al teléfono le llega un corte.
  mockServer.gate = null;
  lost.done();
  await settle(100);
  expect(mockServer.charges).toBe(1);
  const { resendLessons } = jest.requireActual('@/features/learning/lessonSaves');
  await act(async () => {
    const sessionId = [...mockServer.saved][0]!;
    await lessonOutbox.put('u1', {
      sessionId,
      kind: 'lesson',
      lessonId: 'l1',
      startedAt: new Date(),
      attempts: [],
    });
    lessonOutbox.release(sessionId);
    await resendLessons(qc, 'u1');
  });
  await settle(100);
  expect(mockServer.submits).toBe(2);
  expect(mockServer.charges).toBe(1);
  expect(mockServer.saved.size).toBe(1);
});

describe('energía gastada en otro teléfono', () => {
  async function refused() {
    mockServer.energy = 1;
    await open('l1');
    mockServer.energy = 0;
    await press('JUGANDO');
    await settle(100);
  }

  it('se queda en el teléfono, lo explica y no ofrece la siguiente', async () => {
    await refused();
    expect(screen.getByText('Faltó energía para guardarla')).toBeTruthy();
    expect(screen.queryByText('Siguiente lección')).toBeNull();
    expect(events('lesson_save_rejected')).toEqual([{ code: 'no_energy', resend: false }]);
    await press('Conseguir energía');
    expect(screen.getByText('SIN ENERGÍA')).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it('el video le da energía: se guarda sola con ésa, una vez, y vuelve a los resultados', async () => {
    await refused();
    await press('Conseguir energía');
    mockServer.energy = 1;
    await act(() => qc.invalidateQueries({ queryKey: ['learning', 'energy'] }));
    await settle(1_000);
    expect(screen.getByText('GUARDADA')).toBeTruthy();
    expect(mockServer).toMatchObject({ charges: 1, energy: 0, locked: 0 });
    // La energía del video se fue en la que faltaba: la próxima no se abre hasta tener otra.
    await press('Siguiente lección');
    await follow();
    expect(screen.getByText('SIN ENERGÍA')).toBeTruthy();
  });

  it('con otra más vieja pendiente: el video guarda ésa y sigue ofreciendo otro para ésta', async () => {
    await lessonOutbox.put('u1', {
      sessionId: 'vieja',
      kind: 'lesson',
      lessonId: 'l1',
      startedAt: new Date(Date.now() - 20 * 60_000),
      attempts: [],
    });
    lessonOutbox.release('vieja');
    mockServer.energy = 2;
    mockServer.fail = network();
    await open('l1');
    mockServer.fail = null;
    mockServer.energy = 0;
    await press('JUGANDO');
    await act(async () => foreground('active'));
    await settle(100);
    await press('Conseguir energía');
    // Ni un momento se va de esta pantalla mientras se reenvían las dos.
    mockServer.energy = 1;
    await act(() => qc.invalidateQueries({ queryKey: ['learning', 'energy'] }));
    for (let i = 0; i < 20; i++) {
      expect(screen.getByText('SIN ENERGÍA')).toBeTruthy();
      await settle(1);
    }
    expect([...mockServer.saved]).toEqual(['vieja']);
    mockServer.energy = 1;
    await act(() => qc.invalidateQueries({ queryKey: ['learning', 'energy'] }));
    await settle(100);
    expect(screen.getByText('GUARDADA')).toBeTruthy();
    expect(mockServer.charges).toBe(2);
  });

  it('con Plus se guarda sola y no gasta', async () => {
    await refused();
    mockServer.plus = true;
    await act(() => qc.invalidateQueries({ queryKey: ['learning', 'energy'] }));
    await settle(1_000);
    expect(screen.getByText('GUARDADA')).toBeTruthy();
    expect(mockServer.charges).toBe(0);
  });

  it('la recarga la manda sola, sin volver a leer', async () => {
    await refused();
    mockServer.energy = 0;
    await settle(30 * 60_000);
    expect(mockServer.saved.size).toBe(0);
    mockServer.energy = 1;
    await settle(31 * 60_000);
    expect(mockServer.saved.size).toBe(1);
  });

  it('pasadas las 3 horas el servidor no la acepta: se descarta y devuelve la energía', async () => {
    await refused();
    mockServer.energy = 0;
    await settle(3 * 3600_000 + 60_000);
    mockServer.energy = 1;
    await settle(6 * 60_000);
    expect(mockServer.saved.size).toBe(0);
    expect(screen.getByText('Esta lección no se guardó')).toBeTruthy();
    expect(screen.getByText('Volver al camino')).toBeTruthy();
    expect(events('lesson_save_rejected').at(-1)).toEqual({
      code: 'invalid_started_at',
      resend: true,
    });
    expect(mockServer.charges).toBe(0);
  });

  it('sin energía nueva no la manda a ciegas', async () => {
    await refused();
    const sent = mockServer.submits;
    await settle(10 * 60_000);
    expect(mockServer.submits).toBe(sent);
  });
});

it('cerrar la app con una lección sin guardar: al abrir cuenta como gastada y se reenvía', async () => {
  mockServer.energy = 1;
  mockServer.fail = network();
  await open('l1');
  await press('JUGANDO');
  await settle(60_000);
  await view.unmount();
  __resetUnconfirmed();
  qc.clear();
  await open('l1');
  expect(screen.getByText('SIN ENERGÍA')).toBeTruthy();
  mockServer.fail = null;
  await act(async () => foreground('active'));
  await settle(1_000);
  expect(mockServer.charges).toBe(1);
});

it('dos lecciones seguidas y la última del nivel', async () => {
  await open('l1');
  for (const next of ['l2', 'l3']) {
    await press('JUGANDO');
    await settle(100);
    await press('Siguiente lección');
    await follow();
    expect(mockParams.id).toBe(next);
  }
  await press('JUGANDO');
  await settle(100);
  expect(screen.getByText('GUARDADA')).toBeTruthy();
  await press('Volver al camino');
  expect(mockRouter.dismissTo).toHaveBeenCalledWith('/');
  expect(mockServer).toMatchObject({ charges: 3, energy: 2, locked: 0 });
});

it('Plus: sigue sin descuentos', async () => {
  Object.assign(mockServer, { plus: true, energy: 0 });
  await open('l1');
  await press('JUGANDO');
  await press('Siguiente lección');
  await follow();
  await settle(100);
  expect(screen.getByText('JUGANDO')).toBeTruthy();
  expect(mockServer.charges).toBe(0);
});

it('repetir una vieja con el guardado lento: la que toca ya estaba desbloqueada y abre sin esperar', async () => {
  mockServer.done = new Set(['l1', 'l2']);
  const save = deferred();
  mockServer.gate = save.promise;
  await open('l1');
  await press('JUGANDO');
  await press('Siguiente lección');
  await follow();
  expect(mockParams.id).toBe('l3');
  expect(screen.getByText('JUGANDO')).toBeTruthy();
  expect(mockServer.locked).toBe(0);
  save.done();
  await settle(100);
});

it('rechazo definitivo con la próxima ya abierta: lo dice y no pide una bloqueada', async () => {
  const save = deferred();
  mockServer.gate = save.promise;
  await open('l1');
  await press('JUGANDO');
  await press('Siguiente lección');
  await follow();
  const { LearningSessionHttpError } = jest.requireMock('@/features/learning/api');
  mockServer.fail = new LearningSessionHttpError('incomplete_lesson');
  save.done();
  await settle(100);
  expect(screen.getByText('Tu lección anterior no se guardó')).toBeTruthy();
  expect(mockServer.starts).toEqual(['l1']);
  expect(events('lesson_save_rejected')).toEqual([{ code: 'incomplete_lesson', resend: false }]);
});

describe('la reseña al terminar una lección', () => {
  const finish = async () => {
    await open('l1');
    await press('JUGANDO');
    await settle(3_000);
  };

  it('guardada con 3 estrellas, sí; antes de guardarse, no', async () => {
    const save = deferred();
    mockServer.gate = save.promise;
    await finish();
    expect(mockMoment).toBeNull();
    save.done();
    await settle(100);
    expect(mockMoment).toBe('lesson_3_stars');
  });

  it('90 % son 3 estrellas; 89 % son 2 y no', async () => {
    mockAccuracy = 0.89;
    await finish();
    expect(mockMoment).toBeNull();
    await view.unmount();
    mockAccuracy = 0.9;
    await finish();
    expect(mockMoment).toBe('lesson_3_stars');
  });

  it('con un cofre para abrir, una subida de nivel o un problema al guardar, no', async () => {
    mockServer.stars = { base: 48, opened: [10, 25] };
    await finish();
    expect(screen.getByText('Abrir tu cofre')).toBeTruthy();
    expect(mockMoment).toBeNull();
    await view.unmount();
    mockServer.stars = null;
    mockLevelUp = true;
    await finish();
    expect(mockMoment).toBeNull();
    await view.unmount();
    mockLevelUp = false;
    mockServer.fail = network();
    await finish();
    expect(mockMoment).toBeNull();
  });
});

describe('cofres de estrellas', () => {
  const offered = () => screen.queryByText('Abrir tu cofre');

  it('sin la migración no aparece nada', async () => {
    await open('l1');
    await press('JUGANDO');
    await settle(3_000);
    expect(screen.queryByText(/estrella|cofre/i)).toBeNull();
    expect(screen.getByText('Siguiente lección')).toBeTruthy();
  });

  it('se ofrece recién con la lección guardada, se abre sin anuncio y vuelve el botón de siempre', async () => {
    mockServer.stars = { base: 48, opened: [10, 25] };
    const save = deferred();
    mockServer.gate = save.promise;
    await open('l1');
    await press('JUGANDO');
    await settle(3_000);
    expect(screen.getByLabelText('51 estrellas. ¡50 estrellas!')).toBeTruthy();
    expect(offered()).toBeNull();
    save.done();
    await settle(100);
    expect(screen.getByLabelText('51 estrellas. ¡Tu cofre está listo!')).toBeTruthy();
    // Ni «¡Ya te alcanza!» ni el aviso del Coach.
    expect(mockAffordable).not.toHaveBeenCalledWith(true);
    expect(mockCoachNotice).not.toHaveBeenCalledWith(true);

    await press('Abrir tu cofre');
    await press('Abrir');
    await settle(100);
    expect(screen.getByText('Tienes 150 Polys')).toBeTruthy();
    expect(events('star_chest_opened')).toEqual([{ chest: 50, polys: 50, place: 'lesson' }]);
    await press('Listo');
    expect(mockAd).not.toHaveBeenCalled();
    expect(mockServer.stars.opened).toEqual([10, 25, 50]);
    expect(offered()).toBeNull();
    expect(
      screen.getByLabelText('51 estrellas. Te faltan 49 para abrir el próximo cofre'),
    ).toBeTruthy();
    await press('Siguiente lección');
    expect(mockAd).toHaveBeenCalledTimes(1);
    expect(mockRouter.replace).toHaveBeenCalled();
  });

  it.each([
    ['«Abrir más tarde»', false],
    ['falló la conexión y cierra', true],
  ])('%s: vuelve «Siguiente lección» y el cofre espera en el perfil', async (_, fail) => {
    mockServer.stars = { base: 48, opened: [10, 25], fail };
    await open('l1');
    await press('JUGANDO');
    await settle(3_000);
    await press('Abrir tu cofre');
    if (fail) {
      await press('Abrir');
      await settle(100);
      expect(screen.getByText(/No pudimos abrir tu cofre/)).toBeTruthy();
    }
    await press('Abrir más tarde');
    expect(offered()).toBeNull();
    expect(screen.getByLabelText('51 estrellas. Tu cofre te espera en el perfil')).toBeTruthy();
    expect(mockServer.stars.opened).toEqual([10, 25]);
    expect(mockAd).not.toHaveBeenCalled();
    await press('Siguiente lección');
    expect(mockRouter.replace).toHaveBeenCalled();
  });

  it('repetir sin mejorar no suma ni ofrece', async () => {
    // 47 + 3 de l1 (ya con 3 estrellas) = 50, con su cofre abierto.
    mockServer.done = new Set(['l1']);
    mockServer.stars = { base: 47, opened: [10, 25, 50] };
    await open('l1');
    await press('JUGANDO');
    await settle(3_000);
    expect(screen.getByLabelText('50 estrellas. Te faltan 50 para abrir tu cofre')).toBeTruthy();
    expect(offered()).toBeNull();
    expect(mockCoachNotice).toHaveBeenCalledWith(true);
  });

  it('si sube de nivel, el cofre queda en el perfil', async () => {
    mockLevelUp = true;
    mockServer.stars = { base: 48, opened: [10, 25] };
    await open('l1');
    await press('JUGANDO');
    await settle(3_000);
    expect(screen.getByLabelText('51 estrellas. Tu cofre te espera en el perfil')).toBeTruthy();
    expect(offered()).toBeNull();
  });

  it('con un problema al guardar no hay fila ni cofre', async () => {
    mockServer.stars = { base: 48, opened: [10, 25] };
    mockServer.fail = network();
    await open('l1');
    await press('JUGANDO');
    await settle(60_000);
    expect(screen.getByText('No se pudo guardar por la conexión')).toBeTruthy();
    expect(screen.queryByText(/cofre/)).toBeNull();
  });
});

it('los eventos no llevan contenido ni datos personales', async () => {
  await open('l1');
  await press('JUGANDO');
  await settle(100);
  for (const p of [...events('lesson_opened'), ...events('lesson_save_rejected')]) {
    expect(
      Object.keys(p).every((k) => ['from', 'preloaded', 'ms', 'code', 'resend'].includes(k)),
    ).toBe(true);
  }
});

it('curso terminado: el repaso diario sigue de una lección a otra, cobra cada una y termina el círculo', async () => {
  LESSONS.forEach((id) => mockServer.done.add(id));
  await open('l1');
  const played = ['l1'];
  for (let i = 0; i < 2; i++) {
    await press('JUGANDO');
    await settle(100);
    await press('Siguiente lección');
    await follow();
    played.push(mockParams.id);
  }
  expect([...played].sort()).toEqual(LESSONS);
  await press('JUGANDO');
  await settle(100);
  // Hechas todas las de hoy, no ofrece otra.
  expect(screen.getByText('GUARDADA')).toBeTruthy();
  expect(screen.queryByText('Siguiente lección')).toBeNull();
  expect(mockServer.charges).toBe(3);
  expect(mockServer.locked).toBe(0);
});

it('curso terminado: lo que ya hiciste hoy en otro teléfono no se vuelve a ofrecer', async () => {
  LESSONS.forEach((id) => mockServer.done.add(id));
  mockServer.today = new Set(['l1', 'l2']);
  await open('l3');
  await press('JUGANDO');
  await settle(100);
  expect(screen.queryByText('Siguiente lección')).toBeNull();
});
