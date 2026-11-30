// Genera los íconos de la app desde un arte cuadrado (512 px o más) que trae dibujada su propia
// tarjeta redondeada (borde brillante y esquinas más oscuras):
//   1. Limpia el arte: extiende el violeta de adentro hacia las esquinas y aplana el brillo del borde,
//      así iOS/Android lo recortan con su propia forma sin «ícono dentro de ícono».
//   2. Escala con Chromium (suavizado de alta calidad) y escribe:
//      assets/icon.png                      1024 · iOS y fallback (opaco, sin esquinas redondeadas)
//      assets/android-icon-foreground.png   1024 · arte en el 66 % central (zona siempre visible)
//      assets/android-icon-background.png   1024 · violeta del borde del arte
//      assets/favicon.png                     48 · web
//   node scripts/build-app-icon.cjs <arte.png>
// Necesita un Chromium de Playwright instalado (ms-playwright) y playwright-core resoluble.
const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');

const src = process.argv[2];
if (!src) {
  console.error('uso: node scripts/build-app-icon.cjs <arte.png>');
  process.exit(1);
}
const png = PNG.sync.read(fs.readFileSync(src));
const { width: W, height: H, data } = png;
if (W !== H) throw new Error('el arte tiene que ser cuadrado');

// Radio de la tarjeta dibujada: 22 % del lado (medido en el arte: borde en la diagonal a ~6,5 %).
const R = Math.round(W * 0.22);
const RIM = Math.round(W * 0.03); // ancho del brillo del borde
const get = (x, y) => {
  const i = (y * W + x) * 4;
  return [data[i], data[i + 1], data[i + 2]];
};
const out = Buffer.from(data);
const put = (x, y, c) => {
  const i = (y * W + x) * 4;
  out[i] = c[0];
  out[i + 1] = c[1];
  out[i + 2] = c[2];
  out[i + 3] = 255;
};
const clamp = (v) => Math.min(W - 1, Math.max(0, Math.round(v)));
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    // Esquinas: fuera del arco (menos el brillo) se copia el color de adentro sobre el mismo ángulo.
    const cx = x < R ? R : x >= W - R ? W - 1 - R : null;
    const cy = y < R ? R : y >= H - R ? H - 1 - R : null;
    if (cx !== null && cy !== null) {
      const dx = x - cx;
      const dy = y - cy;
      const d = Math.hypot(dx, dy);
      if (d > R - RIM) {
        const k = (R - RIM * 1.6) / d;
        put(x, y, get(clamp(cx + dx * k), clamp(cy + dy * k)));
      }
      continue;
    }
    // Bordes rectos: el brillo se reemplaza por el color justo adentro.
    if (y < RIM) put(x, y, get(x, RIM));
    else if (y >= H - RIM) put(x, y, get(x, H - 1 - RIM));
    else if (x < RIM) put(x, y, get(RIM, y));
    else if (x >= W - RIM) put(x, y, get(W - 1 - RIM, y));
  }
}
const clean = new PNG({ width: W, height: H });
out.copy(clean.data);
const cleanB64 = PNG.sync.write(clean).toString('base64');

// Color del fondo de Android: promedio del borde ya limpio.
let r = 0, g = 0, b = 0, n = 0;
for (let i = 0; i < W; i += 4) {
  for (const [x, y] of [[i, RIM], [i, H - 1 - RIM], [RIM, i], [W - 1 - RIM, i]]) {
    const c = get(clamp(x), clamp(y));
    r += c[0]; g += c[1]; b += c[2]; n++;
  }
}
const bg = `rgb(${Math.round(r / n)},${Math.round(g / n)},${Math.round(b / n)})`;
const hex = '#' + [r, g, b].map((v) => Math.round(v / n).toString(16).padStart(2, '0')).join('').toUpperCase();

(async () => {
  const { chromium } = require(require.resolve('playwright-core', { paths: [process.cwd(), ...(process.env.NODE_PATH || '').split(path.delimiter)] }));
  const dir = path.join(process.env.LOCALAPPDATA || '', 'ms-playwright');
  const build = fs.readdirSync(dir).filter((d) => /^chromium-\d+$/.test(d)).sort().pop();
  const browser = await chromium.launch({ executablePath: path.join(dir, build, 'chrome-win64', 'chrome.exe') });
  const page = await browser.newPage();
  const render = (size, inner, background) =>
    page.evaluate(
      async ({ b64, size, inner, background }) => {
        const img = new Image();
        img.src = 'data:image/png;base64,' + b64;
        await img.decode();
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const ctx = c.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        if (background) {
          ctx.fillStyle = background;
          ctx.fillRect(0, 0, size, size);
        }
        if (inner > 0) {
          const s = Math.round(size * inner);
          const o = Math.round((size - s) / 2);
          ctx.drawImage(img, o, o, s, s);
        }
        return c.toDataURL('image/png').split(',')[1];
      },
      { b64: cleanB64, size, inner, background },
    );
  const write = (file, b64) => fs.writeFileSync(path.join('assets', file), Buffer.from(b64, 'base64'));
  write('icon.png', await render(1024, 1, bg));
  // 72 dp visibles de 108 dp: el arte entero entra en cualquier máscara (círculo, squircle, etc.).
  write('android-icon-foreground.png', await render(1024, 72 / 108, null));
  write('android-icon-background.png', await render(1024, 0, bg));
  write('favicon.png', await render(48, 1, bg));
  await browser.close();
  console.log('listo · fondo Android', hex);
})();
