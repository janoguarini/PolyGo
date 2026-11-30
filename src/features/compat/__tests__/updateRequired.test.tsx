import { fireEvent, render, screen } from '@testing-library/react-native';
import * as Linking from 'expo-linking';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { resolveUpdateUrl } from '../storeUrl';
import { UpdateRequired } from '../UpdateRequired';
import type { ClientCompatibility } from '../status';

jest.mock('expo-linking', () => ({ openURL: jest.fn(() => Promise.resolve()) }));
jest.mock('@/design-system/imageData.generated', () => ({ mascotCelebrate: { uri: 'x' } }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const compat = (patch: Partial<ClientCompatibility> = {}): ClientCompatibility => ({
  status: 'update_required',
  installedVersion: '1.0.0',
  minVersion: '1.2.0',
  curriculumApi: 1,
  minCurriculumApi: 0,
  message: null,
  updateUrl: 'https://apps.apple.com/app/id123',
  ...patch,
});

describe('a dónde lleva «Actualizar ahora»', () => {
  it('primero el enlace del servidor', () => {
    expect(resolveUpdateUrl('https://x.test/app', 'ios', null)).toBe('https://x.test/app');
  });
  it('Android sin enlace: la ficha de Play con el paquete', () => {
    expect(
      resolveUpdateUrl(null, 'android', { android: { package: 'com.polygoidioma.app' } }),
    ).toBe('https://play.google.com/store/apps/details?id=com.polygoidioma.app');
    expect(
      resolveUpdateUrl(null, 'android', { android: { playStoreUrl: 'https://play.test/p' } }),
    ).toBe('https://play.test/p');
  });
  it('iOS sin enlace: el de app.json o, si no hay, la App Store', () => {
    expect(
      resolveUpdateUrl(null, 'ios', { ios: { appStoreUrl: 'https://apps.apple.com/app/id9' } }),
    ).toBe('https://apps.apple.com/app/id9');
    expect(resolveUpdateUrl(null, 'ios', {})).toBe('itms-apps://apps.apple.com');
  });
  it('web: el sitio, que tiene los enlaces a las tiendas', () => {
    expect(resolveUpdateUrl(null, 'web', {})).toBe('https://polygoidiomas.com');
    expect(resolveUpdateUrl(null, 'windows', {})).toBeNull();
  });
});

describe('pantalla de actualización', () => {
  beforeEach(() => {
    __setInterfaceLanguageForTests('es');
    jest.clearAllMocks();
  });

  it('título, novedades y un solo botón «Actualizar PolyGo» que lleva a la tienda (sin versiones)', async () => {
    const onRetry = jest.fn();
    await render(<UpdateRequired compat={compat()} onRetry={onRetry} />);
    expect(screen.getByText('¡Hay una versión nueva de PolyGo!')).toBeTruthy();
    expect(screen.queryByText('1.0.0')).toBeNull();
    expect(screen.queryByText('1.2.0')).toBeNull();
    expect(screen.queryByText(/quedan guardados/)).toBeNull();
    expect(screen.getByText(/Novedades/)).toBeTruthy();
    await fireEvent.press(screen.getByText(/Actualizar PolyGo/));
    expect(Linking.openURL).toHaveBeenCalledWith('https://apps.apple.com/app/id123');
    await fireEvent.press(screen.getByText('Ya actualicé, reintentar'));
    expect(onRetry).toHaveBeenCalled();
  });

  it('el mensaje propio del servidor sólo en español', async () => {
    await render(
      <UpdateRequired compat={compat({ message: 'Mensaje propio.' })} onRetry={jest.fn()} />,
    );
    expect(screen.getByText('Mensaje propio.')).toBeTruthy();
  });
});
