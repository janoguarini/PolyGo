import { INTERFACE_LANGUAGES, __setInterfaceLanguageForTests, getStrings } from '@/i18n';
import { rankedScreenStrings } from '@/i18n/screens/ranked';

import { seasonEndDate, seasonNumber } from '../season';

it('la temporada se ve en el idioma de la app, con el nombre viejo o el nuevo', () => {
  const shown = (name: string) =>
    INTERFACE_LANGUAGES.map((l) => {
      __setInterfaceLanguageForTests(l);
      return getStrings(rankedScreenStrings).season(seasonNumber(name)!);
    });
  const one = ['Temporada 1', 'Season 1', 'Temporada 1', 'Stagione 1', 'Saison 1'];
  expect(shown('Temporada Beta')).toEqual(one);
  expect(shown('Temporada 1')).toEqual(one);
  expect(seasonNumber('Temporada 12')).toBe(12);
  expect(seasonNumber('Copa de verano')).toBeNull();
});

it('termina el 1 de junio en cualquier huso horario', () => {
  expect(seasonEndDate('2027-06-02T02:59:59Z', 'es')).toBe('1 jun');
  expect(seasonEndDate('2027-06-02T02:59:59Z', 'en')).toBe('Jun 1');
});
