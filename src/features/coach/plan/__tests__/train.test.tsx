import { fireEvent, render, renderHook, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import type { CoachHomeOn } from '../api';
import { simulatedHome, type Simulation } from '../simulate';
import { trainDoor, trainHref, useTraining } from '../train';

import AnalysisRoute from '../../../../app/ranked-analysis/[battleId]';
import RankedTrainingRoute from '../../../../app/ranked-training';
import RankedScreen from '../../../../app/(tabs)/ranked';

// Las tres pantallas de verdad, con la misma cuenta: la puerta y el número tienen que coincidir.
let mockHome: { data?: unknown; isLoading: boolean } = { isLoading: false };
const mockPush = jest.fn();
const mockNavigate = jest.fn();
const mockDismissTo = jest.fn();
jest.mock('../api', () => ({
  useCoachHome: () => mockHome,
  useCoachOn: () => {
    const data = mockHome.data as { enabled: boolean } | undefined;
    return data?.enabled ? data : null;
  },
  invalidateCoach: jest.fn(),
}));
jest.mock('../events', () => ({ trackCoach: jest.fn(), useSeen: jest.fn() }));
// Los de siempre: 9 de Ranked sin entrenar en 30 días.
const mockClassic = jest.fn((language: unknown) => ({ data: language ? 9 : undefined }));
jest.mock('../../rankedMistakes', () => ({
  useRankedMistakesPending: (language: unknown) => mockClassic(language),
}));
jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn(), isSupabaseConfigured: true }));
jest.mock('expo-router', () => {
  const { Text } = jest.requireActual('react-native');
  return {
    router: {
      push: (href: unknown) => mockPush(href),
      navigate: (href: unknown) => mockNavigate(href),
      dismissTo: (href: unknown) => mockDismissTo(href),
      back: jest.fn(),
      replace: jest.fn(),
    },
    Redirect: ({ href }: { href: string }) => <Text>{`redirect:${href}`}</Text>,
    useLocalSearchParams: () => ({ battleId: 'b1' }),
    useIsFocused: () => true,
    useFocusEffect: () => {},
  };
});
jest.mock('expo-linear-gradient', () => ({
  LinearGradient: jest.requireActual('react-native').View,
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/features/learning/SessionLanguageProvider', () => ({
  SessionLanguageProvider: ({ children }: { children: ReactNode }) => children,
}));
jest.mock('@/features/learning/speech', () => ({ speak: jest.fn() }));
jest.mock('@/features/learning/components/SessionPlayer', () => ({ SessionPlayer: () => null }));
jest.mock('@/features/learning/hooks', () => ({
  useStudyCourse: () => ({ code: 'en-from-es', target: 'en', source: 'es' }),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/features/plus/api', () => ({ usePlus: () => false }));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({
    isPending: false,
    isError: false,
    data: { profile: { target_language: 'en' }, rating: { rating: 100, wins: 0, games_played: 0 } },
    refetch: jest.fn(),
  }),
  useActiveSeason: () => ({ data: null }),
}));
jest.mock('@/features/ranked/api', () => ({
  useMyLeaderboardPosition: () => ({ data: null, refetch: jest.fn() }),
}));
jest.mock('@/features/polys/PolysChip', () => ({ PolysChip: () => null }));
jest.mock('@/lib/useTabPressScroll', () => ({ useTabPressScroll: () => {} }));
jest.mock('@/design-system/components/Mascot', () => ({ Mascot: () => null }));
jest.mock('@tanstack/react-query', () => ({
  ...jest.requireActual('@tanstack/react-query'),
  useQueryClient: () => ({}),
}));
jest.mock('@/features/battle/analysis/api', () => ({
  ...jest.requireActual('@/features/battle/analysis/api'),
  useBattleAnalysis: () => ({
    isPending: false,
    isError: false,
    data: {
      plus: false,
      access: 'free',
      opponent: 'Fede',
      total: 2,
      mistakes: [{ kind: 'swipe', prompt: 'house', expected: 'casa', given: null }],
      locked: [],
    },
  }),
}));
jest.mock('@/features/battle/analysis/trace', () => ({
  ...jest.requireActual('@/features/battle/analysis/trace'),
  useRankedTrace: () => ({
    isLoading: false,
    data: {
      plus: false,
      pending: 9,
      itemsTotal: 0,
      battles: 1,
      opponents: 1,
      trained: 0,
      items: [],
    },
  }),
}));

