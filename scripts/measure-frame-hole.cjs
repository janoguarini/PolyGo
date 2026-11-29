// Mide el hueco de un marco de perfil (PNG con el centro transparente): centro y radio del borde
// interior del aro, en fracciones como FRAME_ART (src/features/cosmetics/assets.ts):
// cx, cy = fracción de ancho / alto; r = fracción del ancho. 144 rayos desde el centro de la imagen
// hasta el primer píxel opaco; el centro es el promedio de esos puntos y el radio, la mediana.
//   node scripts/measure-frame-hole.cjs <marco.png> [...]
const fs = require('fs');
const { PNG } = require('pngjs');

for (const file of process.argv.slice(2)) {
  const png = PNG.sync.read(fs.readFileSync(file));
  const { width: w, height: h, data } = png;
  const pts = [];
  for (let k = 0; k < 144; k++) {
    const ang = (k / 144) * Math.PI * 2;
    for (let r = 4; r < Math.min(w, h) / 2; r++) {
      const x = Math.round(w / 2 + Math.cos(ang) * r);
      const y = Math.round(h / 2 + Math.sin(ang) * r);
      if (data[(y * w + x) * 4 + 3] >= 128) {
        pts.push([x, y]);
        break;
      }
    }
  }
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const d = pts.map(([x, y]) => Math.hypot(x - cx, y - cy)).sort((a, b) => a - b);
  const r = d[Math.floor(d.length / 2)];
  console.log(
    JSON.stringify({
      file: file.split(/[\\/]/).pop(),
      cx: +(cx / w).toFixed(4),
      cy: +(cy / h).toFixed(4),
      r: +(r / w).toFixed(4),
      aspect: +(h / w).toFixed(4),
      rays: pts.length,
    }),
  );
}
