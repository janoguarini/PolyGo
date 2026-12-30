import { TIERS, type TierId } from '@shared/ranking';

import { CROWN, INNER, SHIELD, gemPoints } from '@/design-system/rankEmblemGeometry';
import { TIER_COLORS } from '@/design-system/rankTheme';

import { canDraw, ink, measure, outline, type StoryFont } from './glyphs';

/**
 * La historia de un logro (1080x1920) como lista de capas, de atrás para adelante. Es una función pura: la
 * app la pinta con StoryCanvas y los tests comprueban que todo entre.
 * Arriba 250 px y abajo 340 px no llevan nada importante, porque Instagram los tapa.
 */
export const STORY_WIDTH = 1080;
export const STORY_HEIGHT = 1920;

/** Lo que se dibuja, ya con los textos en el idioma de la app. «|» = corte de renglón elegido a mano. */
export type StoryContent = { username: string | null } & (
  | { kind: 'streak'; days: number; rows: [string, string]; phrase: string; dare: string }
  | { kind: 'rank'; tier: TierId; intro: string; name: string; phrase: string; dare: string }
  | { kind: 'win'; title: string; sub: string; phrase: string; dare: string }
);

export type StoryImage =
  | 'logo'
  | 'fire3'
  | 'fire7'
  | 'fire14'
  | 'fire30'
  | 'polyArms'
  | 'polyWave'
  | 'polyPoint'
  | 'polyVictory'
  | 'polyBandana';

export type StoryLayer =
  | {
      type: 'path';
      d: string;
      fill?: string;
      opacity?: number;
      stroke?: string;
      strokeWidth?: number;
      transform?: string;
    }
  | { type: 'image'; name: StoryImage; x: number; y: number; width: number; height: number }
  /** `size` es el del diseño: el escudo mide `size / 92` por unidad de su dibujo y su centro es (50, 50). */
  | { type: 'emblem'; tier: TierId; cx: number; cy: number; size: number; angle: number }
  /** Un nombre con letras que Montserrat no tiene (chino, emojis): lo escribe el teléfono. */
  | {
      type: 'text';
      text: string;
      right: number;
      y: number;
      size: number;
      maxWidth: number;
      color: string;
    };

export interface StoryScene {
  /** Degradado circular: centro (540, 820), radio 1250. */
  background: [string, string];
  layers: StoryLayer[];
}

const INK = '#1A0B3D';
const NIGHT = '#0B0618';
const WHITE = '#FFFFFF';
const LEFT = 72;
const FULL = STORY_WIDTH - LEFT * 2;

/** Aire de cada pieza de Poly (assets/share, con el contorno y la sombra ya puestos): el dibujo sin contorno ni sombra. */
export const POLY_PAD = 60;
export const POLY_SIZE: Record<
  Extract<StoryImage, `poly${string}`>,
  [width: number, height: number]
> = {
  polyArms: [613, 520],
  polyWave: [433, 560],
  polyPoint: [494, 690],
  polyVictory: [451, 530],
  polyBandana: [599, 560],
};
/** El contorno blanco de las medidas del diseño: lo que hay entre la esquina de la pieza y Poly. */
const STICKER = 20;

const mix = (a: string, b: string, t: number) =>
  `#${[1, 3, 5]
    .map((i) =>
      Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`.toUpperCase();

/** El tamaño más grande, de a 1, con el que `text` entra en `max`. */
function fit(texts: string[], size: number, max: number, font: StoryFont = 'black') {
  const widest = Math.max(...texts.map((t) => measure(t, font)));
  let s = size;
  while (s > 1 && s * widest > max) s--;
  return s;
}

function write(
  text: string,
  x: number,
  y: number,
  size: number,
  fill: string,
  max = Infinity,
): StoryLayer {
  return { type: 'path', d: outline(text, x, y, fit([text], size, max)), fill };
}

/** Texto blanco con borde oscuro, para que se lea sobre el fuego. */
function outlined(text: string, x: number, y: number, size: number): StoryLayer[] {
  const d = outline(text, x, y, size);
  return [
    { type: 'path', d, stroke: INK, strokeWidth: 18 },
    { type: 'path', d, fill: WHITE },
  ];
}

/** Un texto llevado a un alto de tinta `height`, sin pasarse de `width`; (x, y) es su esquina de abajo. */
function fitted(
  text: string,
  x: number,
  y: number,
  width: number,
  height: number,
  centered = false,
) {
  const box = ink(text);
  const w = box.right - box.left;
  const size = Math.min(width / w, height / (box.bottom - box.top));
  const left = centered ? x - (w * size) / 2 : x;
  const at = (dy: number) =>
    outline(text, left - box.left * size, y - box.bottom * size + dy, size);
  return { at, top: y - (box.bottom - box.top) * size };
}