const on = (sim: Partial<Simulation>, patch: Partial<CoachHomeOn> = {}) => ({
  isLoading: false,
  data: {
    ...simulatedHome({ day: 1, doneToday: false, free: 2, plus: false, ...sim }),
    ...patch,
  },
});
const OFF = { isLoading: false, data: { enabled: false as const } };
/** Encendido, en un curso sin plan. */
const NO_PLAN = on({}, { supported: false, plan: null });

beforeEach(() => jest.clearAllMocks());

describe('a dónde lleva entrenar errores', () => {
  const free = (nth: number) => ({ nth, of: 2 });
  it.each([
    ['apagado', OFF, { kind: 'classic' }, '/x'],
    ['curso sin plan, sin Plus', NO_PLAN, { kind: 'classic' }, '/x'],
    [
      'curso sin plan, con Plus',
      on({ plus: true }, { supported: false, plan: null }),
      { kind: 'classic' },
      '/x',
    ],
    ['día 1, dos gratis', on({}), { kind: 'day', day: 1, free: free(1) }, '/practice'],
    [
      'día 2, una gratis',
      on({ day: 2, free: 1 }),
      { kind: 'day', day: 2, free: free(2) },
      '/practice',
    ],
    [
      'día 3 sin Plus',
      on({ day: 3, free: 0 }),
      { kind: 'locked' },
      { pathname: '/plus', params: { source: 'coach_today' } },
    ],
    [
      'día 3 con Plus',
      on({ day: 3, free: 0, plus: true }),
      { kind: 'day', day: 3, free: null },
      '/practice',
    ],
    ['ya hizo el de hoy', on({ day: 2, doneToday: true, free: 1 }), { kind: 'done' }, '/practice'],
    [
      'ya hizo el de hoy, con Plus',
      on({ day: 2, doneToday: true, plus: true }),
      { kind: 'loose' },
      '/practice',
    ],
    [
      'hoy sólo le quedan palabras nuevas: entrenar errores no abre nada',
      on({ day: 2, doneToday: true, plus: true }, { extra: 'words' }),
      { kind: 'done' },
      '/practice',
    ],
    ['sin lecciones hechas', on({}, { plan: null, started: false }), { kind: 'lesson' }, '/'],
    ['sin red y sin nada guardado', { isLoading: false }, { kind: 'classic' }, '/x'],
  ])('%s', (_name, home, door, href) => {
    const found = trainDoor(home);
    expect(found).toEqual(door);
    expect(trainHref(found!, '/x' as never)).toEqual(href);
  });

  it('mientras no se sabe, ninguna', () => {
    expect(trainDoor({ isLoading: true })).toBeNull();
  });

  it('un día que ya se contó no dice que gasta otra gratis', () => {
    const home = on({ free: 1 });
    home.data.plan!.days[0]!.charged = true;
    expect(trainDoor(home)).toEqual({ kind: 'day', day: 1, free: null });
  });
});

