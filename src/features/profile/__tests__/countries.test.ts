import { COUNTRY_CODES, COUNTRY_ORDER, countryNameIn, detectCountry, toCountryCode } from '@shared/countries';
import { COUNTRIES, flagEmoji } from '@shared/profile';

describe('países', () => {
  it('están todos (ISO 3166-1 + Kosovo), con nombre y bandera en cada idioma', () => {
    expect(COUNTRY_CODES.length).toBe(250);
    expect(COUNTRIES).toHaveLength(250);
    for (const lang of ['es', 'en', 'pt', 'it', 'fr'] as const) {
      expect(COUNTRY_ORDER[lang]).toHaveLength(250);
      for (const code of COUNTRY_CODES) expect(countryNameIn(lang, code)).toBeTruthy();
    }
    expect(countryNameIn('es', 'JP')).toBe('Japón');
    expect(countryNameIn('en', 'DE')).toBe('Germany');
    expect(countryNameIn('es', 'HK')).toBe('Hong Kong');
    expect(flagEmoji('AR')).toBe('🇦🇷');
  });

  it('orden alfabético en el idioma: en español, Alemania antes que Argentina', () => {
    const es = COUNTRY_ORDER.es;
    expect(es.indexOf('DE')).toBeLessThan(es.indexOf('AR'));
  });

  it('detección: primero la cuenta de la tienda (alfa-3 en iOS, alfa-2 en Android), si no el teléfono', () => {
    expect(toCountryCode('ARG')).toBe('AR');
    expect(toCountryCode('gbr')).toBe('GB');
    expect(toCountryCode('MX')).toBe('MX');
    expect(toCountryCode('XXX')).toBeNull();
    // La tienda manda aunque el teléfono diga otra cosa.
    expect(detectCountry('ARG', ['TV'])).toBe('AR');
    expect(detectCountry('US', ['AR'])).toBe('US');
    // Sin tienda (web, Expo Go, sin cuenta): la región del teléfono.
    expect(detectCountry(null, ['ar'])).toBe('AR');
    // es-419 (Latinoamérica) no es un país: se sigue buscando.
    expect(detectCountry(null, ['419', 'CL'])).toBe('CL');
    expect(detectCountry(null, ['001'])).toBeNull();
    expect(detectCountry(undefined, [])).toBeNull();
  });
});
