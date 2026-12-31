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
    expect(hint('es', 'skin-french')).toBe('Llega a Diamante en el Ranked de francés.');
    expect(hint('en', 'skin-french')).toBe('Reach Diamond in French Ranked.');
    expect(hint('pt-BR', 'skin-british')).toBe('Chegue ao Diamante no Ranked de inglês.');
    expect(hint('it', 'skin-chinese')).toBe('Raggiungi il rango Diamante in Ranked di cinese.');
    expect(hint('fr', 'skin-portuguese')).toBe('Atteins le rang Diamant en Ranked de portugais.');
  });

  it('en francés, «d’» ante vocal', () => {
    expect(hint('fr', 'skin-british')).toBe('Atteins le rang Diamant en Ranked d’anglais.');
    expect(hint('fr', 'skin-spanish')).toBe('Atteins le rang Diamant en Ranked d’espagnol.');
  });
});
