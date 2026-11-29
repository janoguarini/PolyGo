// Limpieza conservadora del arte del catálogo (primera versión generada a partir de hojas de
// conceptos). NO redibuja nada: sólo vuelve transparentes restos de la hoja.
//   1. Fragmentos sueltos que tocan el borde de la imagen y no son el dibujo principal (títulos de la
//      hoja, rayas separadoras, pedazos del ítem vecino).
//   2. Sólo en marcos: el «damero» gris de transparencia falsa que quedó dentro del aro, recorriendo
//      desde el centro únicamente píxeles grises (sin color); se frena en el aro de color.
// Los originales no se tocan: escribe en otra carpeta.
//
//   node scripts/clean-catalog-art.cjs <entrada> <salida>
const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');

const [inDir, outDir] = process.argv.slice(2);
if (!inDir || !outDir) {
  console.error('uso: node scripts/clean-catalog-art.cjs <entrada> <salida>');
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });

const SOLID = 16; // alfa mínimo para considerar un píxel «dibujado»

function components(png) {
  const { width: w, height: h, data } = png;
  const label = new Int32Array(w * h).fill(-1);
  const comps = [];
  for (let start = 0; start < w * h; start++) {
    if (label[start] !== -1 || data[start * 4 + 3] < SOLID) continue;
    const id = comps.length;
    const pixels = [];
    let border = false;
    const stack = [start];
    label[start] = id;
    while (stack.length) {
      const i = stack.pop();
      pixels.push(i);
      const x = i % w;
      const y = (i - x) / w;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) border = true;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const j = ny * w + nx;
          if (label[j] === -1 && data[j * 4 + 3] >= SOLID) {
            label[j] = id;
            stack.push(j);
          }
        }
    }
    comps.push({ pixels, border });
  }
  return comps;
}

function dropBorderDebris(png) {
  const comps = components(png);
  if (comps.length === 0) return 0;
  const main = comps.reduce((a, b) => (b.pixels.length > a.pixels.length ? b : a));
  let cleared = 0;
  for (const c of comps) {
    if (c === main) continue;
    // Restos de la hoja: tocan el borde, o son motas mínimas (< 0,05 % del dibujo principal).
    if (c.border || c.pixels.length < main.pixels.length * 0.002) {
      for (const i of c.pixels) png.data[i * 4 + 3] = 0;
      cleared += c.pixels.length;
    }
  }
  return cleared;
}

function clearFrameCenter(png) {
  const { width: w, height: h, data } = png;
  const gray = (i) => {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    return Math.max(r, g, b) - Math.min(r, g, b) < 28; // sin color: gris / blanco / negro
  };
  const cx = Math.floor(w / 2);
  const cy = Math.floor(h / 2);
  // Radio del hueco: mediana de la distancia desde el centro al primer píxel de COLOR del aro en 72
  // direcciones. El vaciado no sale de ese círculo: nunca toca lo de afuera aunque el aro tenga huecos.
  const hits = [];
  for (let k = 0; k < 72; k++) {
    const ang = (k / 72) * Math.PI * 2;
    for (let r = 4; r < Math.min(w, h) / 2; r++) {
      const x = Math.round(cx + Math.cos(ang) * r);
      const y = Math.round(cy + Math.sin(ang) * r);
      const i = y * w + x;
      // Primer píxel SÓLIDO de color: las motas semitransparentes del hueco no cuentan como aro.
      if (data[i * 4 + 3] >= 200 && !gray(i)) {
        hits.push(r);
        break;
      }
    }
  }
  hits.sort((a, b) => a - b);
  const limit = (hits[Math.floor(hits.length / 2)] ?? 0) - 2;
  const seen = new Uint8Array(w * h);
  const start = cy * w + cx;
  const stack = [start];
  seen[start] = 1;
  let cleared = 0;
  while (stack.length) {
    const i = stack.pop();
    const opaque = data[i * 4 + 3] >= SOLID;
    if (opaque) {
      // Frontera: el aro (sólido y con color). Se vacían grises y motas semitransparentes.
      if (!gray(i) && data[i * 4 + 3] >= 200) continue;
      data[i * 4 + 3] = 0;
      cleared++;
    }
    const x = i % w;
    const y = (i - x) / w;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      if ((nx - cx) ** 2 + (ny - cy) ** 2 > limit * limit) continue;
      const j = ny * w + nx;
      if (!seen[j]) {
        seen[j] = 1;
        stack.push(j);
      }
    }
  }
  return cleared;
}

for (const f of fs.readdirSync(inDir).filter((x) => x.endsWith('.png')).sort()) {
  const png = PNG.sync.read(fs.readFileSync(path.join(inDir, f)));
  const isFrame = f.startsWith('Marco ');
  const isBackground = f.startsWith('Fondo ');
  const center = isFrame ? clearFrameCenter(png) : 0;
  const debris = isBackground ? 0 : dropBorderDebris(png);
  fs.writeFileSync(path.join(outDir, f), PNG.sync.write(png, { colorType: isBackground ? 2 : 6 }));
  console.log(`${f}: restos del borde ${debris} px · centro ${center} px`);
}
