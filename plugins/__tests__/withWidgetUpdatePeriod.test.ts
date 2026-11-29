import appJson from '../../app.json';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const plugin = require('../withWidgetUpdatePeriod') as {
  setUpdatePeriod: (xml: string, ms?: number) => string;
  UPDATE_PERIOD_MS: number;
  WIDGET_INFO_FILES: string[];
};

const XML = `<appwidget-provider
  android:minWidth="110dp"
  android:updatePeriodMillis="0"
  android:widgetCategory="home_screen" />`;

it('pone 30 min (mínimo de Android) en vez de "nunca"', () => {
  expect(plugin.UPDATE_PERIOD_MS).toBe(1_800_000);
  expect(plugin.setUpdatePeriod(XML)).toContain('android:updatePeriodMillis="1800000"');
  expect(plugin.setUpdatePeriod(XML)).not.toContain('updatePeriodMillis="0"');
});

it('falla si expo-widgets cambió el formato (no adivina)', () => {
  expect(() => plugin.setUpdatePeriod('<appwidget-provider />')).toThrow(/updatePeriodMillis/);
});

it('sólo Palabra y Racha (Pregunta rápida no necesita redibujarse sola)', () => {
  expect(plugin.WIDGET_INFO_FILES).toEqual(['polygo_word_info.xml', 'polygo_streak_info.xml']);
});

it('en app.json va ANTES de expo-widgets (los dangerous mods corren al revés)', () => {
  const names = appJson.expo.plugins.map((p: unknown) => (Array.isArray(p) ? p[0] : p));
  const mine = names.indexOf('./plugins/withWidgetUpdatePeriod');
  expect(mine).toBeGreaterThanOrEqual(0);
  expect(mine).toBeLessThan(names.indexOf('expo-widgets'));
});
