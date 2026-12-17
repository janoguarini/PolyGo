// Imágenes para compartir (1200×630) de cada página de curso: src/assets/img/og/<curso>.jpg.
// Necesita Playwright y un Chromium:  node website/tools/og-courses.cjs <ruta a node_modules con playwright> [chrome.exe]
// Volver a correrlo cuando cambien los cursos (catalog.json) o los textos de ogText (courses.mjs).
const { pathToFileURL } = require('node:url');
const { join } = require('node:path');
const { mkdirSync, readFileSync } = require('node:fs');

(async () => {
  const [, , pwDir, chrome] = process.argv;
  const { chromium } = require(join(pwDir, 'playwright'));
  const root = join(__dirname, '..');
  const src = join(root, 'src');
  const { loadCourses, ogText } = await import(pathToFileURL(join(root, 'courses.mjs')).href);
  const out = join(src, 'assets', 'img', 'og');
  mkdirSync(out, { recursive: true });
  // Todo embebido como data: (una página en blanco no puede cargar archivos locales).
  const MIME = { svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', woff2: 'font/woff2' };
  const asset = (p) => `data:${MIME[p.split('.').pop()]};base64,${readFileSync(join(src, 'assets', p)).toString('base64')}`;
  const fontCss = ['normal', 'italic']
    .map((st) => `@font-face{font-family:Nunito;font-style:${st};font-weight:600 900;src:url(${asset(`fonts/nunito-${st}-latin.woff2`)}) format('woff2')}`)
    .join('');
  const browser = await chromium.launch(chrome ? { executablePath: chrome } : {});
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const c of loadCourses(src)) {
    const t = ogText(c);
    await page.setContent(`<!doctype html><html lang="${t.lang}"><head><style>${fontCss}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:Nunito,sans-serif;color:#fff;
background:radial-gradient(circle at 78% 30%,rgba(232,121,249,.38),transparent 45%),radial-gradient(circle at 15% 90%,rgba(139,92,246,.45),transparent 50%),linear-gradient(135deg,#140b3a,#08061a 70%)}
.wrap{position:absolute;inset:0;padding:64px 72px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:14px;font-weight:900;font-size:34px}
.brand img{width:56px;height:56px;border-radius:14px}
.flag{width:105px;height:70px;border-radius:12px;margin-top:44px;box-shadow:0 10px 30px rgba(0,0,0,.4)}
h1{font-size:${t.title.length > 12 ? 78 : 110}px;line-height:1;font-weight:900;margin-top:22px;letter-spacing:-1px}
.sub{font-size:40px;font-weight:800;color:#e4e0ff;margin-top:14px}
.stats{display:inline-flex;margin-top:22px;padding:10px 22px;border-radius:999px;background:rgba(139,92,246,.25);border:2px solid rgba(167,139,250,.5);font-size:28px;font-weight:800;align-self:flex-start}
.tag{position:absolute;left:72px;bottom:46px;font-size:30px;font-weight:900;color:#fbbf24}
.fox{position:absolute;right:40px;bottom:0;height:520px}
</style></head><body><div class="wrap">
<div class="brand"><img src="${asset('img/icon-192.png')}">PolyGo</div>
<img class="flag" src="${asset(`flags/${t.flag}.svg`)}">
<h1>${t.title}</h1><div class="sub">${t.sub}</div><div class="stats">${t.stats}</div>
<div class="tag">${t.tag}</div></div>
<img class="fox" src="${asset(`img/fox/${t.fox}.webp`)}"></body></html>`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(out, `${c.code}.jpg`), type: 'jpeg', quality: 86 });
    console.log(c.code);
  }
  await browser.close();
})();
