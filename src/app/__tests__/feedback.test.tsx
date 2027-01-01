import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { __setInterfaceLanguageForTests } from '@/i18n';

import FeedbackScreen from '../feedback';

const mockBack = jest.fn();
jest.mock('expo-router', () => ({ router: { back: () => mockBack() } }));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
const mockOpen = jest.fn();
jest.mock('expo-linking', () => ({ openURL: (url: string) => mockOpen(url) }));
jest.mock('@/lib/clientInfo', () => ({
  clientPlatform: () => 'ios',
  installedAppVersion: () => '1.1.0',
}));
const mockRpc = jest.fn();
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({ rpc: (...a: unknown[]) => mockRpc(...a) }),
}));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({ data: { profile: { username: 'ana' } } }),
}));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));

const TEXT = 'Se cortó el audio';
const open = async () => {
  const client = new QueryClient({ defaultOptions: { mutations: { gcTime: Infinity } } });
  await render(
    <QueryClientProvider client={client}>
      <FeedbackScreen />
    </QueryClientProvider>,
  );
};
const write = (text = TEXT) => fireEvent.changeText(screen.getByLabelText('Tu mensaje'), text);
const press = (name: string) => fireEvent.press(screen.getByRole('button', { name }));
const fails = (error: object) => mockRpc.mockResolvedValue({ data: null, error });

beforeEach(() => {
  jest.clearAllMocks();
  __setInterfaceLanguageForTests('es');
  mockRpc.mockResolvedValue({ data: null, error: null });
  mockOpen.mockResolvedValue(true);
});

it('manda una mejora y da las gracias', async () => {
  await open();
  await fireEvent.press(screen.getByRole('radio', { name: 'Una mejora' }));
  await write(`  ${TEXT} `);
  await press('Enviar');
  expect(await screen.findByText('¡Gracias!')).toBeTruthy();
  expect(mockRpc).toHaveBeenCalledWith('send_app_feedback', {
    p_kind: 'idea',
    p_message: TEXT,
    p_platform: 'ios',
    p_version: '1.1.0',
    p_language: 'es',
  });
  expect(mockTrack.mock.calls).toEqual([['feedback_sent', { kind: 'idea', via: 'sent' }]]);
  await press('Enviar otro');
  expect(screen.getByLabelText('Tu mensaje').props.value).toBe('');
});

it('sin texto no se puede enviar', async () => {
  await open();
  await write('   a ');
  await press('Enviar');
  expect(mockRpc).not.toHaveBeenCalled();
});

it('la base todavía no lo tiene: abre el correo con todo escrito', async () => {
  fails({ code: 'PGRST202', message: 'no existe' });
  await open();
  await write();
  await press('Enviar');
  expect(await screen.findByText(/Abrimos tu correo/)).toBeTruthy();
  const url = decodeURIComponent(mockOpen.mock.calls[0]![0]);
  expect(url).toContain('mailto:polygocontacto@gmail.com?subject=PolyGo · bug');
  expect(url).toContain(TEXT);
  expect(url).toContain('ana · ios · 1.1.0');
  expect(screen.queryByText('¡Gracias!')).toBeNull();
});

it.each([
  ['sin correo en el teléfono', 'PGRST202', 'no existe', /Escríbenos a polygocontacto@gmail.com/],
  ['muchos en un día', '22023', 'feedback_limit', /Prueba de nuevo mañana/],
  ['sin señal', undefined, 'Network request failed', /conexión|red|internet/i],
])('%s: lo dice y el texto queda escrito', async (_, code, message, shown) => {
  fails({ code, message });
  mockOpen.mockRejectedValue(new Error('no hay correo'));
  await open();
  await write();
  await press('Enviar');
  expect(await screen.findByText(shown)).toBeTruthy();
  expect(screen.getByLabelText('Tu mensaje').props.value).toBe(TEXT);
  expect(mockTrack).not.toHaveBeenCalled();
});
