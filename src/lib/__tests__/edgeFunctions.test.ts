import { Platform } from 'react-native';

import { invokeNearDatabase } from '../edgeFunctions';

/** coach-patterns y learning-session, al lado de la base; si no se llega, una vez más sin región. */

const mockInvoke = jest.fn();
const mockRecover = jest.fn();
jest.mock('../supabase', () => ({
  requireSupabase: () => ({ functions: { invoke: mockInvoke } }),
}));
jest.mock('../sessionGuard', () => ({
  ...jest.requireActual('../sessionGuard'),
  recoverSession: () => mockRecover(),
}));

const ok = { data: { ok: 1 }, error: null };
const failed = (name: string, status?: number, code?: string) => ({
  data: null,
  error: { name, context: { status, json: async () => (code ? { error: code } : null) } },
});
const down = failed('FunctionsFetchError');
const call = () =>
  invokeNearDatabase('coach-patterns', { action: 'home' }, 5000, (code) => new Error(code));
const regions = () => mockInvoke.mock.calls.map(([, options]) => options.region);

const os = Platform.OS;
beforeEach(() => {
  mockInvoke.mockReset().mockResolvedValue(ok);
  mockRecover.mockReset().mockResolvedValue(true);
});
afterEach(() => {
  Platform.OS = os;
});

it.each(['ios', 'android'] as const)('en %s pide la región de la base', async (platform) => {
  Platform.OS = platform;
  await expect(call()).resolves.toEqual({ ok: 1 });
  expect(mockInvoke).toHaveBeenCalledWith('coach-patterns', {
    body: { action: 'home' },
    timeout: 5000,
    region: 'us-west-2',
  });
});

it('en la web no, ni reintenta', async () => {
  Platform.OS = 'web';
  await call();
  expect(mockInvoke.mock.calls[0][1]).not.toHaveProperty('region');
  mockInvoke.mockClear().mockResolvedValue(down);
  await expect(call()).rejects.toMatchObject({ name: 'FunctionsFetchError' });
  expect(mockInvoke).toHaveBeenCalledTimes(1);
});

it.each([
  ['la red', down],
  ['el relay', failed('FunctionsRelayError')],
  ['la región', failed('FunctionsHttpError', 503)],
])('si falla %s, reintenta sin región una sola vez', async (_, error) => {
  mockInvoke.mockResolvedValueOnce(error);
  await expect(call()).resolves.toEqual({ ok: 1 });
  expect(regions()).toEqual(['us-west-2', undefined]);
  mockInvoke.mockClear().mockResolvedValue(error);
  await expect(call()).rejects.toBe(error.error);
  expect(mockInvoke).toHaveBeenCalledTimes(2);
});

it('un error nuestro no se reintenta: llega con su código', async () => {
  for (const [status, code] of [
    [409, 'plan_changed'],
    [500, 'server_error'],
  ] as const) {
    mockInvoke.mockClear().mockResolvedValue(failed('FunctionsHttpError', status, code));
    await expect(call()).rejects.toThrow(code);
    expect(mockInvoke).toHaveBeenCalledTimes(1);
  }
});

it('un 401 renueva la sesión y repite en la misma región', async () => {
  mockInvoke.mockResolvedValueOnce(failed('FunctionsHttpError', 401, 'unauthorized'));
  await expect(call()).resolves.toEqual({ ok: 1 });
  expect(mockRecover).toHaveBeenCalledTimes(1);
  expect(regions()).toEqual(['us-west-2', 'us-west-2']);
});

it('sin región ya no la vuelve a pedir, tampoco después de renovar la sesión', async () => {
  mockInvoke
    .mockResolvedValueOnce(down)
    .mockResolvedValueOnce(failed('FunctionsHttpError', 401, 'unauthorized'));
  await call();
  expect(regions()).toEqual(['us-west-2', undefined, undefined]);
});
