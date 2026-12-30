import data from './glyphs.generated.json';

/** Medir y dibujar Montserrat como trazos (scripts/build-share-glyphs.mjs). */
export type StoryFont = 'black' | 'bold';
interface Font {
  units: number;
  glyphs: Record<string, [advance: number, path: string]>;
}
const FONTS = data as unknown as Record<StoryFont, Font>;

export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

/** ¿Están todas las letras? Un nombre puede traer chino o emojis. */
export const canDraw = (text: string, font: StoryFont) =>
  [...text].every((ch) => FONTS[font].glyphs[ch]);

/** Ancho de avance a tamaño 1. */
export function measure(text: string, font: StoryFont = 'black'): number {
  const { units, glyphs } = FONTS[font];
  return [...text].reduce((w, ch) => w + (glyphs[ch]?.[0] ?? 0), 0) / units;
}

const round = (n: number) => Math.round(n * 10) / 10;

/** El texto como trazo: `x` es donde empieza y `y` la línea de base. */
export function outline(
  text: string,
  x: number,
  y: number,
  size: number,
  font: StoryFont = 'black',
) {
  const { units, glyphs } = FONTS[font];
  const k = size / units;
  let pen = x;
  let d = '';
  for (const ch of text) {
    const glyph = glyphs[ch];
    if (!glyph) continue;
    let isX = true;
    const from = pen;
    d += glyph[1].replace(/[MLQZ]|-?\d+/g, (token) => {
      if (/[MLQZ]/.test(token)) {
        isX = true;
        return token;
      }
      const v = isX ? from + Number(token) * k : y + Number(token) * k;
      isX = !isX;
      return String(round(v));
    });
    pen += glyph[0] * k;
  }
  return d;
}

const boxes = new Map<string, Box>();

/** La caja real de la tinta a tamaño 1, con la base en 0. */
export function ink(text: string, font: StoryFont = 'black'): Box {
  const key = `${font}:${text}`;
  const known = boxes.get(key);
  if (known) return known;
  const { units, glyphs } = FONTS[font];
  const box: Box = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
  let pen = 0;
  const add = (x: number, y: number) => {
    box.left = Math.min(box.left, pen + x);
    box.right = Math.max(box.right, pen + x);
    box.top = Math.min(box.top, y);
    box.bottom = Math.max(box.bottom, y);
  };
  for (const ch of text) {
    const glyph = glyphs[ch];
    if (!glyph) continue;
    let px = 0;
    let py = 0;
    for (const [, cmd, raw] of glyph[1].matchAll(/([MLQ])([^MLQZ]*)/g)) {
      const n = raw!.trim().split(/ /).map(Number) as [number, number, number, number];
      if (cmd === 'Q') {
        // Donde la curva cambia de dirección en cada eje.
        const [cx, cy, ex, ey] = n;
        const turn = (a: number, b: number, c: number) => {
          const t = (a - b) / (a - 2 * b + c);
          return t > 0 && t < 1 ? (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * c : a;
        };
        add(turn(px, cx, ex), turn(py, cy, ey));
        [px, py] = [ex, ey];
      } else [px, py] = n;
      add(px, py);
    }
    pen += glyph[0];
  }
  const unit = {
    left: box.left / units,
    top: box.top / units,
    right: box.right / units,
    bottom: box.bottom / units,
  };
  boxes.set(key, unit);
  return unit;
}
