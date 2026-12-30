import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { __setInterfaceLanguageForTests } from '@/i18n';
import { requireSupabase } from '@/lib/supabase';

import RankedAnalysisRoute from '../../../app/ranked-analysis/[battleId]';
import { BattleAnalysisCard } from '../analysis/BattleAnalysis';
import type { BattleAnalysis } from '../analysis/api';

jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));
let mockPlus: boolean | undefined = false;
jest.mock('@/features/plus/api', () => ({ usePlus: () => mockPlus }));
jest.mock('expo-linear-gradient', () => ({
  LinearGradient: jest.requireActual('react-native').View,
}));
jest.mock('@/features/learning/speech', () => ({ speak: jest.fn() }));
let mockBattleId = 'b1';
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn() },
  useLocalSearchParams: () => ({ battleId: mockBattleId }),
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
// Pinyin: el proveedor real lee el banco de palabras; acá, el chino con un diccionario chico.
let mockChinese = false;
jest.mock('@/features/learning/SessionLanguageProvider', () => {
  const { SessionLanguageContext } = jest.requireActual('@/features/learning/readings');
  const { DEFAULT_LANGUAGE } = jest.requireActual('@shared/languages');
  return {
    SessionLanguageProvider: ({ children }: { children: ReactNode }) => (
      <SessionLanguageContext.Provider
        value={{
          language: DEFAULT_LANGUAGE,
          readings: mockChinese ? new Map([['你好', 'nǐ hǎo']]) : null,
          showReadings: true,
          setShowReadings: () => {},
        }}
      >
        {children}
      </SessionLanguageContext.Provider>
    ),
  };
});
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({ data: { profile: { target_language: 'en' } } }),
}));
let mockPending = 0;
jest.mock('@/features/coach/plan/api', () => ({
  useCoachHome: () => ({ data: { enabled: false }, isLoading: false }),
}));
jest.mock('@/features/coach/plan/events', () => ({ trackCoach: jest.fn(), useSeen: jest.fn() }));
jest.mock('@/features/coach/rankedMistakes', () => ({
  useRankedMistakesPending: () => ({ data: mockPending }),
}));

const { router } = jest.requireMock('expo-router') as {
  router: { push: jest.Mock; back: jest.Mock };
};
const { speak } = jest.requireMock('@/features/learning/speech') as { speak: jest.Mock };

function mockAnalysis(analysis: BattleAnalysis) {
  const rpc = jest.fn().mockResolvedValue({ data: analysis, error: null });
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
  mockChinese = false;
  mockPending = 0;
  mockBattleId = 'b1';
  jest.clearAllMocks();
});

describe('botón del resultado', () => {
  it('no pide nada: abre el análisis en otra pantalla (abrirlo gasta el gratis del día)', async () => {
    const rpc = mockAnalysis({
      plus: false,
      access: 'free',
      opponent: 'Fede',
      total: 2,
      mistakes: [],
      locked: [],
    });
    await render(<BattleAnalysisCard battleId="b1" count={2} />, { wrapper });
    await fireEvent.press(screen.getByText('Analiza tus 2 errores'));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/ranked-analysis/[battleId]',
      params: { battleId: 'b1' },
    });
    expect(rpc).not.toHaveBeenCalled();
  });

  it('lleva el marcador y el gancho de Plus según la cuenta', async () => {
    const { Text } = jest.requireActual('react-native');
    const view = await render(
      <BattleAnalysisCard battleId="b4" count={6}>
        <Text>Tú 16/22</Text>
      </BattleAnalysisCard>,
      { wrapper },
    );
    expect(screen.getByText('Tú 16/22')).toBeTruthy();
    expect(screen.getByText('6')).toBeTruthy();
    expect(screen.getByText('1 análisis completo gratis por día')).toBeTruthy();
    mockPlus = true;
    await view.rerender(
      <BattleAnalysisCard battleId="b4" count={6}>
        <Text>Tú 16/22</Text>
      </BattleAnalysisCard>,
    );
    expect(screen.getByText('Análisis ilimitado con PolyGo Plus')).toBeTruthy();
  });
});

