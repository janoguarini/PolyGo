// Revisa website/dist después del build (node website/check.mjs):
// - cada página tiene el <html lang> de su carpeta, su canonical y, si existe en varios idiomas,
//   los hreflang de todas las versiones (+ x-default) y recíprocos;
// - todos los enlaces internos (href/src) llevan a un archivo que existe en dist, y los #ancla a un id;
// - el sitemap lista todas las páginas (salvo la 404) y nada que no exista;
// - en francés, espacio fino/duro antes de ? ! : ; y dentro de « » (no un espacio común);
// - la lista de espera: casilla de consentimiento, enlace a la política, etiquetas y aria-live.
// - la redirección de las portadas (redirect.mjs): idioma, tiendas, bots, elección a mano y parámetros.
// Sale con código 1 si encuentra algún problema.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

import { LOCALES } from './i18n.mjs';
import { LANG_KEY, rootRedirect, storeRedirect } from './redirect.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const config = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const siteUrl = (process.env.SITE_URL || config.siteUrl).replace(/\/+$/, '');
const problems = [];
const fail = (file, msg) => problems.push(`${file}: ${msg}`);
const storePlaceholders = new Set();
// Mismo criterio que build.mjs: «stores» sin ningún enlace de tienda sigue mostrando la lista.
const waitlistMode =
  (process.env.LAUNCH_MODE || config.launch?.mode || 'waitlist') === 'waitlist' ||
  !(
    process.env.APP_STORE_URL ||
    config.appStoreUrl ||
    process.env.PLAY_STORE_URL ||
    config.playStoreUrl
  );

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const files = walk(dist).map((p) => relative(dist, p).split('\\').join('/'));
const htmlFiles = files.filter((f) => f.endsWith('.html'));

