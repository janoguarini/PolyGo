import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { Platform } from 'react-native';

import { StarCard } from '../StarCard';

/** El aviso de iOS de que una hoja terminó de cerrarse: lo manda la prueba, cuando quiere. */
let mockDismiss: (() => void) | undefined;
jest.mock('react-native/Libraries/Modal/Modal', () => {
  const { View } = jest.requireActual('react-native');
  return {
    __esModule: true,
    default: (p: { visible?: boolean; onDismiss?: () => void; children: unknown }) => {
      if (p.onDismiss) mockDismiss = p.onDismiss;
      return p.visible === false ? null : <View>{p.children}</View>;
    },
  };
});
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
const mockOpenLesson = jest.fn();
jest.mock('@/features/learning/nextLesson', () => ({
  useStarLessonId: () => 'l5',
  openLesson: (id: unknown) => mockOpenLesson(id),
}));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
let mockItem: unknown = null;
jest.mock('@/features/cosmetics/affordable', () => ({
  useTopAffordable: (on: boolean) => (on ? mockItem : null),
}));
jest.mock('@/features/cosmetics/AffordableNotice', () => {
  const { Text } = jest.requireActual('react-native');
  return { AffordableNotice: () => <Text>¡Ya te alcanza!</Text> };
});
const mockRpc = jest.fn();
let mockProgress: unknown[] = [];
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({
    rpc: (...a: unknown[]) => mockRpc(...a),
    from: () => {
      const q: Record<string, unknown> = {};
      for (const k of ['select', 'eq', 'gt']) q[k] = () => q;
      q.then = (done: (v: unknown) => void) => done({ data: mockProgress, error: null });
      return q;
    },
  }),
}));

const POLYS: Record<number, number> = { 10: 20, 25: 30, 50: 50 };
/** Un servidor de mentira con esas estrellas; `fail`: la primera apertura falla. */
function server({
  total,
  ready,
  fail = false,
}: {
  total: number;
  ready: number[];
  fail?: boolean;
}) {
  const opened: number[] = [];
  let balance = 1000;
  let broken = fail;
  mockRpc.mockImplementation(async (fn: string, args?: { p_stars: number }) => {
    if (fn === 'get_star_chests')
      return {
        data: {
          enabled: true,
          total,
          opened: [...opened],
          ready: ready
            .filter((n) => !opened.includes(n))
            .map((n) => ({ stars: n, polys: POLYS[n] })),
          next: { stars: 100, polys: 50 },
        },
        error: null,
      };
    if (broken) {
      broken = false;
      return { data: null, error: { code: '500', message: 'sin conexión' } };
    }
    const n = args!.p_stars;
    opened.push(n);
    balance += POLYS[n]!;
    return { data: { stars: n, polys: POLYS[n], balance, duplicate: false }, error: null };
  });
}
let qc: QueryClient;
const show = () => {
  qc = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={qc}>
      <StarCard />
    </QueryClientProvider>,
  );
};
beforeEach(() => {
  jest.clearAllMocks();
  mockItem = null;
  mockProgress = [];
});
afterEach(() => {
  jest.restoreAllMocks();
  return act(() => qc.clear());
});

/** Abre la lista y toca su botón (es el segundo: el primero es el de la tarjeta). */
const openFromList = async () => {
  await fireEvent.press(await screen.findByRole('button', { name: /^64 estrellas/ }));
  const buttons = screen.getAllByRole('button', { name: 'Abrir tus 3 cofres' });
  await fireEvent.press(buttons[buttons.length - 1]!);
};