function shadowed(
  at: (dy: number) => string,
  dy: number,
  shadow: string,
  opacity: number,
  fill: string,
) {
  return [
    { type: 'path', d: at(dy), fill: shadow, opacity },
    { type: 'path', d: at(0), fill },
  ] satisfies StoryLayer[];
}

/**
 * Reparte la frase en renglones: elige la letra más grande y evita cortar una oración a la mitad.
 * Con «|» el reparto ya viene hecho.
 */
export function wrap(text: string, size: number, max: number, rows: 1 | 2 | 3) {
  let best = { score: -1, rows: [text], size: 0 };
  const consider = (candidate: string[]) => {
    const cap = candidate.length === 3 ? Math.min(size, 52) : size;
    const z = Math.min(cap, max / Math.max(...candidate.map((r) => measure(r))));
    const cuts = candidate.some((r) => /[.?] /.test(r));
    const score = z * (cuts ? 0.8 : 1) * (candidate.length < 3 ? 1 : 0.93);
    if (score > best.score + 0.01) best = { score, rows: candidate, size: Math.floor(z) };
  };
  if (text.includes('|')) consider(text.split('|'));
  else if (rows === 1) consider([text]);
  else {
    const words = text.split(' ');
    const join = (from: number, to?: number) => words.slice(from, to).join(' ');
    for (let i = 1; i < words.length; i++) consider([join(0, i), join(i)]);
    if (rows === 3) {
      for (let i = 1; i < words.length - 1; i++)
        for (let j = i + 1; j < words.length; j++) consider([join(0, i), join(i, j), join(j)]);
    }
  }
  return { rows: best.rows, size: best.size };
}

const n1 = (n: number) => Math.round(n * 10) / 10;

function roundRect(x: number, y: number, w: number, h: number, r: number) {
  const arc = (dx: number, dy: number) => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
  return `M${n1(x + r)} ${n1(y)}h${n1(w - 2 * r)}${arc(r, r)}v${n1(h - 2 * r)}${arc(-r, r)}h${n1(2 * r - w)}${arc(-r, -r)}v${n1(2 * r - h)}${arc(r, -r)}Z`;
}

/** La frase, en su cartel blanco apenas torcido. */
function sign(phrase: { rows: string[]; size: number }, x: number, y: number): StoryLayer[] {
  const { rows, size } = phrase;
  const w = Math.max(...rows.map((r) => measure(r))) * size + 72;
  const h = rows.length * size * 1.12 + 56;
  const transform = `rotate(-2 ${n1(x + w / 2)} ${n1(y + h / 2)})`;
  return [
    { type: 'path', d: roundRect(x, y + 12, w, h, 30), fill: NIGHT, opacity: 0.3, transform },
    { type: 'path', d: roundRect(x, y, w, h, 30), fill: WHITE, transform },
    {
      type: 'path',
      d: rows
        .map((r, i) => outline(r, x + 36, y + 28 + size * 0.86 + i * size * 1.12, size))
        .join(''),
      fill: INK,
      transform,
    },
  ];
}

/** Poly con `height` de alto; (x, y) es la esquina de su contorno blanco, como en las medidas del diseño. */
function poly(name: keyof typeof POLY_SIZE, height: number, x: number, y: number): StoryLayer {
  const [w, h] = POLY_SIZE[name];
  const k = height / h;
  return {
    type: 'image',
    name,
    x: x + STICKER - POLY_PAD * k,
    y: y + STICKER - POLY_PAD * k,
    width: (w + POLY_PAD * 2) * k,
    height: (h + POLY_PAD * 2) * k,
  };
}

function star(cx: number, cy: number, outer: number, inner: number, points: number) {
  return `M${Array.from({ length: points * 2 }, (_, i) => {
    const a = (i * Math.PI) / points;
    const r = i % 2 === 0 ? outer : inner;
    return `${n1(cx + r * Math.cos(a))} ${n1(cy + r * Math.sin(a))}`;
  }).join('L')}Z`;
}

function rays(cx: number, cy: number, r: number, count: number) {
  const half = Math.PI / count / 2;
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * 2 * Math.PI;
    const p = (s: number) => `${n1(cx + r * Math.cos(a + s))} ${n1(cy + r * Math.sin(a + s))}`;
    return `M${cx} ${cy}L${p(-half)}L${p(half)}Z`;
  }).join('');
}

/** Un desenfoque hecho con bordes apilados: sale igual en iPhone y en Android. */
const HALO_STEPS = 9;

