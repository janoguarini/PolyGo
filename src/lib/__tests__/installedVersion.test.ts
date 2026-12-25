import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { installedAppVersion } from '../clientInfo';

jest.mock('expo-constants', () => ({ __esModule: true, default: { expoConfig: {} } }));

const setConfig = (expoConfig: unknown) => Object.assign(Constants, { expoConfig });
const on = (os: 'ios' | 'android') => jest.replaceProperty(Platform, 'OS', os);

afterEach(() => jest.restoreAllMocks());

it('cada plataforma informa su propia versión; sin una propia, la general', () => {
  setConfig({ version: '1.0.0', android: { version: '1.0.1' }, ios: {} });
  on('android');
  expect(installedAppVersion()).toBe('1.0.1');
  on('ios');
  expect(installedAppVersion()).toBe('1.0.0');
});

it('sin configuración: null', () => {
  setConfig(null);
  expect(installedAppVersion()).toBeNull();
});
