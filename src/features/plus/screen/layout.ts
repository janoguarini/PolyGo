/**
 * Medidas de /plus (las de la muestra aprobada). Tres tamaños: el de siempre, el de teléfonos bajos como el
 * iPhone SE y el más chico. Se elige con el alto útil de verdad, sin las barras del teléfono; la letra nunca
 * baja de la de la muestra.
 */
const usual = {
  gap: 8,
  top: 4,
  bottom: 10,
  bar: 44,
  title: 23,
  titleLine: 32,
  fox: {
    lean: { height: 116, bottom: -34 },
    ranked: { height: 94, bottom: -8 },
    plus: { height: 86, bottom: -8 },
  },
  card: 118,
  cardPad: { top: 8, side: 14, bottom: 10 },
  cardRadius: 20,
  big: 50,
  bigLine: 48,
  label: 17,
  strip: 42,
  dot: 30,
  dotFont: 14,
  chest: 46,
  battery: { row: 62, width: 172, height: 50, inf: 58 },
  head: 26,
  row: 35,
  icon: 25,
  iconArt: 15,
  name: 15,
  inf: 28,
  tick: 21,
  planPad: 8,
  price: 20,
  priceLine: 26,
  note: true,
  when: 9,
  button: 56,
  cta: 18,
  ctaLine: 21,
  sub: 14,
  subLine: 17,
  buttonRadius: 18,
  fine: 8,
  fineLine: 16,
  links: 26,
};
export type PlusSizes = typeof usual;

const short: PlusSizes = {
  ...usual,
  gap: 5,
  top: 0,
  bottom: 5,
  bar: 38,
  title: 21,
  titleLine: 26,
  fox: {
    lean: { height: 98, bottom: -28 },
    ranked: { height: 80, bottom: -6 },
    plus: { height: 74, bottom: -6 },
  },
  card: 94,
  cardPad: { top: 4, side: 12, bottom: 5 },
  cardRadius: 18,
  big: 42,
  bigLine: 40,
  label: 16,
  strip: 38,
  dot: 28,
  dotFont: 13,
  chest: 41,
  battery: { row: 50, width: 156, height: 42, inf: 50 },
  head: 22,
  row: 31,
  icon: 22,
  iconArt: 13,
  name: 14,
  inf: 26,
  tick: 19,
  planPad: 5,
  price: 19,
  priceLine: 23,
  when: 6,
  button: 48,
  cta: 17,
  ctaLine: 19,
  sub: 13,
  subLine: 15,
  buttonRadius: 16,
  fine: 5,
  fineLine: 15,
  links: 22,
};
const shortest: PlusSizes = { ...short, row: 28, note: false };

const ROWS = 7;
/** Nombre del plan, «son X al mes» y la fecha del primer cobro. */
export const PLAN_NAME = 18;
export const PLAN_NOTE = 16;
export const WHEN_LINE = 18;

export const planHeight = (s: PlusSizes, unitBelow: boolean) =>
  4 +
  s.planPad * 2 +
  PLAN_NAME +
  s.priceLine +
  (s.note ? PLAN_NOTE : 0) +
  (unitBelow ? PLAN_NOTE : 0);

/** Lo que ocupa todo, sin aire de más. */
export const neededHeight = (s: PlusSizes, rows = ROWS, unitBelow = false) =>
  s.top +
  s.bar +
  s.titleLine +
  s.card +
  s.head +
  rows * s.row +
  planHeight(s, unitBelow) +
  WHEN_LINE +
  s.when * 2 +
  s.button +
  s.fine +
  s.fineLine +
  s.links +
  s.gap * 3 +
  s.bottom;

/** `tight`: ni en el más chico entran las siete filas; se saca «Repaso por tema». */
export function plusLayout(
  usable: number,
  unitBelow = false,
): { sizes: PlusSizes; tight: boolean } {
  for (const sizes of [usual, short, shortest])
    if (neededHeight(sizes, ROWS, unitBelow) <= usable) return { sizes, tight: false };
  return { sizes: shortest, tight: true };
}

/** Ancho aproximado de un importe en negrita (los de pesos colombianos o reales son largos). */
const amountWidth = (text: string, size: number) =>
  [...text].reduce(
    (w, c) => w + (/[\s.,'’]/.test(c) ? 0.3 : /[A-Z$€£¥]/.test(c) ? 0.68 : 0.62),
    0,
  ) * size;

/** ¿El importe con su «/año» entra en un renglón? Si no, «/año» baja al siguiente: la letra no se achica. */
export const unitFits = (price: string, unit: string, sizes: PlusSizes, inner: number) =>
  amountWidth(price, sizes.price) + amountWidth(unit, 13) <= inner;
