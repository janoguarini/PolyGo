/**
 * Prepara los 6 fondos del widget de racha (assets/widgets/streak/) a partir de las ilustraciones
 * originales (PNG de 1192×1320 o similares, con un borde de captura y esquinas redondeadas):
 *
 *   1. Detecta la tarjeta (los píxeles con color; el borde de captura es gris o negro) y se mete
 *      `RIM_INSET` px más para dejar afuera el brillo del borde.
 *   2. Rellena las esquinas redondeadas proyectando cada píxel de afuera sobre el arco (el widget
 *      tiene sus propias esquinas: así no queda ni un píxel del borde viejo).
 *   3. Lleva todo a la misma proporción (`OUT_W`×`OUT_H`): si sobra alto se recorta cielo de arriba
 *      (el zorro está abajo); si sobra ancho, por igual a los costados.
 *   4. JPEG `QUALITY`, sin transparencia. 940×1041 = 0,98 MP: por debajo del tope de 1 MP de los
 *      widgets de Android (más grande, Glance lo reduce a la mitad y se ve borroso) y suficiente
 *      para el widget grande de iOS.
 *
 * Uso: npx tsx scripts/build-streak-widget-images.ts <carpeta con 1.png … 6.png>
 * Los originales no se guardan en el repo (no duplicar imágenes): sólo la salida optimizada.
 */
import { mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import Jimp from 'jimp-compact';
import { PNG } from 'pngjs';

const ROOT = join(__dirname, '..');
const OUT_DIR = join(ROOT, 'assets/widgets/streak');
const OUT_W = 940;
const OUT_H = 1041;
const QUALITY = 86;
const RIM_INSET = 16;
/**
 * Esquinas. Las tarjetas tienen ~120 px de radio y un brillo de borde que sigue la curva.
 *   · Arriba (cielo liso): dentro de un cuadrado de TOP.radius px, lo que queda a más de TOP.keep px
 *     del centro del arco se reemplaza por el píxel del arco en la misma dirección.
 *   · Abajo (pasto, piso, flores): proyectar en abanico estira el dibujo; ahí se rellena en horizontal,
 *     con el píxel limpio más cercano de la misma fila, y en una zona chica (BOTTOM) que el redondeo del
 *     widget tapa casi entera.
 */
const TOP = { radius: 200, keep: 150 };
const BOTTOM = { radius: 110, keep: 85 };

/** Original → nombre de salida (estado-escena). */
const SOURCES: Record<string, string> = {
  '1.png': 'happy-mountain',
  '2.png': 'happy-confetti',
  '3.png': 'happy-park',
  '4.png': 'sad-room-rain',
  '5.png': 'sad-room-tea',
  '6.png': 'sad-park-rain',
};

type Rgba = [number, number, number, number];

const isCard = ([r, g, b]: Rgba) => Math.max(r, g, b) - Math.min(r, g, b) >= 45;

function cardBounds(png: PNG) {
  const { width: w, height: h, data } = png;
  const px = (x: number, y: number): Rgba => {
    const i = (y * w + x) * 4;
    return [data[i]!, data[i + 1]!, data[i + 2]!, data[i + 3]!];
  };
  // Varias líneas por lado: el límite es el más adentro (una línea puede caer en un píxel gris).
  const rows = [0.3, 0.4, 0.5, 0.6].map((f) => Math.floor(h * f));
  const cols = [0.35, 0.45, 0.55, 0.65].map((f) => Math.floor(w * f));
  const scan = (from: number, to: number, step: number, at: (i: number) => Rgba) => {
    let i = from;
    while (i !== to && !isCard(at(i))) i += step;
    return i;
  };
  return {
    left: Math.max(...rows.map((y) => scan(0, w - 1, 1, (x) => px(x, y)))),
    right: Math.min(...rows.map((y) => scan(w - 1, 0, -1, (x) => px(x, y)))),
    top: Math.max(...cols.map((x) => scan(0, h - 1, 1, (y) => px(x, y)))),
    bottom: Math.min(...cols.map((x) => scan(h - 1, 0, -1, (y) => px(x, y)))),
  };
}

/** Recorta la tarjeta (sin el borde) y rellena sus esquinas. Devuelve un PNG nuevo. */
function cleanCard(src: PNG): PNG {
  const b = cardBounds(src);
  const x0 = b.left + RIM_INSET;
  const y0 = b.top + RIM_INSET;
  const w = b.right - RIM_INSET - x0 + 1;
  const h = b.bottom - RIM_INSET - y0 + 1;
  const out = new PNG({ width: w, height: h });
  const limit = Math.floor(Math.min(w, h) / 4);
  const read = (x: number, y: number) => ((y0 + y) * src.width + (x0 + x)) * 4;
  for (let y = 0; y < h; y++) {
    const top = y < h / 2;
    const R = Math.min(top ? TOP.radius : BOTTOM.radius, limit);
    const keep = Math.min(top ? TOP.keep : BOTTOM.keep, R - 4);
    for (let x = 0; x < w; x++) {
      // Centro del arco de la esquina en la que cae (x, y), si cae en alguna.
      const cx = x < R ? R : x >= w - R ? w - 1 - R : null;
      const cy = y < R ? R : y >= h - R ? h - 1 - R : null;
      let sx = x;
      let sy = y;
      if (cx !== null && cy !== null) {
        const dx = x - cx;
        const dy = y - cy;
        const d = Math.hypot(dx, dy);
        if (d > keep) {
          if (top) {
            // El píxel del arco en la misma dirección (extiende el cielo hacia afuera).
            sx = Math.round(cx + (dx / d) * keep);
            sy = Math.round(cy + (dy / d) * keep);
          } else {
            // El píxel limpio más cercano de la misma fila (o el del borde del cuadrado).
            const reach = Math.abs(dy) < keep ? Math.sqrt(keep * keep - dy * dy) : 0;
            sx = Math.round(cx + Math.sign(dx) * reach);
          }
        }
      }
      const i = read(sx, sy);
      const o = (y * w + x) * 4;
      out.data[o] = src.data[i]!;
      out.data[o + 1] = src.data[i + 1]!;
      out.data[o + 2] = src.data[i + 2]!;
      out.data[o + 3] = 255;
    }
  }
  return out;
}

async function main() {
  const dir = process.argv[2];
  if (!dir) throw new Error('Uso: npx tsx scripts/build-streak-widget-images.ts <carpeta>');
  mkdirSync(OUT_DIR, { recursive: true });
  for (const [file, name] of Object.entries(SOURCES)) {
    const card = cleanCard(PNG.sync.read(readFileSync(join(dir, file))));
    const image = await Jimp.read(PNG.sync.write(card));
    const { width: w, height: h } = image.bitmap;
    const target = OUT_W / OUT_H;
    if (w / h < target) {
      // Sobra alto: se va cielo de arriba.
      const keepH = Math.round(w / target);
      image.crop(0, h - keepH, w, keepH);
    } else {
      const keepW = Math.round(h * target);
      image.crop(Math.floor((w - keepW) / 2), 0, keepW, h);
    }
    image.resize(OUT_W, OUT_H, Jimp.RESIZE_BICUBIC).quality(QUALITY);
    const out = join(OUT_DIR, `${name}.jpg`);
    await image.writeAsync(out);
    console.log(
      `${file} → ${name}.jpg (${w}×${h} → ${OUT_W}×${OUT_H}, ${Math.round(statSync(out).size / 1024)} KB)`,
    );
  }
}

void main();