describe('pantalla del análisis', () => {
  it('análisis gratis del día: todos los errores, sin oferta de Plus, y practicar', async () => {
    mockPending = 9;
    const rpc = mockAnalysis({
      plus: false,
      access: 'free',
      opponent: 'Fede Martínez',
      total: 2,
      mistakes: [
        { kind: 'swipe', prompt: 'house', expected: 'casa', given: null },
        { kind: 'audio', prompt: 'dog', expected: 'perro', given: 'gato' },
      ],
      locked: [],
    });
    await render(<RankedAnalysisRoute />, { wrapper });
    expect(await screen.findByText('contra Fede Martínez')).toBeTruthy();
    expect(rpc).toHaveBeenCalledWith(
      'get_battle_analysis',
      expect.objectContaining({ p_battle_id: 'b1' }),
    );
    expect(screen.getByText('🎁 Análisis gratis de hoy')).toBeTruthy();
    expect(screen.getByText('house')).toBeTruthy();
    expect(screen.getByText('casa')).toBeTruthy();
    expect(screen.getByText('Dijiste que no era correcta')).toBeTruthy();
    expect(screen.getByText('gato')).toBeTruthy();
    expect(screen.queryByText('Desbloquear con Plus')).toBeNull();
    // El audio es la palabra en el idioma que se aprende.
    await fireEvent.press(screen.getByLabelText('Escuchar: dog'));
    expect(speak).toHaveBeenCalledWith('dog', { slow: true });
    // Practicar: una lección con los de esta partida y los acumulados.
    await fireEvent.press(
      screen.getByRole('button', {
        name: 'Practicar mis errores. Una lección con tus 9 errores de Ranked',
      }),
    );
    expect(router.push).toHaveBeenCalledWith('/ranked-training');
  });

  it('ya usó el gratis de hoy: 1 error a la vista, el resto bloqueado y la oferta de Plus', async () => {
    mockBattleId = 'b2';
    mockAnalysis({
      plus: false,
      access: 'partial',
      opponent: 'Kiko',
      total: 3,
      mistakes: [{ kind: 'connect', prompt: 'red', expected: 'rojo', given: 'azul' }],
      locked: ['picture', 'sentence'],
    });
    await render(<RankedAnalysisRoute />, { wrapper });
    expect(await screen.findByText('red')).toBeTruthy();
    expect(screen.getAllByLabelText('Error bloqueado')).toHaveLength(2);
    expect(screen.getByText('2 errores más bloqueados')).toBeTruthy();
    await fireEvent.press(screen.getByText('Desbloquear con Plus'));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/plus',
      params: { source: 'ranked_analysis', missed: '3' },
    });
  });

  it('Plus: todo a la vista y la marca de Plus', async () => {
    mockAnalysis({
      plus: true,
      access: 'plus',
      opponent: 'Ana',
      total: 1,
      mistakes: [
        { kind: 'sentence', prompt: 'Tengo hambre', expected: 'I am hungry', given: 'hungry I am' },
      ],
      locked: [],
    });
    await render(<RankedAnalysisRoute />, { wrapper });
    expect(await screen.findByText('I am hungry')).toBeTruthy();
    expect(screen.getByText('💎 Plus')).toBeTruthy();
    expect(screen.getByText('error')).toBeTruthy();
    expect(screen.queryByLabelText('Error bloqueado')).toBeNull();
  });

  it('chino: el pinyin encima de lo que está en el idioma que se aprende', async () => {
    mockChinese = true;
    mockAnalysis({
      plus: false,
      access: 'free',
      opponent: 'Li',
      total: 1,
      mistakes: [{ kind: 'swipe', prompt: '你好', expected: 'hola', given: null }],
      locked: [],
    });
    await render(<RankedAnalysisRoute />, { wrapper });
    expect(await screen.findByText('nǐ hǎo')).toBeTruthy();
    expect(screen.getByText('hola')).toBeTruthy();
  });
});
