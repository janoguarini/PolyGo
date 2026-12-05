import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { __setInterfaceLanguageForTests } from '@/i18n';
import { requireSupabase } from '@/lib/supabase';

import { BattleAnalysisButton } from '../analysis/BattleAnalysis';
import type { BattleAnalysis } from '../analysis/api';

jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));
jest.mock('@/features/learning/speech', () => ({ speak: jest.fn() }));
jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('react-native-reanimated', () => {
  const { View } = jest.requireActual('react-native');
  const animation = () => {
    const builder: Record<string, () => unknown> = {};
    for (const method of ['duration', 'delay']) builder[method] = () => builder;
    return builder;
  };
  return {
    __esModule: true,
    default: { View },
    View,
    FadeIn: animation(),
    SlideInDown: animation(),
  };
});

const { router } = jest.requireMock('expo-router') as { router: { push: jest.Mock } };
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
  jest.clearAllMocks();
});

describe('análisis post-partida', () => {
  it('no pide nada hasta que se abre (abrirlo gasta el análisis gratis del día)', async () => {
    const rpc = mockAnalysis({
      plus: false,
      access: 'free',
      opponent: 'Fede',
      total: 2,
      mistakes: [],
      locked: [],
    });
    await render(<BattleAnalysisButton battleId="b1" count={2} />, { wrapper });
    expect(screen.getByText('Ver tus 2 errores')).toBeTruthy();
    expect(rpc).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByText('Ver tus 2 errores'));
    expect(rpc).toHaveBeenCalledWith(
      'get_battle_analysis',
      expect.objectContaining({ p_battle_id: 'b1' }),
    );
  });

  it('análisis gratis del día: todos los errores, sin oferta de Plus', async () => {
    mockAnalysis({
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
    await render(<BattleAnalysisButton battleId="b1" count={2} />, { wrapper });
    await fireEvent.press(screen.getByText('Ver tus 2 errores'));
    expect(await screen.findByText('Contra Fede Martínez')).toBeTruthy();
    expect(screen.getByText('Análisis gratis de hoy')).toBeTruthy();
    expect(screen.getByText('house')).toBeTruthy();
    expect(screen.getByText('casa')).toBeTruthy();
    expect(screen.getByText('Dijiste que no era correcta')).toBeTruthy();
    expect(screen.getByText('gato')).toBeTruthy();
    expect(screen.queryByText('Desbloquear con Plus')).toBeNull();
    // El audio es la palabra en el idioma que se aprende.
    await fireEvent.press(screen.getByLabelText('Escuchar: dog'));
    expect(speak).toHaveBeenCalledWith('dog', { slow: true });
  });

  it('ya usó el gratis de hoy: 1 error a la vista, el resto bloqueado y la oferta de Plus', async () => {
    mockAnalysis({
      plus: false,
      access: 'partial',
      opponent: 'Kiko',
      total: 3,
      mistakes: [{ kind: 'connect', prompt: 'red', expected: 'rojo', given: 'azul' }],
      locked: ['picture', 'sentence'],
    });
    await render(<BattleAnalysisButton battleId="b2" count={3} />, { wrapper });
    await fireEvent.press(screen.getByText('Ver tus 3 errores'));
    expect(await screen.findByText('red')).toBeTruthy();
    expect(screen.getAllByLabelText('Error bloqueado')).toHaveLength(2);
    expect(screen.getByText('2 errores más bloqueados')).toBeTruthy();
    await fireEvent.press(screen.getByText('Desbloquear con Plus'));
    expect(router.push).toHaveBeenCalledWith('/plus');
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
    await render(<BattleAnalysisButton battleId="b3" count={1} />, { wrapper });
    await fireEvent.press(screen.getByText('Ver tu error'));
    expect(await screen.findByText('I am hungry')).toBeTruthy();
    expect(screen.getByText('Plus')).toBeTruthy();
    expect(screen.queryByLabelText('Error bloqueado')).toBeNull();
  });
});