/** Ruta pública de un archivo: «pt/index.html» → «/pt/», «pt/termos.html» → «/pt/termos». */
const urlPath = (file) => `/${file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')}`;
/** Archivo de dist para una ruta pública, o null si no existe. */
function fileFor(path) {
  const clean = decodeURIComponent(path.replace(/^\/+/, ''));
  for (const candidate of [clean, `${clean}.html`, `${clean.replace(/\/?$/, '/')}index.html`]) {
    if (candidate && files.includes(candidate.replace(/^\//, '')))
      return candidate.replace(/^\//, '');
  }
  if (clean === '') return files.includes('index.html') ? 'index.html' : null;
  return null;
}

const pages = new Map(htmlFiles.map((f) => [f, readFileSync(join(dist, f), 'utf8')]));
const idsOf = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
// La 404, las páginas de enlaces inteligentes (/invitar/, /logro/, /victoria/, /jugar/) y el enlace
// de descarga (/descargar/, /app/): noindex.
const UTILITY = new Set([
  '404.html',
  'descargar/index.html',
  'app/index.html',
  ...Object.keys(config.appLinks?.paths ?? {}).map((p) => `${p.slice(1)}/index.html`),
]);
const localeOf = (file) => LOCALES.find((l) => l.dir && file.startsWith(`${l.dir}/`)) ?? LOCALES[0];

for (const [file, html] of pages) {
  const path = urlPath(file);
  // Los artículos del blog viven en /blog/ pero cada uno está en su idioma (<html lang>).
  const locale = file.startsWith('blog/')
    ? (LOCALES.find((l) => l.lang === html.match(/<html lang="([^"]+)"/)?.[1]) ?? LOCALES[0])
    : localeOf(file);
  // La 404 y la página de enlaces de partida (/jugar/, noindex) no son páginas del sitio para buscadores.
  const is404 = UTILITY.has(file);
  // Blog: /blog/ y los índices por idioma (/en/blog/) no tienen versiones en otros idiomas.
  // Lo mismo los cursos (/cursos/, /en/courses/, /fr/cours/): cada página es para un público propio.
  const isBlog =
    file.startsWith('blog/') ||
    /^[a-z]{2}(-[A-Z]{2})?\/blog\//.test(file) ||
    /^(cursos|en\/courses|fr\/cours)\//.test(file);

  // Idioma y canonical.
  const lang = html.match(/<html lang="([^"]+)"/)?.[1];
  if (!isBlog && lang !== locale.lang)
    fail(file, `<html lang="${lang}"> y se esperaba "${locale.lang}"`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!is404 && canonical !== `${siteUrl}${path}`)
    fail(file, `canonical ${canonical} ≠ ${siteUrl}${path}`);
  if (html.includes('[completar:')) fail(file, 'tiene un dato sin completar ([completar: …])');

  // hreflang: todas las versiones + x-default, y cada una apunta de vuelta a esta.
  const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(
    (m) => [m[1], m[2]],
  );
  if (!is404 && !isBlog) {
    const langs = alts.map(([l]) => l);
    for (const l of [...LOCALES.map((x) => x.lang), 'x-default']) {
      if (langs.filter((x) => x === l).length !== 1)
        fail(file, `hreflang "${l}" aparece ${langs.filter((x) => x === l).length} veces`);
    }
    if (!alts.some(([l, href]) => l === locale.lang && href === `${siteUrl}${path}`))
      fail(file, 'falta el hreflang propio');
    for (const [l, href] of alts) {
      const target = fileFor(href.slice(siteUrl.length));
      if (!target) fail(file, `hreflang ${l} → ${href} no existe`);
      else if (!pages.get(target).includes(`href="${siteUrl}${path}"`))
        fail(file, `hreflang ${l} → ${href} no apunta de vuelta`);
    }
  }

  // Enlaces internos.
  const ids = idsOf(html);
  for (const [tag, attr, raw] of html.matchAll(/\s(href|src)="([^"]+)"[^>]*/g)) {
    // Botón de tienda sin enlace (el build ya avisa «Falta el enlace de …»): se cuenta aparte.
    if (raw === '#descargar' && tag.includes('data-store=')) {
      storePlaceholders.add(file);
      continue;
    }
    let ref = raw.replace(/&amp;/g, '&');
    if (/^(mailto:|tel:|data:|javascript:)/.test(ref)) continue;
    if (/^https?:\/\//.test(ref)) {
      if (!ref.startsWith(`${siteUrl}/`) && ref !== siteUrl) continue;
      ref = ref.slice(siteUrl.length) || '/';
    }
    const [pathPart, hash] = ref.split('#');
    const resolved = pathPart === '' ? path : new URL(pathPart, `https://x${path}`).pathname;
    const target = resolved === path && pathPart === '' ? file : fileFor(resolved.split('?')[0]);
    if (!target) {
      fail(file, `${attr}="${raw}" no existe en dist`);
      continue;
    }
    if (
      hash &&
      target.endsWith('.html') &&
      !(target === file ? ids : idsOf(pages.get(target))).has(hash)
    ) {
      fail(file, `${attr}="${raw}": no hay id="${hash}" en ${target}`);
    }
  }

  // Lista de espera: cada formulario con su casilla de consentimiento (obligatoria y sin marcar), el
  // enlace a la sección de la política de su idioma, etiqueta del email, trampa para bots y estado
  // anunciado (aria-live). Las portadas de todos los idiomas lo tienen mientras launch.mode = "waitlist".
  const waitlistForms = html.match(/<form class="wl"[\s\S]*?<\/form>/g) ?? [];
  if (
    waitlistMode &&
    !isBlog &&
    path === `/${locale.dir ? `${locale.dir}/` : ''}` &&
    !waitlistForms.length
  )
    fail(
      file,
      'launch.mode = "waitlist" y la portada no tiene el formulario de la lista de espera',
    );
  const privacyFile = `${locale.dir ? `${locale.dir}/` : ''}${locale.slugs.privacy}.html`;
  for (const form of waitlistForms) {
    const consent = form.match(/<input [^>]*name="consent"[^>]*>/)?.[0] ?? '';
    if (!/type="checkbox"/.test(consent) || !/\srequired/.test(consent))
      fail(file, 'lista de espera: falta la casilla de consentimiento obligatoria');
    if (/\schecked/.test(consent)) fail(file, 'lista de espera: la casilla no puede venir marcada');
    const consentId = consent.match(/id="([^"]+)"/)?.[1];
    if (!consentId || !form.includes(`<label for="${consentId}">`))
      fail(file, 'lista de espera: la casilla no tiene etiqueta');
    const emailId = form.match(/<input [^>]*id="([^"]+)"[^>]*name="email"/)?.[1];
    if (!emailId || !form.includes(`<label class="wl-sr" for="${emailId}">`))
      fail(file, 'lista de espera: el email no tiene etiqueta');
    const privacyLink = [...form.matchAll(/href="([^"#]*)#([^"]+)"/g)].find(([, p]) => {
      const resolved = new URL(p, `https://x${path}`).pathname;
      return fileFor(resolved) === privacyFile;
    });
    if (!privacyLink) fail(file, `lista de espera: falta el enlace a ${privacyFile}`);
    if (
      !/name="website"[^>]*tabindex="-1"/.test(form) ||
      !/class="wl-hp" aria-hidden="true"/.test(form)
    )
      fail(file, 'lista de espera: falta la trampa para bots oculta');
    if (!/role="status" aria-live="polite"/.test(form))
      fail(file, 'lista de espera: falta aria-live');
    if (!form.includes(`name="locale" value="${locale.code}"`) && !isBlog)
      fail(file, `lista de espera: el idioma enviado no es ${locale.code}`);
  }
  if (waitlistForms.length && (html.match(/assets\/waitlist\.js/g) ?? []).length !== 1)
    fail(file, 'lista de espera: assets/waitlist.js tiene que cargarse una vez');

  // Tipografía francesa: nada de espacio común antes de ? ! : ; ni dentro de « ».
  if (locale.code === 'fr') {
    const text = html
      .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/https?:\/\/\S+/g, '');
    for (const m of text.matchAll(/[^\s\u00a0\u202f(]( [?!:;]|« | »)/g))
      fail(file, `espacio común en «${m[0]}» (usar &nbsp;)`);
    const attrs = [...html.matchAll(/\s(?:content|alt|aria-label|title)="([^"]*)"/g)]
      .map((m) => m[1])
      .join('\n');
    for (const m of attrs.matchAll(/[^\s\u00a0\u202f]( [?!:;]|« | »)/g))
      fail(file, `atributo con espacio común en «${m[0]}»`);
  }
}

// Sitemap: todas las páginas, y sólo páginas que existen.
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs)
  if (!fileFor(loc.slice(siteUrl.length))) fail('sitemap.xml', `${loc} no existe`);
