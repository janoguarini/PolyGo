// Recorta piezas de una hoja de arte (PNG con transparencia) y las deja en el tamaño del catálogo.
//   node scripts/extract-catalog-art.cjs <hoja.png> <ancho> <alto> <salida1.png> [salida2.png ...]
// Las piezas se detectan como los N bloques sólidos más grandes (alfa ≥ 128), se ordenan por fila
// (de arriba abajo) y dentro de la fila de izquierda a derecha, y se asignan a las salidas en ese orden.
// Cada pieza: se recorta su caja (+ margen de brillo), se borra lo que pertenezca a otra pieza, se
// escala para entrar en ancho × alto (con 2 % de margen, sin deformar) y se centra. Escalado por área
// (promedio ponderado por alfa). No redibuja nada.
const fs = require('fs');
const { PNG } = require('pngjs');

const [sheetFile, wArg, hArg, ...outs] = process.argv.slice(2);
const W = Number(wArg);
const H = Number(hArg);
const src = PNG.sync.read(fs.readFileSync(sheetFile));
const { width: sw, height: sh, data } = src;
const alpha = (i) => data[i * 4 + 3];

// Bloques sólidos (alfa ≥ 128, 8-vecinos).
const label = new Int32Array(sw * sh).fill(-1);
const comps = [];
for (let s = 0; s < sw * sh; s++) {
  if (label[s] !== -1 || alpha(s) < 128) continue;
  const id = comps.length;
  let n = 0, x0 = sw, y0 = sh, x1 = 0, y1 = 0;
  const stack = [s];
  label[s] = id;
  while (stack.length) {
    const i = stack.pop();
    n++;
    const x = i % sw, y = (i - x) / sw;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= sw || ny >= sh) continue;
        const j = ny * sw + nx;
        if (label[j] === -1 && alpha(j) >= 128) {
          label[j] = id;
          stack.push(j);
        }
      }
  }
  comps.push({ id, n, x0, y0, x1, y1 });
}
const pieces = comps.sort((a, b) => b.n - a.n).slice(0, outs.length);
if (pieces.length < outs.length) throw new Error(`sólo encontré ${pieces.length} piezas`);
// Orden de lectura: filas por centro vertical (tolerancia = media altura), luego x.
const meanH = pieces.reduce((s, p) => s + (p.y1 - p.y0), 0) / pieces.length;
pieces.sort((a, b) => {
  const ca = (a.y0 + a.y1) / 2, cb = (b.y0 + b.y1) / 2;
  if (Math.abs(ca - cb) > meanH / 2) return ca - cb;
  return a.x0 - b.x0;
});
const ids = new Set(pieces.map((p) => p.id));

pieces.forEach((p, k) => {
  const pad = Math.round(Math.max(p.x1 - p.x0, p.y1 - p.y0) * 0.03);
  const cx0 = Math.max(0, p.x0 - pad), cy0 = Math.max(0, p.y0 - pad);
  const cx1 = Math.min(sw - 1, p.x1 + pad), cy1 = Math.min(sh - 1, p.y1 + pad);
  const cw = cx1 - cx0 + 1, ch = cy1 - cy0 + 1;
  // Recorte, sin lo sólido de otras piezas.
  const crop = new Float64Array(cw * ch * 4);
  for (let y = 0; y < ch; y++)
    for (let x = 0; x < cw; x++) {
      const i = (cy0 + y) * sw + (cx0 + x);
      const other = label[i] !== -1 && label[i] !== p.id && ids.has(label[i]);
      for (let c = 0; c < 4; c++) crop[(y * cw + x) * 4 + c] = other ? 0 : data[i * 4 + c];
    }
  const scale = Math.min((W * 0.98) / cw, (H * 0.98) / ch);
  const tw = Math.round(cw * scale), th = Math.round(ch * scale);
  const ox = Math.floor((W - tw) / 2), oy = Math.floor((H - th) / 2);
  const out = new PNG({ width: W, height: H });
  for (let y = 0; y < th; y++)
    for (let x = 0; x < tw; x++) {
      // Promedio por área de la caja de origen, ponderado por alfa.
      const sx0 = x / scale, sx1 = (x + 1) / scale, sy0 = y / scale, sy1 = (y + 1) / scale;
      let r = 0, g = 0, b = 0, a = 0, cnt = 0;
      for (let yy = Math.floor(sy0); yy < Math.min(ch, Math.ceil(sy1)); yy++)
        for (let xx = Math.floor(sx0); xx < Math.min(cw, Math.ceil(sx1)); xx++) {
          const q = (yy * cw + xx) * 4;
          const al = crop[q + 3];
          r += crop[q] * al;
          g += crop[q + 1] * al;
          b += crop[q + 2] * al;
          a += al;
          cnt++;
        }
      const o = ((oy + y) * W + ox + x) * 4;
      out.data[o] = a ? Math.round(r / a) : 0;
      out.data[o + 1] = a ? Math.round(g / a) : 0;
      out.data[o + 2] = a ? Math.round(b / a) : 0;
      out.data[o + 3] = cnt ? Math.round(a / cnt) : 0;
    }
  fs.writeFileSync(outs[k], PNG.sync.write(out, { colorType: 6 }));
  console.log(`${outs[k].split(/[\\/]/).pop()}: pieza ${k + 1} (${p.x0},${p.y0})-(${p.x1},${p.y1}) → ${tw}×${th} en ${W}×${H}`);
});
