import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { MaintenanceGate, fetchMaintenanceStatus } from '../MaintenanceGate';

const mockStop = jest.fn();
const mockStart = jest.fn();
const mockOffline = jest.fn();
const mockRefetch = jest.fn();

jest.mock('@/lib/supabase', () => ({
  supabase: { auth: { stopAutoRefresh: () => mockStop(), startAutoRefresh: () => mockStart() } },
}));
jest.mock('@/lib/onlineStatus', () => ({
  setMaintenanceOffline: (active: boolean) => mockOffline(active),
}));
jest.mock('@/lib/queryClient', () => ({
  queryClient: { refetchQueries: (...a: unknown[]) => mockRefetch(...a) },
}));
jest.mock('@/design-system/imageData.generated', () => ({ mascotThinking: { uri: 'x' } }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

let mockResponse: () => Promise<Response>;
const json = (body: unknown) => () =>
  Promise.resolve({ ok: true, json: () => Promise.resolve(body) } as Response);

beforeEach(() => {
  __setInterfaceLanguageForTests('es');
  jest.clearAllMocks();
  global.fetch = jest.fn(() => mockResponse()) as unknown as typeof fetch;
});

const flush = () => act(async () => {});
/** Espera a que corra el primer chequeo (va en el próximo tick) y a que llegue la respuesta. */
const checked = async () => {
  await waitFor(() => expect(global.fetch).toHaveBeenCalled());
  await flush();
};

it('apagado: no muestra nada ni toca la sesión ni la red', async () => {
  mockResponse = json({ active: false });
  await render(<MaintenanceGate />);
  await checked();
  expect(screen.queryByText('¡Estamos mejorando PolyGo!')).toBeNull();
  expect(mockStop).not.toHaveBeenCalled();
  expect(mockOffline).not.toHaveBeenCalled();
});

it('si el archivo no se puede leer, la app sigue andando', async () => {
  mockResponse = () => Promise.reject(new Error('sin red'));
  await render(<MaintenanceGate />);
  await checked();
  expect(screen.queryByText('¡Estamos mejorando PolyGo!')).toBeNull();
  expect(await fetchMaintenanceStatus()).toBeNull();
});

it('prendido: tapa la app con cuenta regresiva, pausa la red y la renovación de sesión', async () => {
  mockResponse = json({
    active: true,
    until: new Date(Date.now() + 10 * 60_000).toISOString(),
    message: { es: 'Estamos ampliando el servidor.' },
  });
  await render(<MaintenanceGate />);
  await checked();
  expect(await screen.findByText('¡Estamos mejorando PolyGo!')).toBeTruthy();
  expect(screen.getByText('Estamos ampliando el servidor.')).toBeTruthy();
  expect(screen.getByText(/Volvemos en/)).toBeTruthy();
  expect(screen.getByText(/^(10:00|9:5\d)$/)).toBeTruthy();
  expect(screen.getByText(/No hace falta volver a iniciar sesión/)).toBeTruthy();
  expect(mockOffline).toHaveBeenLastCalledWith(true);
  expect(mockStop).toHaveBeenCalledTimes(1);
});

it('al apagarse desaparece y reanuda todo (sin cerrar sesión)', async () => {
  mockResponse = json({ active: true });
  await render(<MaintenanceGate />);
  await checked();
  expect(await screen.findByText('¡Estamos mejorando PolyGo!')).toBeTruthy();

  mockResponse = json({ active: false });
  await fireEvent.press(screen.getByText(/Reintentar/));
  await flush();
  expect(screen.queryByText('¡Estamos mejorando PolyGo!')).toBeNull();
  expect(mockOffline).toHaveBeenLastCalledWith(false);
  expect(mockStart).toHaveBeenCalledTimes(1);
  expect(mockRefetch).toHaveBeenCalledWith({ type: 'active' });
});

it('salta el caché del CDN', async () => {
  mockResponse = json({ active: false });
  await fetchMaintenanceStatus();
  const url = (global.fetch as jest.Mock).mock.calls[0][0] as string;
  expect(url).toMatch(/^https:\/\/polygoidiomas\.com\/status\.json\?t=\d+$/);
});
