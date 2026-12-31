import { fireEvent, render, screen } from '@testing-library/react-native';

import { SessionResults } from '@/features/learning/components/SessionResults';
import type { SessionStats } from '@/features/learning/player';
import { INTERFACE_LANGUAGES, __setInterfaceLanguageForTests } from '@/i18n';

import { NoEnergyState } from '../components/NoEnergyState';
import { __resetUnconfirmed, putUnconfirmed } from '../unconfirmed';

/** Lo que se lee cuando una lección terminada quedó sin guardar. */

jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@tanstack/react-query', () => ({
  ...jest.requireActual('@tanstack/react-query'),
  useQuery: () => ({ data: undefined, isPending: false }),
}));
jest.mock('../purchases', () => ({ storeSupported: () => false, plusOfferQuery: () => ({}) }));
jest.mock('@/features/experiments', () => ({
  EXPERIMENTS: { noEnergyPlus: 'x' },
  useForced: () => ({}),
  useExperiment: () => ({ variant: 'control', forced: false, settled: true }),
}));
jest.mock('../components/Energy', () => {
  const { EnergyVideo } = jest.requireActual('../components/EnergyVideo');
  return { EnergyPanel: () => <EnergyVideo view={mockView} /> };
});
jest.mock('../components/AdEnergyButton', () => ({
  AdEnergyButton: () => null,
  useVideoOffer: () => false,
}));
jest.mock('expo-router', () => ({ router: {}, useIsFocused: () => true }));

const mockView = {
  plus: false,
  energy: 0,
  max: 5,
  msToNext: 60_000,
  msToFull: 1,
  canStartLesson: false,
} as never;

beforeEach(() => {
  __resetUnconfirmed();
  __setInterfaceLanguageForTests('es');
});

it.each(INTERFACE_LANGUAGES)(
  'sin energía (%s): dice hasta qué hora se puede guardar',
  async (l) => {
    __setInterfaceLanguageForTests(l);
    const startedAt = new Date(2026, 11, 31, 14, 20).getTime();
    putUnconfirmed({ id: 's1', userId: 'u1', lessonId: 'l1', startedAt, state: 'no_energy' });
    await render(<NoEnergyState view={mockView} source="lesson" />);
    // 14:20 + 3 horas.
    expect(screen.getByText(/17:20|0?5:20/)).toBeTruthy();
  },
);

it('sin nada pendiente, o con lo pendiente de otra cuenta, el texto es el de siempre', async () => {
  putUnconfirmed({ id: 's1', userId: 'u2', lessonId: 'l1', startedAt: 1, state: 'no_energy' });
  await render(<NoEnergyState view={mockView} source="lesson" />);
  expect(screen.queryByText(/quedó en este teléfono/)).toBeNull();
  expect(screen.getByText(/Ranked y Amigos son gratis/)).toBeTruthy();
});

it('resultados: el problema del guardado con su texto, y reintenta el guardado', async () => {
  const onRetrySave = jest.fn();
  const results = (retryLabel?: string) => (
    <SessionResults
      title="Saludos"
      stats={{ total: 1, firstTryCorrect: 1, accuracy: 1, mistakes: [] } as unknown as SessionStats}
      durationSeconds={1}
      words={{}}
      saving={false}
      saveError={null}
      saveProblem={{ title: 'Sin conexión', message: 'Está en el teléfono', retryLabel }}
      saved={false}
      achievements={[]}
      onRetrySave={onRetrySave}
      primaryLabel="Siguiente lección"
      onPrimary={jest.fn()}
      onExit={jest.fn()}
      reward={null}
    />
  );
  const shown = await render(results('Reintentar guardado'));
  expect(screen.getByText('Está en el teléfono')).toBeTruthy();
  await fireEvent.press(screen.getByText('Reintentar guardado'));
  expect(onRetrySave).toHaveBeenCalledTimes(1);
  await shown.rerender(results());
  expect(screen.queryByText('Reintentar guardado')).toBeNull();
});
