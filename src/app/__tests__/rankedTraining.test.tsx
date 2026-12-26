import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { elapsed, parseTrace } from '@/features/battle/analysis/trace';
import { __setInterfaceLanguageForTests } from '@/i18n';
import { requireSupabase } from '@/lib/supabase';

import RankedTrainingRoute from '../ranked-training';

jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
let mockPlus: boolean | undefined = false;
jest.mock('@/features/plus/api', () => ({ usePlus: () => mockPlus }));
jest.mock('expo-linear-gradient', () => ({
  LinearGradient: jest.requireActual('react-native').View,
}));
jest.mock('@/features/learning/speech', () => ({ speak: jest.fn() }));
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), navigate: jest.fn() },
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('react-native-reanimated', () => {
  const { View } = jest.requireActual('react-native');
  const animation = () => {
    const builder: Record<string, () => unknown> = {};
    for (const method of ['duration', 'delay']) builder[method] = () => builder;
    return builder;
  };
  return { __esModule: true, default: { View }, View, FadeIn: animation() };
});
jest.mock('@/features/learning/SessionLanguageProvider', () => ({
  SessionLanguageProvider: ({ children }: { children: ReactNode }) => children,
}));
jest.mock('@/features/learning/hooks', () => ({
  useStudyCourse: () => ({ code: 'en-from-es', target: 'en', source: 'es' }),
}));
jest.mock('@/design-system/components/Mascot', () => ({ Mascot: () => null }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/features/learning/random', () => ({ uuid: () => 'sess-1' }));

const mockClaim = jest.fn();
const mockComplete = jest.fn();
jest.mock('@/features/coach/patterns', () => {
  class CoachPatternsError extends Error {
    code: string;
    constructor(errorCode: string) {
      super(errorCode);
      this.code = errorCode;
    }
  }
  return {
    CoachPatternsError,
    claimCoachPatternSession: (...args: unknown[]) => mockClaim(...args),
    completeCoachSession: (...args: unknown[]) => mockComplete(...args),
  };
});
const mockFetchTraining = jest.fn();
const mockMarkTrained = jest.fn().mockResolvedValue(undefined);
jest.mock('@/features/coach/rankedMistakes', () => ({
  fetchRankedTrainingMistakes: (...args: unknown[]) => mockFetchTraining(...args),
  markRankedMistakesTrained: (...args: unknown[]) => mockMarkTrained(...args),
}));
// El reproductor: un botón que termina la sesión con todo bien de entrada.
jest.mock('@/features/learning/components/SessionPlayer', () => {
  const { Pressable, Text } = jest.requireActual('react-native');
  return {
    SessionPlayer: ({
      exercises,
      badges,
      onFinished,
    }: {
      exercises: { id: string }[];
      badges: Record<string, { label: string }>;
      onFinished: (s: unknown) => void;
    }) => (
      <Pressable
        onPress={() =>
          onFinished({
            attempts: exercises.map((e) => ({
              exerciseId: e.id,
              answer: '',
              correct: true,
              firstTry: true,
              responseMs: 1,
            })),
          })
        }
      >
        <Text>{`player:${exercises.length}:${Object.values(badges)[0]?.label ?? ''}`}</Text>
      </Pressable>
    ),
  };
});

const { router } = jest.requireMock('expo-router') as {
  router: { push: jest.Mock; back: jest.Mock; navigate: jest.Mock };
};

const now = Date.now();
const trace = {
  plus: false,
  pending: 5,
  items_total: 3,
  battles: 3,
  opponents: 2,
  trained: 1,
  items: [
    {
      kind: 'swipe',
      times: 2,
      battles: 2,
      last_at: new Date(now - 2 * 3_600_000).toISOString(),
      opponent: 'Fede',
      locked: false,
      prompt: 'house',
      expected: 'casa',
      given: null,
    },
    {
      kind: 'picture',
      times: 1,
      battles: 1,
      last_at: new Date(now - 5 * 60_000).toISOString(),
      opponent: 'Kiko',
      locked: false,
      prompt: '🍎',
      expected: 'apple',
      given: 'pear',
    },
    {
      kind: 'sentence',
      times: 1,
      battles: 1,
      last_at: new Date(now - 26 * 3_600_000).toISOString(),
      opponent: 'Kiko',
      locked: true,
      prompt: null,
      expected: null,
      given: null,
    },
  ],
};

function mockTrace(data: unknown) {
  const rpc = jest.fn().mockResolvedValue({ data, error: null });
  (requireSupabase as jest.Mock).mockReturnValue({ rpc });
  return rpc;
}

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

beforeEach(() => {
  __setInterfaceLanguageForTests('es');
  mockPlus = false;
  jest.clearAllMocks();
});

describe('entrenamiento de errores de Ranked', () => {
  it('trazabilidad: números, de dónde sale cada error y lo bloqueado con Plus', async () => {
    const rpc = mockTrace(trace);
    await render(<RankedTrainingRoute />, { wrapper });
    expect(await screen.findByText('Tus errores, uno por uno')).toBeTruthy();
    expect(rpc).toHaveBeenCalledWith('ranked_mistakes_trace', { p_language_code: 'en' });
    expect(screen.getByLabelText('5 por entrenar')).toBeTruthy();
    expect(screen.getByLabelText('3 partidas')).toBeTruthy();
    expect(screen.getByLabelText('2 rivales')).toBeTruthy();
    // Contra quién, cuándo y cuántas veces.
    expect(screen.getByText('⚔️ vs. Fede · hace 2 h')).toBeTruthy();
    expect(screen.getByText('Fallada 2 veces en 2 partidas')).toBeTruthy();
    expect(screen.getByText('🔥 ×2')).toBeTruthy();
    expect(screen.getByText('⚔️ vs. Kiko · hace 5 min')).toBeTruthy();
    expect(screen.getByText('⚔️ vs. Kiko · ayer')).toBeTruthy();
    expect(screen.getByText('house')).toBeTruthy();
    expect(screen.getByText('pear')).toBeTruthy();
    // Bloqueado: sin texto, con la oferta de Plus.
    expect(screen.getAllByLabelText('Error bloqueado')).toHaveLength(1);
    expect(screen.getByText('1 error con el texto bloqueado: lo ves con Plus')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('ranked-training-plus'));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/plus',
      params: { source: 'ranked_training' },
    });
    expect(screen.getByText('💎 Con Plus, entrenamiento ilimitado')).toBeTruthy();
  });

  it('practicar: cuenta la sesión, arma la lección, marca entrenados y muestra el resultado', async () => {
    mockTrace(trace);
    mockClaim.mockResolvedValue(undefined);
    mockFetchTraining.mockResolvedValue([
      { id: 1, kind: 'swipe', prompt: 'house', expected: 'casa', given: null, opponent: 'Fede' },
      { id: 2, kind: 'swipe', prompt: 'House', expected: 'casa', given: null, opponent: 'Ana' },
      { id: 3, kind: 'picture', prompt: '🍎', expected: 'apple', given: 'pear', opponent: 'Kiko' },
      { id: 4, kind: 'audio', prompt: 'dog', expected: 'perro', given: 'gato', opponent: 'Kiko' },
    ]);
    await render(<RankedTrainingRoute />, { wrapper });
    await fireEvent.press(await screen.findByTestId('ranked-training-start'));
    expect(mockClaim).toHaveBeenCalledWith('sess-1');
    expect(mockFetchTraining).toHaveBeenCalledWith('sess-1', 'en');
    expect(mockComplete).not.toHaveBeenCalled();
    // house (repetida en 2 partidas) va una sola vez.
    await fireEvent.press(await screen.findByText('player:3:⚔️ Fallada en Ranked vs. Fede'));
    expect(await screen.findByText('¡Entrenamiento completo!')).toBeTruthy();
    expect(screen.getByText('errores dominados', { exact: false })).toBeTruthy();
    expect(mockComplete).toHaveBeenCalledWith('sess-1');
    // Lo resuelto queda entrenado, con la repetición del mismo ítem.
    expect(mockMarkTrained).toHaveBeenCalledWith([1, 2, 3, 4]);
    expect(screen.getByText('Te queda 1 por entrenar')).toBeTruthy();
  });

  it('sin pruebas del Coach: a Plus, sin empezar', async () => {
    mockTrace(trace);
    const { CoachPatternsError } = jest.requireMock('@/features/coach/patterns') as {
      CoachPatternsError: new (code: string) => Error;
    };
    mockClaim.mockRejectedValue(new CoachPatternsError('coach_trial_exhausted'));
    await render(<RankedTrainingRoute />, { wrapper });
    await fireEvent.press(await screen.findByTestId('ranked-training-start'));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/plus',
      params: { source: 'ranked_training' },
    });
    expect(mockFetchTraining).not.toHaveBeenCalled();
    expect(await screen.findByText('Tus errores, uno por uno')).toBeTruthy();
  });

  it('nada pendiente: invita a jugar Ranked', async () => {
    mockTrace({ ...trace, pending: 0, items_total: 0, items: [], trained: 4 });
    await render(<RankedTrainingRoute />, { wrapper });
    expect(await screen.findByText('¡No tienes errores pendientes!')).toBeTruthy();
    expect(screen.getByText('✅ 4 entrenados')).toBeTruthy();
    await fireEvent.press(screen.getByText('Jugar Ranked'));
    expect(router.navigate).toHaveBeenCalledWith('/ranked');
  });
});

describe('trace helpers', () => {
  it('parseTrace descarta filas raras y marca bloqueado lo que llega sin texto', () => {
    const t = parseTrace({
      items: [
        { kind: 'nope', last_at: 'x' },
        { kind: 'swipe', last_at: '2026-12-05T00:00:00Z', times: 0, prompt: null },
      ],
    });
    expect(t.items).toHaveLength(1);
    expect(t.items[0]).toMatchObject({ locked: true, times: 1, battles: 1 });
    expect(t.pending).toBe(0);
  });

  it('elapsed', () => {
    const base = Date.parse('2026-12-05T12:00:00Z');
    expect(elapsed('2026-12-05T11:59:40Z', base).unit).toBe('now');
    expect(elapsed('2026-12-05T11:30:00Z', base)).toEqual({ unit: 'min', n: 30 });
    expect(elapsed('2026-12-05T07:00:00Z', base)).toEqual({ unit: 'h', n: 5 });
    expect(elapsed('2026-12-04T10:00:00Z', base).unit).toBe('yesterday');
    expect(elapsed('2026-12-01T12:00:00Z', base)).toEqual({ unit: 'days', n: 4 });
  });
});