/** El escudo de siempre, con contorno de sticker y una sombra suave detrás. */
function emblem(tier: TierId, cx: number, cy: number, size: number, border: number, angle: number) {
  const k = size / 92;
  const transform = `translate(${n1(cx)} ${n1(cy)}) rotate(${angle}) scale(${k.toFixed(4)}) translate(-50 -50)`;
  const line = (2 * border) / k;
  const halo = Array.from({ length: HALO_STEPS }, (_, i): StoryLayer => {
    const reach = 8 * (1 - i / HALO_STEPS);
    return {
      type: 'path',
      d: SHIELD,
      stroke: NIGHT,
      strokeWidth: 2 * reach,
      opacity: 0.026,
      transform,
    };
  });
  return [
    ...halo,
    { type: 'path', d: SHIELD, stroke: WHITE, strokeWidth: line, transform },
    ...(tier === 'grandmaster'
      ? [
          {
            type: 'path',
            d: CROWN,
            stroke: WHITE,
            strokeWidth: line,
            transform: `${transform} translate(0 -3)`,
          } satisfies StoryLayer,
        ]
      : []),
    { type: 'emblem', tier, cx, cy, size, angle },
  ] satisfies StoryLayer[];
}

/** El logo y PolyGo a la izquierda; el @usuario a la derecha, a la misma altura. Sin nombre, vacío. */
function head(username: string | null, color: string): StoryLayer[] {
  const layers: StoryLayer[] = [
    { type: 'image', name: 'logo', x: LEFT, y: 256, width: 112, height: 112 },
    write('PolyGo', 206, 336, 70, color),
  ];
  if (!username) return layers;
  const text = `@${username}`;
  const right = STORY_WIDTH - LEFT;
  if (!canDraw(text, 'bold'))
    return [...layers, { type: 'text', text, right, y: 332, size: 44, maxWidth: 420, color }];
  const size = fit([text], 44, 420, 'bold');
  const d = outline(text, right - measure(text, 'bold') * size, 332, size, 'bold');
  return [...layers, { type: 'path', d, fill: color }];
}

const STREAK_LOOK = {
  3: { background: ['#FFC24A', '#FF9F1C'], color: INK, fire: 'fire3' },
  7: { background: ['#FF9A3D', '#F96A12'], color: INK, fire: 'fire7' },
  14: { background: ['#FF6B5E', '#D81B3C'], color: WHITE, fire: 'fire14' },
  30: { background: ['#F0489B', '#A80F72'], color: WHITE, fire: 'fire30' },
} as const;

/** Cada una de las cuatro primeras rachas tiene su fuego; de 50 en adelante, todas el del día 7. */
function streakLook(days: number) {
  if (days < 7) return STREAK_LOOK[3];
  if (days < 14) return STREAK_LOOK[7];
  if (days < 30) return STREAK_LOOK[14];
  return days === 30 ? STREAK_LOOK[30] : STREAK_LOOK[7];
}

function streakScene(c: Extract<StoryContent, { kind: 'streak' }>): StoryScene {
  const look = streakLook(c.days);
  const one = c.days < 10;
  const many = c.days > 99;
  // De tres cifras en adelante el número y los textos suben, y Poly tiene su lugar.
  const up = many ? 44 : 0;
  const number = fitted(String(c.days), LEFT, many ? 960 : 1020, FULL, 600);
  const rowSize = fit(c.rows, 68, one ? 930 : 500);
  const [height, x, y] = one
    ? [690, 492, 440]
    : c.days < 50
      ? [560, 540, 860]
      : many
        ? [560, 570, 868]
        : [590, 545, 835];
  return {
    background: [...look.background],
    layers: [
      { type: 'image', name: look.fire, x: 0, y: 0, width: STORY_WIDTH, height: STORY_HEIGHT },
      ...head(c.username, look.color),
      ...shadowed(number.at, 18, INK, 0.45, WHITE),
      poly(!one && c.days < 50 ? 'polyWave' : 'polyPoint', height, x, y),
      ...outlined(c.rows[0], LEFT, 1118 - up, rowSize),
      ...outlined(c.rows[1], LEFT, 1192 - up, rowSize),
      ...(one
        ? sign(wrap(c.phrase, 62, 860, 1), LEFT, 1236)
        : sign(wrap(c.phrase, 58, 452, many ? 3 : 2), LEFT, 1230 - up)),
      ...outlined(c.dare, LEFT, 1520, fit([c.dare], 64, 930)),
    ],
  };
}

/** El nombre del rango en uno o dos renglones: «GRAN / MAESTRO», «GRÃO- / MESTRE». */
const nameRows = (name: string) => name.replace(/-/g, '- ').split(' ').filter(Boolean);