for (const file of htmlFiles) {
  if (UTILITY.has(file)) continue;
  if (!locs.includes(`${siteUrl}${urlPath(file)}`))
    fail('sitemap.xml', `falta ${siteUrl}${urlPath(file)}`);
}
for (const [, href] of sitemap.matchAll(/<xhtml:link [^>]*href="([^"]+)"/g)) {
  if (!fileFor(href.slice(siteUrl.length))) fail('sitemap.xml', `alternate ${href} no existe`);
}

// Redirección de las portadas: se corre el script de verdad con un navegador simulado.
const DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/143.0 Safari/537.36';
const ANDROID = 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/143.0 Mobile Safari/537.36';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1';
const GOOGLEBOT = 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';
const codeOf = (tag) => tag.replace(/^<script>|<\/script>$/g, '');
const storage = (data) => ({
  getItem: (k) => data[k] ?? null,
  setItem: (k, v) => {
    data[k] = String(v);
  },
});
/** Corre `tag` como si alguien abriera `path`; devuelve a dónde lo manda (null: se queda). */
function visit(tag, { langs, ua = DESKTOP, path = '/', referrer = '', local = {}, session = {}, blocked = false }) {
  const url = new URL(path, siteUrl);
  const jumps = [];
  const window = {
    navigator: { userAgent: ua, languages: langs, language: langs?.[0], maxTouchPoints: 0 },
    location: { host: url.host, search: url.search, hash: url.hash, replace: (to) => jumps.push(new URL(to, url).href) },
    document: { referrer, documentElement: { style: {} } },
    setTimeout: () => 0,
  };
  // Cookies bloqueadas: hasta leer window.localStorage tira error.
  for (const [name, data] of [['localStorage', local], ['sessionStorage', session]])
    Object.defineProperty(window, name, {
      get: () => {
        if (blocked) throw new Error('SecurityError');
        return storage(data);
      },
    });
  vm.runInNewContext(codeOf(tag), window);
  if (jumps.length > 1) throw new Error(`${jumps.length} saltos: ${jumps.join(' → ')}`);
  return jumps[0]?.replace(siteUrl, '') ?? null;
}
let redirectCases = 0;
function expectVisit(name, tag, opts, expected) {
  redirectCases += 1;
  let got;
  try {
    got = visit(tag, opts);
  } catch (e) {
    got = `error: ${e.message}`;
  }
  if (got !== expected) fail('redirección', `${name}: va a ${got} y se esperaba ${expected}`);
}
const headScripts = (html) => html.match(/<script>\(function\(\)\{try\{[\s\S]*?<\/script>/g) ?? [];

// En dist: la detección está sólo en «/», en un único script al principio del <head>.
for (const [file, html] of pages) {
  const detects = headScripts(html).filter((s) => s.includes('navigator.languages')).length;
  if (detects !== (file === 'index.html' ? 1 : 0)) fail(file, `${detects} scripts de detección de idioma`);
}
const rootHtml = pages.get('index.html') ?? '';
const rootScripts = headScripts(rootHtml);
if (rootScripts.length !== 1) fail('index.html', `${rootScripts.length} scripts de redirección (tiene que haber uno)`);
if (!/<head>\s*<script>\(function/.test(rootHtml)) fail('index.html', 'la redirección no es lo primero del <head>');
const rootScript = rootScripts[0] ?? '';

// Computadora, con el script publicado.
for (const [name, opts, expected] of [
  ['en-US', { langs: ['en-US', 'en'] }, '/en/'],
  ['pt-BR', { langs: ['pt-BR', 'pt'] }, '/pt/'],
  ['pt-PT', { langs: ['pt-PT'] }, '/pt/'],
  ['fr-CA', { langs: ['fr-CA'] }, '/fr/'],
  ['it-IT', { langs: ['it-IT'] }, '/it/'],
  ['es-AR', { langs: ['es-AR', 'es', 'en'] }, null],
  ['de-DE', { langs: ['de-DE', 'de'] }, '/en/'],
  ['de-DE y después español', { langs: ['de-DE', 'es'] }, null],
  ['sin idiomas informados', { langs: [] }, null],
  ['Googlebot', { langs: ['en-US'], ua: GOOGLEBOT }, null],
  ['?web', { langs: ['en-US'], path: '/?web' }, null],
  ['?utm&web=1', { langs: ['en-US'], path: '/?utm_source=x&web=1' }, null],
  ['utm y #', { langs: ['en-US'], path: '/?utm_source=ig&utm_medium=bio#faq' }, '/en/?utm_source=ig&utm_medium=bio#faq'],
  ['navegando dentro del sitio', { langs: ['en-US'], referrer: `${siteUrl}/blog/` }, null],
  ['desde Google', { langs: ['en-US'], referrer: 'https://www.google.com/' }, '/en/'],
  ['elegido español, navegador en inglés', { langs: ['en-US'], local: { [LANG_KEY]: 'es' } }, null],
  ['elegido francés, navegador en español', { langs: ['es-AR'], local: { [LANG_KEY]: 'fr' } }, '/fr/'],
  ['elección guardada inválida', { langs: ['en-US'], local: { [LANG_KEY]: 'constructor' } }, '/en/'],
  ['almacenamiento bloqueado', { langs: ['pt-BR'], blocked: true }, '/pt/'],
])
  expectVisit(name, rootScript, opts, expected);

// Selector del pie: en cada página, tocar un idioma lo guarda. De /en/ a Español no vuelve a /en/.
for (const [file, html] of pages) {
  const nav = html.match(/<nav class="lang-switch"[\s\S]*?<\/nav>/)?.[0];
  if (!nav) continue;
  for (const l of LOCALES) {
    const local = {};
    const link = nav.match(new RegExp(`<a [^>]*hreflang="${l.lang}"[^>]*>`))?.[0] ?? '';
    vm.runInNewContext(link.match(/onclick="([^"]*)"/)?.[1] ?? '', { localStorage: storage(local) });
    const base = l.lang.split('-')[0];
    if (local[LANG_KEY] !== base) fail(file, `selector: ${l.name} guarda ${local[LANG_KEY]} y se esperaba ${base}`);
    if (file === 'en/index.html')
      expectVisit(`de /en/ a ${l.name}, sin referrer`, rootScript, { langs: ['en-US'], local }, l.dir ? `/${l.dir}/` : null);
  }
}

// Celular: con las tiendas forzadas, para que no dependa de si el build tuvo internet.
const APP_STORE = 'https://apps.apple.com/app/id1';
const play = (hl) => `https://play.google.com/store/apps/details?id=x&hl=${hl}`;
const withStores = rootRedirect({ locales: LOCALES, appStore: APP_STORE, playFor: (l) => play(l.lang) });
const noStores = rootRedirect({ locales: LOCALES, appStore: '', playFor: () => '' });
for (const [name, tag, opts, expected] of [
  ['Android en inglés', withStores, { ua: ANDROID, langs: ['en-US'] }, play('en')],
  ['Android en español', withStores, { ua: ANDROID, langs: ['es-AR'] }, play('es')],
  ['Android en portugués', withStores, { ua: ANDROID, langs: ['pt-BR'] }, play('pt-BR')],
  ['Android en alemán', withStores, { ua: ANDROID, langs: ['de-DE'] }, play('en')],
  ['Android en inglés, eligió español', withStores, { ua: ANDROID, langs: ['en-US'], local: { [LANG_KEY]: 'es' } }, play('es')],
  ['Android en inglés, segunda vez en la visita', withStores, { ua: ANDROID, langs: ['en-US'], session: { pgWeb: '1' } }, '/en/'],
  ['Android en español, segunda vez en la visita', withStores, { ua: ANDROID, langs: ['es-AR'], session: { pgWeb: '1' } }, null],
  ['Android con ?web', withStores, { ua: ANDROID, langs: ['en-US'], path: '/?web' }, null],
  ['iPhone en inglés', withStores, { ua: IPHONE, langs: ['en-US'] }, APP_STORE],
  ['Android sin la app publicada', noStores, { ua: ANDROID, langs: ['en-US'] }, '/en/'],
  ['/en/ en Android', storeRedirect({ appStore: APP_STORE, play: play('en') }), { ua: ANDROID, langs: ['es-AR'], path: '/en/' }, play('en')],
  ['/en/ en computadora, navegador en español', storeRedirect({ appStore: APP_STORE, play: play('en') }), { langs: ['es-AR'], path: '/en/' }, null],
])
  expectVisit(name, tag, opts, expected);

if (!existsSync(join(dist, 'index.html'))) fail('dist', 'no hay index.html: ¿corriste el build?');
for (const p of problems) console.error(`✗ ${p}`);
if (storePlaceholders.size) {
  console.warn(
    `⚠ ${storePlaceholders.size} página(s) con el botón de una tienda sin enlace todavía (site.config.json)`,
  );
}
console.log(
  problems.length
    ? `${problems.length} problema(s) en ${pages.size} páginas`
    : `✓ ${pages.size} páginas: lang, canonical, hreflang, enlaces internos y sitemap en orden; ${redirectCases} casos de redirección`,
);
process.exit(problems.length ? 1 : 0);
