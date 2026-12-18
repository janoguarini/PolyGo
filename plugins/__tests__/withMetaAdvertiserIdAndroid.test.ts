import type { ExpoConfig } from 'expo/config';

import appConfig from '../../app.config';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const plugin = require('../withMetaAdvertiserIdAndroid') as {
  enableAdvertiserIdCollection: (manifest: Manifest) => Manifest;
  META_AD_ID_COLLECTION: string;
  META_AUTO_INIT: string;
};

type MetaData = { $: { 'android:name': string; 'android:value': string } };
type Manifest = {
  manifest: {
    $: Record<string, string>;
    application?: { $: Record<string, string>; 'meta-data'?: MetaData[] }[];
  };
};

const manifestWith = (metaData: MetaData[]): Manifest => ({
  manifest: {
    $: {},
    application: [{ $: { 'android:name': '.MainApplication' }, 'meta-data': metaData }],
  },
});
const valueOf = (m: Manifest, name = plugin.META_AD_ID_COLLECTION) =>
  m.manifest.application?.[0]?.['meta-data']?.filter((d) => d.$['android:name'] === name);

it('pisa el false que escribe el plugin de Meta (sin duplicar el meta-data)', () => {
  const m = plugin.enableAdvertiserIdCollection(
    manifestWith([
      {
        $: { 'android:name': 'com.facebook.sdk.AutoLogAppEventsEnabled', 'android:value': 'true' },
      },
      { $: { 'android:name': plugin.META_AD_ID_COLLECTION, 'android:value': 'false' } },
    ]),
  );
  expect(valueOf(m)).toEqual([
    { $: { 'android:name': plugin.META_AD_ID_COLLECTION, 'android:value': 'true' } },
  ]);
  // Lo demás del SDK no se toca (AutoLog + AdvertiserID + AutoInit agregado).
  expect(m.manifest.application?.[0]?.['meta-data']).toHaveLength(3);
});

it('lo agrega si no estaba', () => {
  expect(
    valueOf(plugin.enableAdvertiserIdCollection(manifestWith([])))?.[0]?.$['android:value'],
  ).toBe('true');
});

it('AutoInitEnabled: pisa el false del plugin de Meta sin duplicar, y lo agrega si no estaba', () => {
  const m = plugin.enableAdvertiserIdCollection(
    manifestWith([{ $: { 'android:name': plugin.META_AUTO_INIT, 'android:value': 'false' } }]),
  );
  expect(valueOf(m, plugin.META_AUTO_INIT)).toEqual([
    { $: { 'android:name': plugin.META_AUTO_INIT, 'android:value': 'true' } },
  ]);
  expect(
    valueOf(plugin.enableAdvertiserIdCollection(manifestWith([])), plugin.META_AUTO_INIT)?.[0]?.$[
      'android:value'
    ],
  ).toBe('true');
});

describe('app.config.ts', () => {
  const env = { ...process.env };
  afterEach(() => {
    process.env = { ...env };
  });
  const names = (c: ExpoConfig) => (c.plugins ?? []).map((p) => (Array.isArray(p) ? p[0] : p));
  const build = () =>
    appConfig({ config: { name: 'PolyGo', slug: 'polygo', plugins: [] } } as never) as ExpoConfig;

  it('con Meta: va ANTES de react-native-fbsdk-next (los mods del manifiesto corren al revés)', () => {
    process.env.META_APP_ID = '1';
    process.env.META_CLIENT_TOKEN = 't';
    const list = names(build());
    const mine = list.indexOf('./plugins/withMetaAdvertiserIdAndroid');
    expect(mine).toBeGreaterThanOrEqual(0);
    expect(mine).toBeLessThan(list.indexOf('react-native-fbsdk-next'));
  });

  it('sin Meta: no se agrega', () => {
    delete process.env.META_APP_ID;
    delete process.env.META_CLIENT_TOKEN;
    expect(names(build())).not.toContain('./plugins/withMetaAdvertiserIdAndroid');
  });
});
