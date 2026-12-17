import { Linking, Platform } from 'react-native';

const mockAuth = { signInWithIdToken: jest.fn() };
jest.mock('@/lib/supabase', () => ({ requireSupabase: () => ({ auth: mockAuth }) }));

const mockGoogle = {
  configure: jest.fn(),
  hasPlayServices: jest.fn(),
  signIn: jest.fn(),
  signOut: jest.fn(),
};
jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: mockGoogle,
  statusCodes: {
    SIGN_IN_CANCELLED: 'SIGN_IN_CANCELLED',
    IN_PROGRESS: 'IN_PROGRESS',
    PLAY_SERVICES_NOT_AVAILABLE: 'PLAY_SERVICES_NOT_AVAILABLE',
  },
  isSuccessResponse: (r: { type: string }) => r.type === 'success',
  isErrorWithCode: (e: unknown) => typeof e === 'object' && e !== null && 'code' in e,
}));

const WEB = 'web-123.apps.googleusercontent.com';
const IOS = 'ios-456.apps.googleusercontent.com';

type Mod = typeof import('../googleNative');

/** Carga el módulo con estas variables de entorno (se leen al importarlo). */
function load(env: { web?: string; ios?: string }, os: 'ios' | 'android'): Mod {
  process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID = env.web ?? '';
  process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID = env.ios ?? '';
  Object.defineProperty(Platform, 'OS', { get: () => os, configurable: true });
  let mod!: Mod;
  jest.isolateModules(() => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    mod = require('../googleNative') as Mod;
  });
  return mod;
}

beforeEach(() => {
  jest.clearAllMocks();
  mockGoogle.hasPlayServices.mockResolvedValue(true);
  mockGoogle.signOut.mockResolvedValue(null);
  mockGoogle.signIn.mockResolvedValue({ type: 'success', data: { idToken: 'tok' } });
  mockAuth.signInWithIdToken.mockResolvedValue({ data: {}, error: null });
  jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(true);
});

describe('signInWithGoogleNative', () => {
  it('Android: hoja de Google → ID token → Supabase, y olvida la cuenta elegida', async () => {
    const { signInWithGoogleNative } = load({ web: WEB }, 'android');
    await expect(signInWithGoogleNative()).resolves.toEqual({ status: 'signed_in' });
    expect(mockGoogle.configure).toHaveBeenCalledWith({ webClientId: WEB });
    expect(mockAuth.signInWithIdToken).toHaveBeenCalledWith({ provider: 'google', token: 'tok' });
    expect(mockGoogle.signOut).toHaveBeenCalled();
  });

  it('sin ID de cliente web no hay flujo nativo (se usa el navegador)', async () => {
    const { signInWithGoogleNative } = load({}, 'android');
    await expect(signInWithGoogleNative()).resolves.toMatchObject({ status: 'unavailable' });
    expect(mockGoogle.signIn).not.toHaveBeenCalled();
  });

  it('iOS: exige el ID iOS y que la build tenga el esquema de URL', async () => {
    let mod = load({ web: WEB }, 'ios');
    await expect(mod.signInWithGoogleNative()).resolves.toMatchObject({ status: 'unavailable' });

    jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(false);
    mod = load({ web: WEB, ios: IOS }, 'ios');
    await expect(mod.signInWithGoogleNative()).resolves.toEqual({
      status: 'unavailable',
      reason: 'ios_scheme_missing',
    });
    expect(Linking.canOpenURL).toHaveBeenCalledWith('com.googleusercontent.apps.ios-456://');
    expect(mockGoogle.signIn).not.toHaveBeenCalled();

    jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(true);
    mod = load({ web: WEB, ios: IOS }, 'ios');
    await expect(mod.signInWithGoogleNative()).resolves.toEqual({ status: 'signed_in' });
    expect(mockGoogle.configure).toHaveBeenCalledWith({ webClientId: WEB, iosClientId: IOS });
  });

  it('cerrar la hoja es una cancelación (no abre el navegador)', async () => {
    const { signInWithGoogleNative } = load({ web: WEB }, 'android');
    mockGoogle.signIn.mockResolvedValue({ type: 'cancelled', data: null });
    await expect(signInWithGoogleNative()).resolves.toEqual({ status: 'cancelled' });
    expect(mockAuth.signInWithIdToken).not.toHaveBeenCalled();
  });

  it('un error de configuración (SHA-1, Supabase sin el ID) cae al navegador y no se reintenta', async () => {
    const { signInWithGoogleNative } = load({ web: WEB }, 'android');
    mockGoogle.signIn.mockRejectedValue(new Error('DEVELOPER_ERROR'));
    await expect(signInWithGoogleNative()).resolves.toMatchObject({ status: 'unavailable' });
    await expect(signInWithGoogleNative()).resolves.toMatchObject({ status: 'unavailable' });
    expect(mockGoogle.signIn).toHaveBeenCalledTimes(1);
  });

  it('Supabase rechaza el token (audiencia no autorizada): navegador', async () => {
    const { signInWithGoogleNative } = load({ web: WEB }, 'android');
    mockAuth.signInWithIdToken.mockResolvedValue({
      data: {},
      error: Object.assign(new Error('Unacceptable audience'), { name: 'AuthApiError' }),
    });
    await expect(signInWithGoogleNative()).resolves.toMatchObject({ status: 'unavailable' });
  });

  it('sin conexión el error se muestra (el navegador tampoco andaría)', async () => {
    const { signInWithGoogleNative } = load({ web: WEB }, 'android');
    const offline = Object.assign(new Error('Network'), { name: 'AuthRetryableFetchError' });
    mockAuth.signInWithIdToken.mockResolvedValue({ data: {}, error: offline });
    await expect(signInWithGoogleNative()).rejects.toBe(offline);
  });
});
