import app from '../../../app.json';

const ADD = 'NSPhotoLibraryAddUsageDescription';
const { infoPlist } = app.expo.ios as { infoPlist: Record<string, unknown> };
const locales = app.expo.locales as Record<string, string>;
const texts = Object.entries(locales).map(([language, path]) => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const file = require(`../../../${path.replace('./', '')}`) as { ios: Record<string, string> };
  return [language, file.ios] as const;
});

it('«Guardar imagen» del menú de compartir tiene su texto en los 5 idiomas', () => {
  expect(infoPlist[ADD]).toBeTruthy();
  expect(texts.map(([l]) => l).sort()).toEqual(['en', 'es', 'fr', 'it', 'pt-BR']);
  expect(new Set(texts.map(([, ios]) => ios[ADD])).size).toBe(5);
  expect(texts.every(([, ios]) => ios[ADD])).toBe(true);
});

it('todo permiso de app.json está traducido', () => {
  const keys = Object.keys(infoPlist).filter((k) => k.endsWith('UsageDescription'));
  for (const [language, ios] of texts)
    for (const key of keys)
      expect([language, key, Boolean(ios[key])]).toEqual([language, key, true]);
});
