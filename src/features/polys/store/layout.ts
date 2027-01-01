/**
 * Medidas de «Comprar Polys» (las de la muestra aprobada): la de siempre, la de teléfonos bajos como el
 * iPhone SE y la más chica.
 */
const usual = {
  bar: 52,
  hero: 196,
  figure: 176,
  chipTop: 8,
  heroBottom: 10,
  packsTop: 9,
  gapY: 13,
  gapX: 8,
  radius: 18,
  high: { height: 140, art: 58, artGap: 4, bottom: 8, polys: 21, polysLine: 24 },
  low: { height: 104, art: 78, artGap: 0, bottom: 0, polys: 23, polysLine: 26 },
  extraLine: 16,
  price: 15,
  priceLine: 19,
  foot: 13,
  button: 58,
  cta: 18,
  ctaLine: 22,
  legalTop: 8,
  legalLine: 15,
  goal: 22,
  goalLine: 26,
  meter: 16,
  meterTop: 8,
  meterBottom: 7,
  winArt: 210,
  winFigure: 200,
};
export type StoreSizes = typeof usual;

const short: StoreSizes = {
  ...usual,
  bar: 46,
  hero: 0,
  figure: 112,
  heroBottom: 6,
  packsTop: 7,
  gapY: 12,
  gapX: 7,
  radius: 16,
  high: { height: 118, art: 46, artGap: 1, bottom: 5, polys: 19, polysLine: 21 },
  low: { height: 84, art: 66, artGap: 0, bottom: 0, polys: 21, polysLine: 23 },
  extraLine: 15,
  price: 14,
  priceLine: 17,
  foot: 10,
  button: 52,
  cta: 17,
  ctaLine: 20,
  legalTop: 6,
  legalLine: 14,
  goal: 20,
  goalLine: 23,
  meter: 14,
  meterTop: 5,
  meterBottom: 4,
  winArt: 160,
  winFigure: 160,
};

const shortest: StoreSizes = {
  ...short,
  figure: 88,
  chipTop: 4,
  high: { ...short.high, height: 106, art: 36 },
  low: { ...short.low, height: 74, art: 58 },
};

/** Aire mínimo debajo del aviso legal en teléfonos sin barra de inicio. */
export const MIN_BOTTOM = 10;

/** `usable`: el alto de la pantalla sin la barra de estado. Si no entra, se desplaza. */
export const storeLayout = (usable: number): StoreSizes =>
  usable >= 735 ? usual : usable >= 600 ? short : shortest;