function rankScene(c: Extract<StoryContent, { kind: 'rank' }>): StoryScene {
  const { light, dark } = TIER_COLORS[c.tier];
  const layers: StoryLayer[] = [
    {
      type: 'path',
      d: SHIELD,
      fill: WHITE,
      opacity: 0.28,
      transform: 'translate(-235 240) scale(15.5)',
    },
    ...head(c.username, INK),
    write(c.intro, 74, 470, 64, INK, 930),
  ];

  const rows = nameRows(c.name);
  const capHeight = -ink('H').top;
  let y = 508;
  rows.forEach((row, i) => {
    const box = ink(row);
    const size = Math.min(
      FULL / (box.right - box.left),
      (rows.length > 1 && i === 0 ? 142 : 285) / capHeight,
    );
    // La tilde de una mayúscula necesita aire arriba.
    if (/[^\x00-\x7F]/.test(row)) y += i === 0 ? 30 : 6;
    const base = y + capHeight * size;
    const at = (dy: number) => outline(row, LEFT - box.left * size, base + dy, size);
    layers.push(...shadowed(at, 14, dark, 0.55, INK));
    y = base + 44;
  });

  const bottom = 1330;
  const room = bottom - y;
  const size = Math.min(room * 0.92, 540);
  const arms = c.tier === 'gold' || c.tier === 'emerald' || c.tier === 'master';
  const fox = arms ? 'polyArms' : 'polyBandana';
  const ratio = POLY_SIZE[fox][0] / POLY_SIZE[fox][1];
  let height = Math.min(room * 0.95, 560);
  while (height * ratio + STICKER * 2 > 600) height *= 0.97;
  const width = height * ratio + STICKER * 2;
  layers.push(
    ...emblem(c.tier, LEFT + size * 0.42, y + room * 0.46, size, 16, -8),
    poly(fox, height, STORY_WIDTH - 24 - width, bottom - (height + STICKER * 2) + 6),
    ...sign(wrap(c.phrase, 56, 800, 1), LEFT, 1256),
    write(c.dare, LEFT, 1520, 64, INK, 930),
  );
  return {
    background: [mix(light, WHITE, 0.12), c.tier === 'gold' ? '#F2B632' : mix(light, dark, 0.32)],
    layers,
  };
}

function winScene(c: Extract<StoryContent, { kind: 'win' }>): StoryScene {
  let title = fitted(c.title, LEFT, 690, FULL, Infinity);
  if (title.top < 405) title = fitted(c.title, STORY_WIDTH / 2, 690, Infinity, 285, true);
  const subSize = fit([c.sub], 58, FULL);
  const [w, h] = POLY_SIZE.polyVictory;
  return {
    background: ['#8B4DFF', '#5B1FD0'],
    layers: [
      { type: 'path', d: rays(540, 960, 1600, 14), fill: WHITE, opacity: 0.09 },
      ...head(c.username, WHITE),
      ...shadowed(title.at, 14, NIGHT, 0.4, '#FFC83D'),
      write(c.sub, 540 - (measure(c.sub) * subSize) / 2, 778, subSize, WHITE),
      { type: 'path', d: star(520, 1090, 318, 256, 18), fill: '#FFC83D' },
      poly('polyVictory', h, 520 - w / 2 - STICKER, 1068 - h / 2 - STICKER),
      ...emblem('bronze', 905, 1060, 220, 12, 10),
      ...sign(wrap(c.phrase, 62, 840, 1), LEFT, 1262),
      write(c.dare, LEFT, 1520, 64, WHITE, 930),
    ],
  };
}

export function storyScene(content: StoryContent): StoryScene {
  switch (content.kind) {
    case 'streak':
      return streakScene(content);
    case 'rank':
      return rankScene(content);
    case 'win':
      return winScene(content);
  }
}

/** El escudo en trazos, para comparar fuera de la app (en la app lo dibuja RankEmblem). */
export function emblemSvg(layer: Extract<StoryLayer, { type: 'emblem' }>): string {
  const { light, dark, accent } = TIER_COLORS[layer.tier];
  const k = layer.size / 92;
  const g = `<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1A1636"/><stop offset="1" stop-color="#0B0A1A"/></linearGradient></defs>`;
  const gem = gemPoints(TIERS.findIndex((t) => t.id === layer.tier));
  return `<g transform="translate(${layer.cx} ${layer.cy}) rotate(${layer.angle}) scale(${k}) translate(-50 -50)">${g}<path d="${SHIELD}" fill="url(#a)"/><path d="${INNER}" fill="url(#b)" stroke="${light}" stroke-width="1.5"/><polygon points="${gem}" fill="url(#a)" stroke="${accent}" stroke-width="1.5"/>${layer.tier === 'grandmaster' ? `<path d="${CROWN}" fill="${accent}" transform="translate(0 -3)"/>` : ''}</g>`;
}
