import type { ConfigContext, ExpoConfig } from 'expo/config';

import appConfig from '../../app.config';

const base = {
  name: 'PolyGo',
  slug: 'polygo',
  ios: { infoPlist: { LSApplicationQueriesSchemes: ['otra-app'] } },
  android: {},
} as ExpoConfig;
const build = (env: Record<string, string>) => {
  const before = process.env;
  process.env = { ...before, EAS_BUILD_PROFILE: '', EXPO_PUBLIC_EXPERIMENTS_FORCE: '', ...env };
  try {
    return appConfig({ config: base } as unknown as ConfigContext);
  } finally {
    process.env = before;
  }
};
const schemes = (c: ExpoConfig) => c.ios?.infoPlist?.LSApplicationQueriesSchemes;

describe('app.config: compartir en Instagram', () => {
  it('puede preguntar por Instagram sin pisar los otros esquemas', () => {
    expect(schemes(build({}))).toEqual(expect.arrayContaining(['otra-app', 'instagram-stories']));
  });

  it('pasa el App ID de Meta y nunca el token', () => {
    const config = build({ META_APP_ID: '111222', META_CLIENT_TOKEN: 'secreto-de-prueba' });
    expect(config.extra?.metaAppId).toBe('111222');
    expect(JSON.stringify(config.extra)).not.toContain('secreto-de-prueba');
    expect(build({ META_APP_ID: '', META_CLIENT_TOKEN: '' }).extra?.metaAppId).toBeNull();
  });
});
