/** Medidas de «Invita amigos» (las de la muestra aprobada): la de siempre, la de teléfonos bajos y la mínima. */
const usual = {
  bar: 52,
  need: 30,
  needText: 15,
  needTop: 6,
  art: 170,
  title: 30,
  titleLine: 34,
  extra: 32,
  extraText: 14,
  extraIcon: 22,
  extraTop: 7,
  heroBottom: 6,
  pathTop: 16,
  node: 64,
  icon: 46,
  skin: 58,
  mid: 112,
  midTop: 8,
  how: 38,
  howIcon: 20,
  howGap: 6,
  howText: 14,
  howLine: 18,
  ring: 54,
  footTop: 8,
  button: 58,
  cta: 18,
  ctaLine: 22,
  code: 46,
};
export type InviteSizes = typeof usual;

const short: InviteSizes = {
  ...usual,
  bar: 46,
  need: 27,
  needText: 14,
  needTop: 0,
  art: 126,
  title: 25,
  titleLine: 28,
  extra: 28,
  extraText: 13,
  extraIcon: 18,
  extraTop: 5,
  pathTop: 11,
  node: 54,
  icon: 38,
  skin: 48,
  mid: 96,
  midTop: 4,
  how: 32,
  howGap: 4,
  howText: 13,
  howLine: 16,
  ring: 46,
  footTop: 5,
  code: 44,
};

const shortest: InviteSizes = {
  ...short,
  bar: 44,
  art: 82,
  title: 22,
  titleLine: 25,
  heroBottom: 3,
  mid: 88,
};

/** Alto de un botón de texto debajo del código. */
export const LINK = 44;
/** Aire mínimo abajo en teléfonos sin barra de inicio. */
export const MIN_BOTTOM = 4;

const total = (s: InviteSizes) =>
  s.bar +
  (s.needTop + s.need + s.art + s.titleLine + s.extraTop + s.extra + s.heroBottom) +
  (s.pathTop + s.node + 5 + 18) +
  s.mid +
  (s.footTop + s.button + s.code + MIN_BOTTOM);

/** `usable`: el alto sin la barra de estado ni la de inicio, ni lo que se suma al pie. Si no entra, se desplaza. */
export const inviteLayout = (usable: number): InviteSizes =>
  usable >= total(usual) ? usual : usable >= total(short) ? short : shortest;
