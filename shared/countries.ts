/**
 * Todos los países (ISO 3166-1 alfa-2 + Kosovo) para profiles.region. Los nombres por idioma salen de
 * countries.generated.ts (scripts/build-countries.mjs, CLDR).
 */
import {
  ALPHA3_TO_ALPHA2,
  COUNTRY_CODES,
  COUNTRY_NAMES,
  COUNTRY_ORDER,
  type CountryCode,
  type CountryLanguage,
} from './countries.generated';

export { COUNTRY_CODES, COUNTRY_ORDER, type CountryCode, type CountryLanguage };

const CODES = new Set<string>(COUNTRY_CODES);

export function isCountryCode(code: string | null | undefined): code is CountryCode {
  return !!code && CODES.has(code);
}

/** Nombre del país en ese idioma; undefined si el código no es un país conocido. */
export function countryNameIn(lang: CountryLanguage, code: string): string | undefined {
  return isCountryCode(code) ? COUNTRY_NAMES[lang][code] : undefined;
}

/** Un código de país de la tienda o del teléfono (alfa-2 o alfa-3, cualquier mayúscula) → alfa-2. */
export function toCountryCode(raw: string | null | undefined): CountryCode | null {
  const code = raw?.trim().toUpperCase();
  if (!code) return null;
  if (code.length === 3) return ALPHA3_TO_ALPHA2[code] ?? null;
  return isCountryCode(code) ? code : null;
}

/**
 * País del jugador (profiles.region): no se elige a mano. Primero la región del teléfono (Ajustes →
 * Idioma y región) y, si no hay, la cuenta de App Store / Google Play. La tienda va segunda porque
 * suele equivocarse: TestFlight/Sandbox siempre dicen «USA» y mucha gente en Latinoamérica usa una
 * cuenta de EE. UU. Sólo países reales de la lista (no «419», «001», etc.).
 */
export function detectCountry(
  storeCountry: string | null | undefined,
  deviceRegions: readonly (string | null | undefined)[],
): CountryCode | null {
  for (const raw of deviceRegions) {
    const code = toCountryCode(raw);
    if (code) return code;
  }
  return toCountryCode(storeCountry);
}
