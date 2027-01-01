import { INTERFACE_LANGUAGES } from '@/i18n';

import { formatPolys } from '../formatPolys';
import { bestValue, defaultPack, PACKS_WITHOUT_PRICES, packForAmount } from '../packs';

const priced = (prices: (number | null)[], currency = 'USD') =>
  PACKS_WITHOUT_PRICES.map((p, i) => ({
    ...p,
    price: prices[i]!,
    priceString: prices[i] === null ? null : `${currency} ${prices[i]}`,
    currencyCode: prices[i] === null ? null : currency,
  }));

describe('«Rinde más»', () => {
  it('sale del precio de la tienda, en cualquier moneda', () => {
    expect(bestValue(priced([0.99, 2.99, 4.99, 9.99, 19.99]))).toBe('polygo_polys_5000');
    expect(bestValue(priced([4300, 12900, 19900, 43000, 99900], 'COP'))).toBe('polygo_polys_1150');
  });
  it('no va si falta un precio, si no hay ninguno o si empatan', () => {
    expect(bestValue(PACKS_WITHOUT_PRICES)).toBeNull();
    expect(bestValue(priced([0.99, null, 4.99, 9.99, 19.99]))).toBeNull();
    expect(bestValue(priced([2, 6.5, 11.5, 24, 50]))).toBeNull();
  });
});

it('el pack del principio es el de 1150 o, si la tienda no lo trae, el primero con precio', () => {
  expect(defaultPack(priced([0.99, 2.99, 4.99, 9.99, 19.99]))).toBe('polygo_polys_1150');
  expect(defaultPack(priced([null, 2.99, null, 9.99, 19.99]))).toBe('polygo_polys_650');
  expect(defaultPack(PACKS_WITHOUT_PRICES)).toBe('polygo_polys_1150');
});

it('el dibujo de lo acreditado es el del pack más grande que entra', () => {
  expect(packForAmount(1150)).toBe('polygo_polys_1150');
  expect(packForAmount(850)).toBe('polygo_polys_650');
});

it('los números llevan separador también con cuatro cifras', () => {
  expect(INTERFACE_LANGUAGES.map((l) => formatPolys(1150, l))).toEqual(
    INTERFACE_LANGUAGES.map(
      (l) => ({ es: '1.150', en: '1,150', fr: '1\u00a0150' })[l as 'es'] ?? '1.150',
    ),
  );
  expect(formatPolys(140, 'es')).toBe('140');
  expect(formatPolys(1234567, 'en')).toBe('1,234,567');
});
