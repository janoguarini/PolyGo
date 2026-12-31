import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import appJson from '../../app.json';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const plugin = require('../withAndroidWidgetArt') as {
  writeWidgetArt: (projectRoot: string, androidRoot: string) => void;
  DRAWABLES: string[];
};

let android: string;
beforeAll(() => {
  android = mkdtempSync(join(tmpdir(), 'polygo-widget-art-'));
  plugin.writeWidgetArt(join(__dirname, '../..'), android);
});
afterAll(() => rmSync(android, { recursive: true, force: true }));

const res = (...parts: string[]) => join(android, 'app/src/main/res', ...parts);

it('crea todos los dibujos, con nombres válidos para Android', () => {
  const files = [...readdirSync(res('drawable-nodpi')), ...readdirSync(res('drawable'))];
  expect(files.map((f) => f.replace(/\.\w+$/, '')).sort()).toEqual([...plugin.DRAWABLES].sort());
  for (const f of files) expect(f).toMatch(/^[a-z][a-z0-9_]*\.(webp|xml)$/);
});

it('los fondos tienen esquinas redondeadas (también antes de Android 12)', () => {
  for (const f of readdirSync(res('drawable'))) {
    expect(readFileSync(res('drawable', f), 'utf8')).toMatch(/<corners android:radius="22dp"/);
  }
});

it('quedan protegidos del recorte de recursos y el plugin está registrado', () => {
  expect(existsSync(res('raw', 'polygo_widget_keep.xml'))).toBe(true);
  expect(appJson.expo.plugins).toContain('./plugins/withAndroidWidgetArt');
});