describe('Ranked, el análisis y el enlace directo llevan al mismo lugar', () => {
  it.each([
    ['sin Plus', on({}), 'Ir al día de hoy', null, null],
    ['con Plus', on({ plus: true }), 'Ir al día de hoy', null, null],
    [
      'día 3 sin gratis',
      on({ day: 3, free: 0 }),
      'Seguir con Plus',
      'Usaste tus días gratis. Tu plan te espera donde quedó.',
      { pathname: '/plus', params: { source: 'coach_today' } },
    ],
  ])('curso con plan, %s', async (_n, home, title, note, href) => {
    mockHome = home;
    const ranked = await render(<RankedScreen />);
    const hint = note ? `${title}. ${note}` : title;
    expect(screen.getByText('Te quedan 33 por entrenar')).toBeTruthy();
    expect(screen.getByText(hint)).toBeTruthy();
    await fireEvent.press(screen.getByTestId('ranked-mistakes-cta'));
    // Nada se empieza desde afuera: a la pestaña Coach (sin días gratis, a Plus).
    if (href) expect(mockPush).toHaveBeenLastCalledWith(href);
    else {
      expect(mockNavigate).toHaveBeenLastCalledWith('/practice');
      expect(mockPush).not.toHaveBeenCalled();
    }
    await ranked.unmount();

    mockPush.mockClear();
    const analysis = await render(<AnalysisRoute />);
    const sub = title === 'Seguir con Plus' ? note : 'Te quedan 33 por entrenar';
    await fireEvent.press(screen.getByRole('button', { name: `${title}. ${sub}` }));
    if (href) expect(mockPush).toHaveBeenLastCalledWith(href);
    else {
      expect(mockDismissTo).toHaveBeenLastCalledWith('/practice');
      expect(mockPush).not.toHaveBeenCalled();
    }
    // Una sola puerta: sin la segunda, que prometía practicar los de esta partida.
    expect(screen.queryByTestId('ranked-analysis-hero-coach')).toBeNull();
    await analysis.unmount();

    await render(<RankedTrainingRoute />);
    expect(screen.getByText('redirect:/practice')).toBeTruthy();
    // El número de siempre ni se pide.
    expect(mockClassic).not.toHaveBeenCalledWith('en');
  });

  it('«Mis errores»: vuelve a la pestaña Coach, sin empezar el día', async () => {
    mockHome = on({});
    const { result } = await renderHook(() => useTraining('errors', null, '/coach'));
    result.current!.open();
    expect(mockDismissTo).toHaveBeenLastCalledWith('/practice');
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('desde el análisis, con el día hecho y Plus: a la pestaña Coach, sin empezar otra sesión', async () => {
    mockHome = on({ day: 2, doneToday: true, plus: true });
    await render(<AnalysisRoute />);
    await fireEvent.press(screen.getByTestId('ranked-analysis-practice'));
    expect(mockDismissTo).toHaveBeenLastCalledWith('/practice');
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('apagado: todo como hoy', async () => {
    mockHome = OFF;
    const ranked = await render(<RankedScreen />);
    await fireEvent.press(
      screen.getByRole('button', { name: '9 errores de Ranked sin entrenar. Abre el Coach' }),
    );
    expect(mockPush).toHaveBeenLastCalledWith('/coach');
    await ranked.unmount();

    const analysis = await render(<AnalysisRoute />);
    await fireEvent.press(
      screen.getByRole('button', {
        name: 'Practicar mis errores. Una lección con tus 9 errores de Ranked',
      }),
    );
    expect(mockPush).toHaveBeenLastCalledWith('/ranked-training');
    expect(screen.getByTestId('ranked-analysis-hero-coach')).toBeTruthy();
    await analysis.unmount();

    await render(<RankedTrainingRoute />);
    expect(screen.queryByText('redirect:/practice')).toBeNull();
  });

  it('curso sin plan: lo de siempre, con el número del Coach', async () => {
    mockHome = NO_PLAN;
    const ranked = await render(<RankedScreen />);
    expect(screen.getByText('Te quedan 33 por entrenar')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('ranked-mistakes-cta'));
    expect(mockPush).toHaveBeenLastCalledWith('/coach');
    await ranked.unmount();

    const analysis = await render(<AnalysisRoute />);
    await fireEvent.press(
      screen.getByRole('button', { name: 'Practicar mis errores. Te quedan 33 por entrenar' }),
    );
    expect(mockPush).toHaveBeenLastCalledWith('/ranked-training');
    await analysis.unmount();

    await render(<RankedTrainingRoute />);
    expect(screen.queryByText('redirect:/practice')).toBeNull();
  });
});
