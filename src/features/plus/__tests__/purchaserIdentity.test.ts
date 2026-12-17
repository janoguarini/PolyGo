import Purchases from 'react-native-purchases';

import {
  forgetPurchaser,
  identifyPurchaser,
  purchaserReady,
  releaseDeletedPurchaser,
  purchaserSignedIn,
} from '../purchases';

jest.mock('react-native', () => ({ Platform: { OS: 'ios' }, Linking: { openURL: jest.fn() } }));
jest.mock('expo-constants', () => ({
  __esModule: true,
  default: { executionEnvironment: 'standalone' },
  ExecutionEnvironment: { StoreClient: 'storeClient' },
}));
jest.mock('react-native-purchases', () => ({
  __esModule: true,
  default: { configure: jest.fn(), logIn: jest.fn(async () => ({})), logOut: jest.fn() },
}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));
jest.mock('../storeConfig', () => ({
  ...jest.requireActual('../storeConfig'),
  REVENUECAT_PUBLIC_KEYS: { ios: 'appl_test', android: 'goog_test' },
}));

const rc = Purchases as unknown as {
  configure: jest.Mock;
  logIn: jest.Mock;
  logOut: jest.Mock;
};

// Una sola secuencia: el SDK se configura una vez por arranque de la app (estado del módulo).
it('1 cuenta = 1 cliente: cerrar sesión no crea un anónimo y la próxima cuenta entra con logIn', async () => {
  await identifyPurchaser('user-a');
  expect(rc.configure).toHaveBeenCalledWith({ apiKey: 'appl_test', appUserID: 'user-a' });
  expect(await purchaserReady()).toBe(true);
  expect(purchaserSignedIn()).toBe(true);

  // Refrescar el token (mismo id): nada.
  await identifyPurchaser('user-a');
  expect(rc.configure).toHaveBeenCalledTimes(1);
  expect(rc.logIn).not.toHaveBeenCalled();

  // Cerrar sesión: sin logOut (crearía $RCAnonymousID) y sin compras ni anuncios a nombre de A.
  await forgetPurchaser();
  expect(rc.logOut).not.toHaveBeenCalled();
  expect(await purchaserReady()).toBe(false);
  expect(purchaserSignedIn()).toBe(false);

  // Volver a entrar con la misma cuenta: sin llamadas al SDK.
  await identifyPurchaser('user-a');
  expect(rc.logIn).not.toHaveBeenCalled();
  expect(await purchaserReady()).toBe(true);

  // Otra cuenta: directo de A a B.
  await forgetPurchaser();
  await identifyPurchaser('user-b');
  expect(rc.logIn).toHaveBeenCalledWith('user-b');
  expect(rc.configure).toHaveBeenCalledTimes(1);
  expect(await purchaserReady()).toBe(true);

  // Si logIn falla, no se compra a nombre de la cuenta anterior.
  rc.logIn.mockRejectedValueOnce(new Error('offline'));
  await forgetPurchaser();
  await identifyPurchaser('user-c');
  expect(await purchaserReady()).toBe(false);
  // El reintento la deja lista.
  await identifyPurchaser('user-c');
  expect(rc.logIn).toHaveBeenLastCalledWith('user-c');
  expect(await purchaserReady()).toBe(true);

  // Cuenta borrada: ahí sí se suelta el id (si no, el SDK volvería a crear su cliente).
  await releaseDeletedPurchaser();
  expect(rc.logOut).toHaveBeenCalledTimes(1);
  expect(await purchaserReady()).toBe(false);
  // La próxima cuenta entra con logIn (configure ya se llamó en este arranque).
  await identifyPurchaser('user-d');
  expect(rc.logIn).toHaveBeenLastCalledWith('user-d');
  expect(rc.configure).toHaveBeenCalledTimes(1);
  expect(await purchaserReady()).toBe(true);
});
