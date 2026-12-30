/**
 * Los contornos de Montserrat que usan las historias de logros (src/features/share/story), como trazos.
 *
 * La imagen se dibuja con trazos y no con texto: así mide y sale igual en cualquier teléfono, sin esperar a
 * que cargue una fuente y sin que el tamaño de letra del sistema la mueva.
 *
 * Uso: node scripts/build-share-glyphs.mjs   (sólo si cambia assets/share/Montserrat-*.ttf)
 */
import { readFileSync, writeFileSync } from 'node:fs';

const CHARS = [
  ...Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)),
  ...Array.from({ length: 96 }, (_, i) => String.fromCharCode(160 + i)),
  ...'’‘“”–—…ŒœŸ\u202F',
];

function font(file) {
  const b = readFileSync(file);
  const tables = {};
  for (let i = 0; i < b.readUInt16BE(4); i++) {
    const at = 12 + i * 16;
    tables[b.toString('latin1', at, at + 4)] = b.readUInt32BE(at + 8);
  }
  const { head, hhea, hmtx, loca, glyf, cmap } = tables;
  const units = b.readUInt16BE(head + 18);
  const long = b.readInt16BE(head + 50) === 1;
  const metrics = b.readUInt16BE(hhea + 34);
  const offset = (g) => (long ? b.readUInt32BE(loca + g * 4) : b.readUInt16BE(loca + g * 2) * 2);
  const advance = (g) => b.readUInt16BE(hmtx + Math.min(g, metrics - 1) * 4);

  // cmap: el formato 4 (el plano básico) alcanza.
  let sub = null;
  for (let i = 0; i < b.readUInt16BE(cmap + 2); i++) {
    const at = cmap + b.readUInt32BE(cmap + 4 + i * 8 + 4);
    if (b.readUInt16BE(at) === 4) sub = at;
  }
  const segX2 = b.readUInt16BE(sub + 6);
  const glyphOf = (code) => {
    for (let i = 0; i < segX2; i += 2) {
      if (b.readUInt16BE(sub + 14 + i) < code) continue;
      const start = b.readUInt16BE(sub + 16 + segX2 + i);
      if (start > code) return 0;
      const delta = b.readUInt16BE(sub + 16 + segX2 * 2 + i);
      const rangeAt = sub + 16 + segX2 * 3 + i;
      const range = b.readUInt16BE(rangeAt);
      if (range === 0) return (code + delta) & 0xffff;
      const g = b.readUInt16BE(rangeAt + range + (code - start) * 2);
      return g === 0 ? 0 : (g + delta) & 0xffff;
    }
    return 0;
  };

  /** Contornos: listas de puntos {x, y, on}. */
  const contours = (g) => {
    if (offset(g) === offset(g + 1)) return [];
    let p = glyf + offset(g);
    const n = b.readInt16BE(p);
    p += 10;
    if (n < 0) {
      const out = [];
      for (let flags = 0x20; flags & 0x20;) {
        flags = b.readUInt16BE(p);
        const part = b.readUInt16BE(p + 2);
        p += 4;
        const words = flags & 1;
        const dx = words ? b.readInt16BE(p) : b.readInt8(p);
        const dy = words ? b.readInt16BE(p + 2) : b.readInt8(p + 1);
        p += words ? 4 : 2;
        let m = [1, 0, 0, 1];
        const f = () => ((p += 2), b.readInt16BE(p - 2) / 16384);
        if (flags & 8) m = ((s) => [s, 0, 0, s])(f());
        else if (flags & 0x40) m = [f(), 0, 0, f()];
        else if (flags & 0x80) m = [f(), f(), f(), f()];
        for (const c of contours(part))
          out.push(
            c.map(({ x, y, on }) => ({
              x: x * m[0] + y * m[2] + dx,
              y: x * m[1] + y * m[3] + dy,
              on,
            })),
          );
      }
      return out;
    }
    const ends = Array.from({ length: n }, (_, i) => b.readUInt16BE(p + i * 2));
    p += n * 2;
    p += 2 + b.readUInt16BE(p);
    const total = ends[n - 1] + 1;
    const flags = [];
    while (flags.length < total) {
      const f = b[p++];
      flags.push(f);
      if (f & 8) for (let r = b[p++]; r > 0; r--) flags.push(f);
    }
    const axis = (short, same) => {
      let v = 0;
      return flags.map((f) => {
        if (f & short) v += f & same ? b[p++] : -b[p++];
        else if (!(f & same)) v += ((p += 2), b.readInt16BE(p - 2));
        return v;
      });
    };
    const xs = axis(2, 16);
    const ys = axis(4, 32);
    const points = flags.map((f, i) => ({ x: xs[i], y: ys[i], on: (f & 1) === 1 }));
    return ends.map((end, i) => points.slice(i ? ends[i - 1] + 1 : 0, end + 1));
  };

  const path = (g) => {
    const out = [];
    for (const c of contours(g)) {
      const mid = (a, q) => ({ x: (a.x + q.x) / 2, y: (a.y + q.y) / 2, on: true });
      let pts = c;
      const first = pts.findIndex((q) => q.on);
      pts =
        first >= 0
          ? [...pts.slice(first), ...pts.slice(0, first)]
          : [mid(pts[0], pts.at(-1)), ...pts];
      const r = (v) => Math.round(v);
      out.push(['M', r(pts[0].x), r(-pts[0].y)]);
      for (let i = 1; i <= pts.length; i++) {
        const q = pts[i % pts.length];
        if (q.on) {
          if (i < pts.length) out.push(['L', r(q.x), r(-q.y)]);
          continue;
        }
        const next = pts[(i + 1) % pts.length];
        const to = next.on ? next : mid(q, next);
        out.push(['Q', r(q.x), r(-q.y), r(to.x), r(-to.y)]);
        if (next.on) i++;
      }
      out.push(['Z']);
    }
    return out.map(([k, ...v]) => k + v.join(' ')).join('');
  };

  const glyphs = {};
  for (const ch of CHARS) {
    const g = glyphOf(ch.codePointAt(0));
    if (g) glyphs[ch] = [advance(g), path(g)];
  }
  return { units, glyphs };
}

const dir = new URL('../assets/share/', import.meta.url);
const black = font(new URL('Montserrat-Black.ttf', dir));
const bold = font(new URL('Montserrat-Bold.ttf', dir));
writeFileSync(
  new URL('../src/features/share/story/glyphs.generated.json', import.meta.url),
  JSON.stringify({ black, bold }) + '\n',
);
console.log(Object.keys(black.glyphs).length, Object.keys(bold.glyphs).length, black.units);
