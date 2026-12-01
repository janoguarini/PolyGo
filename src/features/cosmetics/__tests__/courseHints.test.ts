import { cosmeticById } from '@shared/cosmetics';

import { __setInterfaceLanguageForTests, getStrings, type InterfaceLanguage } from '@/i18n';

import { cosmeticStrings } from '../strings';

const hint = (lang: InterfaceLanguage, id: string) => {
  __setInterfaceLanguageForTests(lang);
  return getStrings(cosmeticStrings).unlockHint(cosmeticById(id)!);
};

afterAll(() => __setInterfaceLanguageForTests('es'));

describe('pistas de las skins de idioma: el idioma del curso en el idioma de la app', () => {
  it('cada interfaz nombra el idioma en su propio idioma', () => {
    expect(hint('es', 'skin-french')).toBe('Completa 12 unidades de Francés A2.');
    expect(hint('en', 'skin-french')).toBe('Complete 12 units of French A2.');
    expect(hint('pt-BR', 'skin-british')).toBe('Conclua 12 unidades de Inglês B2.');
    expect(hint('it', 'skin-chinese')).toBe('Completa 12 unità di Cinese A2.');
    expect(hint('fr', 'skin-portuguese')).toBe('Termine 12 unités de Portugais A2.');
  });

  it('en francés, «d’» ante vocal', () => {
    expect(hint('fr', 'skin-british')).toBe('Termine 12 unités d’Anglais B2.');
    expect(hint('fr', 'skin-spanish')).toBe('Termine 12 unités d’Espagnol A2.');
  });
});