it('iPhone, desde la lista: el cofre se abre recién cuando la hoja terminó de cerrarse', async () => {
  jest.replaceProperty(Platform, 'OS', 'ios');
  server({ total: 64, ready: [10, 25, 50] });
  await show();
  // Cerrar la lista sin elegir no abre nada.
  await fireEvent.press(await screen.findByRole('button', { name: /^64 estrellas/ }));
  await fireEvent.press(screen.getByRole('button', { name: 'Cerrar' }));
  await act(() => mockDismiss!());
  expect(screen.queryByText('¡10 estrellas!')).toBeNull();
  // Dos veces: después de cerrar el cofre, el botón vuelve a responder.
  for (let i = 0; i < 2; i++) {
    await openFromList();
    expect(screen.queryByText('Tus cofres')).toBeNull();
    expect(screen.queryByText('¡10 estrellas!')).toBeNull();
    await act(() => mockDismiss!());
    expect(screen.getByText('¡10 estrellas!')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Abrir más tarde' }));
    expect(screen.queryByText('¡10 estrellas!')).toBeNull();
  }
});

it('Android, desde la lista: no manda ese aviso y el cofre se abre igual', async () => {
  jest.replaceProperty(Platform, 'OS', 'android');
  server({ total: 64, ready: [10, 25, 50] });
  await show();
  await openFromList();
  expect(screen.queryByText('Tus cofres')).toBeNull();
  expect(await screen.findByText('¡10 estrellas!')).toBeTruthy();
});

it('sin la migración: el total y lo que falta, sin nombrar cofres ni Polys', async () => {
  mockRpc.mockResolvedValue({ data: null, error: { code: 'PGRST202', message: 'no existe' } });
  mockProgress = Array.from({ length: 21 }, () => ({ best_accuracy: 1 }));
  await show();
  expect(await screen.findByText('Te faltan 37 para llegar a 100')).toBeTruthy();
  expect(screen.queryByText(/cofre|\+\d/)).toBeNull();
  await fireEvent.press(screen.getByRole('button'));
  expect(screen.getByText('Tus estrellas')).toBeTruthy();
  expect(screen.queryByText(/cofre|\+\d/i)).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Sumar estrellas' }));
  expect(mockOpenLesson).toHaveBeenCalledWith('l5');
});

it('sin cofres listos: lo que falta, los Polys y la lista', async () => {
  server({ total: 64, ready: [] });
  await show();
  expect(await screen.findByText('Te faltan 36 para abrir el próximo cofre')).toBeTruthy();
  expect(screen.getByText('Tu próximo premio')).toBeTruthy();
  expect(screen.getByText('Cofre de 100 estrellas')).toBeTruthy();
  expect(screen.getByText('+50')).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: /^64 estrellas/ }));
  expect(screen.getByLabelText('100 estrellas: +50 Polys')).toBeTruthy();
  expect(mockTrack).toHaveBeenCalledWith('star_card_opened', { total: 64, ready: 0 });
});

it('tres cofres juntos: de a uno, con el saldo del servidor, y al final lo que le alcanza', async () => {
  server({ total: 64, ready: [10, 25, 50] });
  mockItem = { id: 'x' };
  await show();
  // Con cofres listos también dice cuál es el próximo.
  expect(await screen.findByText('Cofre de 100 estrellas')).toBeTruthy();
  await fireEvent.press(await screen.findByRole('button', { name: 'Abrir tus 3 cofres' }));
  expect(screen.getByText('¡10 estrellas!')).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Abrir' }));
  expect(await screen.findByText('Tienes 1020 Polys')).toBeTruthy();
  expect(screen.queryByText('¡Ya te alcanza!')).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Abrir el siguiente (2)' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Abrir' }));
  await fireEvent.press(await screen.findByRole('button', { name: 'Abrir el siguiente (1)' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Toca el cofre para abrirlo' }));
  expect(await screen.findByText('Tienes 1100 Polys, 100 más que antes')).toBeTruthy();
  expect(screen.getByText('¡Ya te alcanza!')).toBeTruthy();
  expect(mockTrack).toHaveBeenCalledWith('star_chest_opened', {
    chest: 50,
    polys: 50,
    place: 'profile',
  });
  await fireEvent.press(screen.getByRole('button', { name: 'Listo' }));
  await waitFor(() => expect(screen.queryByText('¡50 estrellas!')).toBeNull());
  expect(await screen.findByText('Te faltan 36 para abrir el próximo cofre')).toBeTruthy();
});

it('si falla la conexión el cofre sigue cerrado, lo dice y se reintenta', async () => {
  server({ total: 10, ready: [10], fail: true });
  await show();
  await fireEvent.press(await screen.findByRole('button', { name: 'Abrir tu cofre' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Abrir' }));
  expect(await screen.findByText(/No pudimos abrir tu cofre/)).toBeTruthy();
  expect(screen.queryByText('+20')).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Abrir' }));
  expect(await screen.findByText('+20')).toBeTruthy();
});
