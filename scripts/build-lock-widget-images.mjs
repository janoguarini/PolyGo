// Prepara las 3 ilustraciones del widget de bloqueo y la Live Activity de racha
// (assets/widgets/lock/fox-{a,b,c}.png) a partir de los originales de 2172 × 724:
//   1. Las esquinas negras de fuera del rectángulo redondeado pasan a transparentes (relleno desde
//      cada esquina, sólo sobre píxeles casi negros: el violeta del dibujo nunca se toca).
//   2. Se reducen a la mitad (1086 × 362) promediando bloques de 2 × 2 (con el alfa ponderado).
// Los widgets de iOS tienen poca memoria: así cada imagen pesa una fracción del original.
//
//   node scripts/build-lock-widget-images.mjs <A.png> <B.png> <C.png>
// A = zorro con reloj de arena · B = zorro señalando · C = zorro corriendo (orden de la rotación).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'widgets', 'lock');
const NAMES = ['fox-a', 'fox-b', 'fox-c'];
const DARK = 40; // máx. de R, G y B para considerar un píxel «negro de esquina»

function clearCorners(png) {
  const { width: w, height: h, data } = png;
  const seen = new Uint8Array(w * h);
  const dark = (i) => data[i * 4] < DARK && data[i * 4 + 1] < DARK && data[i * 4 + 2] < DARK;
  const stack = [0, w - 1, (h - 1) * w, h * w - 1];
  let cleared = 0;
  while (stack.length) {
    const i = stack.pop();
    if (seen[i] || !dark(i)) continue;
    seen[i] = 1;
    data[i * 4 + 3] = 0;
    cleared++;
    const x = i % w;
    const y = (i - x) / w;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }
  return cleared;
}

function halve(src) {
  const w = Math.floor(src.width / 2);
  const h = Math.floor(src.height / 2);
  const out = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        const i = ((2 * y + dy) * src.width + (2 * x + dx)) * 4;
        const al = src.data[i + 3];
        r += src.data[i] * al;
        g += src.data[i + 1] * al;
        b += src.data[i + 2] * al;
        a += al;
      }
      const o = (y * w + x) * 4;
      out.data[o] = a ? Math.round(r / a) : 0;
      out.data[o + 1] = a ? Math.round(g / a) : 0;
      out.data[o + 2] = a ? Math.round(b / a) : 0;
      out.data[o + 3] = Math.round(a / 4);
    }
  }
  return out;
}

const inputs = process.argv.slice(2);
if (inputs.length !== 3) {
  console.error('uso: node scripts/build-lock-widget-images.mjs <A.png> <B.png> <C.png>');
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });
inputs.forEach((file, k) => {
  const src = PNG.sync.read(readFileSync(file));
  const cleared = clearCorners(src);
  const out = halve(src);
  const buf = PNG.sync.write(out, { colorType: 6 });
  writeFileSync(join(OUT, `${NAMES[k]}.png`), buf);
  console.log(`${NAMES[k]}.png ${out.width}×${out.height} ${Math.round(buf.length / 1024)} KB · esquinas: ${cleared} px`);
});
