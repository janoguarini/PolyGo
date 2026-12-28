// Arma el sitio estático de PolyGo (website/dist) sin dependencias: sólo Node.
//   node website/build.mjs
// Configuración en website/site.config.json; cada campo se puede pisar con una variable de entorno
// (SITE_URL, APP_STORE_URL, PLAY_STORE_URL, CONTACT_EMAIL, OWNER_NAME), útil para que Netlify y
// GitHub Pages publiquen cada uno con su dirección.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  HEAD_EXTRA,
  indexJsonLd,
  indexSource,
  llmsTxt,
  loadPosts,
  postJsonLd,
  postSource,
} from './blog.mjs';
import { courseBox, coursePages, coursesLlms, loadCatalog, loadCourses } from './courses.mjs';
import { LOCALES, PAGE_META, pageFile, pagePath } from './i18n.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src');
const out = join(root, 'dist');

const file = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const config = {
  ...file,
  siteUrl: (process.env.SITE_URL || file.siteUrl).replace(/\/+$/, ''),
  appStoreUrl: process.env.APP_STORE_URL || file.appStoreUrl,
  playStoreUrl: process.env.PLAY_STORE_URL || file.playStoreUrl,
  contactEmail: process.env.CONTACT_EMAIL || file.contactEmail,
  ownerName: process.env.OWNER_NAME || file.ownerName,
  // false hasta tener el dominio definitivo: los buscadores no indexan la dirección provisoria.
  indexable: file.indexable !== false,
  // Antes del lanzamiento: lista de espera en lugar de los botones de las tiendas (docs/WAITLIST.md).
  launchMode: process.env.LAUNCH_MODE || file.launch?.mode || 'waitlist',
  waitlist: {
    endpoint:
      process.env.WAITLIST_ENDPOINT ||
      file.waitlist?.endpoint ||
      'https://wtymosvsymzoosxscnxi.supabase.co/functions/v1/waitlist-join',
    // El contador se esconde por debajo de este total (una lista casi vacía no entusiasma a nadie).
    minCountToShow: Number(file.waitlist?.minCountToShow ?? 50),
    // Cambiarla cada vez que cambie el texto del consentimiento (wlConsent en i18n.mjs).
    consentVersion: file.waitlist?.consentVersion || 'waitlist-1',
  },
};
if (!['waitlist', 'stores'].includes(config.launchMode)) {
  throw new Error(`launch.mode = "${config.launchMode}": tiene que ser "waitlist" o "stores"`);
}

/** Páginas del sitio: archivo fuente, ruta pública, título y descripción (SEO). */
const PAGES = [
  {
    key: 'home',
    file: 'index.html',
    path: '/',
    title: 'PolyGo · Aprende idiomas jugando y compite en vivo 1 contra 1',
    description:
      'Aprende un idioma nuevo jugando: inglés (hasta B2), francés, italiano, portugués, chino, alemán o japonés (hasta B1) desde cero. Lecciones de 5 minutos, repaso inteligente y partidas 1 contra 1 en vivo con ELO y rangos. Gratis en iPhone y Android.',
    priority: '1.0',
  },
  {
    key: 'privacy',
    file: 'privacidad.html',
    path: '/privacidad',
    title: 'Política de privacidad · PolyGo',
    description: 'Qué datos guarda PolyGo, para qué los usa y cómo borrar tu cuenta.',
    priority: '0.3',
  },
  {
    key: 'delete',
    file: 'borrar-cuenta.html',
    path: '/borrar-cuenta',
    title: 'Borrar tu cuenta · PolyGo',
    description: 'Cómo eliminar tu cuenta de PolyGo y todos tus datos, desde la app o por email.',
    priority: '0.3',
  },
  {
    key: 'terms',
    file: 'terminos.html',
    path: '/terminos',
    title: 'Términos y condiciones · PolyGo',
    description:
      'Las reglas de uso de PolyGo: tu cuenta, juego limpio, Ranked, Polys, la suscripción PolyGo Plus y cómo cancelarla.',
    priority: '0.3',
  },
  {
    key: 'support',
    file: 'soporte.html',
    path: '/soporte',
    title: 'Soporte · PolyGo',
    description:
      'Ayuda con PolyGo: contacto, contraseña, cancelar o restaurar PolyGo Plus, reembolsos y cómo borrar tu cuenta.',
    priority: '0.4',
  },
];

// Traducciones (pt-BR, it, fr): las mismas páginas, en /pt/, /it/ y /fr/ (website/i18n.mjs).
const ES = LOCALES[0];
for (const page of PAGES) page.locale = ES;
const ES_PAGES = PAGES.filter((p) => p.key);
for (const locale of LOCALES.slice(1)) {
  for (const es of ES_PAGES) {
    const meta = PAGE_META[locale.code][es.key];
    PAGES.push({
      key: es.key,
      locale,
      file: pageFile(locale, es.key),
      path: pagePath(locale, es.key),
      title: meta.title,
      description: meta.description,
      priority: es.priority,
    });
  }
}

// Blog: índice (en español) y un artículo por entrada de src/blog/posts.json, cada uno en su idioma.
const POSTS = loadPosts(src);
const COURSES = loadCourses(src);
const CATALOG = loadCatalog(src);
PAGES.push({
  out: 'blog/index.html',
  source: indexSource(POSTS),
  path: '/blog/',
  title: 'Blog de PolyGo · Guías para aprender idiomas',
  description:
    'Guías para aprender inglés, francés, italiano, portugués, chino mandarín, alemán y japonés: vocabulario, pronunciación, frases clave, métodos de estudio, las mejores apps y cómo jugar a un idioma contra tus amigos.',
  priority: '0.8',
  base: '/',
  headExtra: HEAD_EXTRA,
  blogIndex: true,
});
// Índice en inglés (/en/blog/): sólo los artículos para angloparlantes que aprenden español.
const EN = LOCALES.find((l) => l.code === 'en');
const EN_POSTS = POSTS.filter((p) => p.lang === 'en');
PAGES.push({
  out: 'en/blog/index.html',
  source: indexSource(EN_POSTS, 'en'),
  path: '/en/blog/',
  title: 'PolyGo Blog · Guides to Learn Spanish, French, German and Japanese',
  description:
    'Practical guides for English speakers learning Spanish, French, German or Japanese: essential phrases, false friends, the best language apps and language games to play with friends.',
  priority: '0.8',
  base: '/',
  headExtra: HEAD_EXTRA,
  blogIndex: 'en',
  locale: EN,
});
// Índice en francés (/fr/blog/).
const FR = LOCALES.find((l) => l.code === 'fr');
const FR_POSTS = POSTS.filter((p) => p.lang === 'fr');
PAGES.push({
  out: 'fr/blog/index.html',
  source: indexSource(FR_POSTS, 'fr'),
  path: '/fr/blog/',
  title: 'Blog PolyGo · Guides pour apprendre l’anglais, l’espagnol et le japonais',
  description:
    'Des guides pour les francophones\u00a0: apprendre l’anglais, l’espagnol ou le japonais, faux amis, meilleures applis et jeux pour apprendre les langues entre amis.',
  priority: '0.8',
  base: '/',
  headExtra: HEAD_EXTRA,
  blogIndex: 'fr',
  locale: FR,
});
for (const post of POSTS) {
  PAGES.push({
    out: `blog/${post.slug}.html`,
    source: postSource(post, POSTS, courseBox(post.course, COURSES, CATALOG)),
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    priority: '0.7',
    lastmod: post.updated || post.date,
    base: '/',
    // Menú, pie y lista de espera en el idioma del artículo (si el sitio lo tiene).
    locale: LOCALES.find((l) => l.lang === post.lang) ?? ES,
    headExtra: `${HEAD_EXTRA}\n    <meta name="keywords" content="${post.keywords.join(', ')}" />\n    <meta property="article:published_time" content="${post.date}" />`,
    post,
  });
}

// Cursos: /cursos/, /en/courses/ y /fr/cours/ con una página por idioma (website/courses.mjs).
for (const page of coursePages(COURSES, config.siteUrl)) {
  PAGES.push({
    ...page,
    base: '/',
    headExtra: HEAD_EXTRA,
    locale: LOCALES.find((l) => l.lang === page.lang) ?? ES,
    deps: ['courses.mjs', 'src/courses/catalog.json'],
  });
}

const warnings = [];
const escape = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  );

/** Datos que la política necesita: si faltan, se ve un aviso en la página y en la consola. */
function required(key, label, locale = ES) {
  if (config[key] && key === 'contactEmail') {
    return `<a href="mailto:${escape(config[key])}">${escape(config[key])}</a>`;
  }
  // Fechas traducidas: «privacyUpdatedLocalized»: { "pt-BR": "…" } en site.config.json.
  if (locale !== ES && key === 'privacyUpdated') {
    const value = config.privacyUpdatedLocalized?.[locale.code];
    if (value) return escape(value);
    warnings.push(
      `Falta "privacyUpdatedLocalized.${locale.code}" (${label}) en website/site.config.json`,
    );
    return `<mark>[completar: ${label}]</mark>`;
  }
  if (config[key]) return escape(config[key]);
  warnings.push(`Falta "${key}" (${label}) en website/site.config.json`);
  return `<mark>[completar: ${label}]</mark>`;
}

const APPLE_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.8-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>';
const PLAY_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00C3FF" d="M3.6 2.2 13.6 12 3.6 21.8c-.3-.3-.4-.8-.4-1.3V3.5c0-.5.1-1 .4-1.3z"/><path fill="#00E676" d="M3.6 2.2c.4-.4 1-.4 1.7 0l11.6 6.6-3.3 3.2z"/><path fill="#FF3D57" d="M3.6 21.8c.4.4 1 .4 1.7 0l11.6-6.6-3.3-3.2z"/><path fill="#FFD500" d="m16.9 8.8 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2.1-3.3-3.2z"/></svg>';

function storeButton(url, store, icon, small, big) {
  const inner = `${icon}<span><small>${small}</small><strong>${big}</strong></span>`;
  if (url) {
    return `<a class="store" href="${escape(url)}" rel="noopener" data-store="${store}">${inner}</a>`;
  }
  // Sin enlace configurado: el botón igual se ve (lleva a la sección de descarga) y el build avisa.
  warnings.push(`Falta el enlace de ${big} (site.config.json)`);
  return `<a class="store" href="#descargar" data-store="${store}">${inner}</a>`;
}

// Botón de Instagram de las portadas traducidas (la española lo tiene escrito en su HTML).
const INSTAGRAM_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>';
const instagramHtml = (locale) =>
  `<a class="store store-ig" href="https://www.instagram.com/polygo.idiomas/" target="_blank" rel="noopener" aria-label="${locale.t.instagramAria}">${INSTAGRAM_ICON}<span><small>${locale.t.instagramSmall}</small><strong>Instagram</strong></span></a>`;

// La ficha de Google Play en el idioma de la página (hl=es, pt-BR, it, fr, en).
const playUrlFor = (locale) =>
  config.playStoreUrl && !/[?&]hl=/.test(config.playStoreUrl)
    ? `${config.playStoreUrl}${config.playStoreUrl.includes('?') ? '&' : '?'}hl=${locale.lang}`
    : config.playStoreUrl;

const storesHtml = (locale) =>
  `<div class="stores">${storeButton(config.appStoreUrl, 'ios', APPLE_ICON, locale.t.appStoreSmall, 'App Store')}${storeButton(playUrlFor(locale), 'android', PLAY_ICON, locale.t.playSmall, 'Google Play')}</div>`;

// «stores» sin ningún enlace cargado: no hay a dónde mandar a nadie, así que sigue la lista de espera.
const hasStoreLinks = Boolean(config.appStoreUrl || config.playStoreUrl);
const showWaitlist = config.launchMode === 'waitlist' || !hasStoreLinks;
if (config.launchMode === 'stores' && !hasStoreLinks) {
  warnings.push('launch.mode = "stores" sin enlaces de las tiendas: se muestra la lista de espera');
}

// Antes del lanzamiento, ni los buscadores ni las IAs deben decir «ya está en las tiendas».
const COMING_SOON = [
  ['Gratis en iPhone y Android.', 'Gratis, muy pronto en iPhone y Android.'],
  ['Grátis no iPhone e no Android.', 'Grátis, em breve no iPhone e no Android.'],
  ['Gratis su iPhone e Android.', 'Gratis, presto su iPhone e Android.'],
  ['Gratuit sur iPhone et Android.', 'Gratuit, bientôt sur iPhone et Android.'],
  ['Free on iPhone and Android.', 'Free, coming soon to iPhone and Android.'],
];
const availability = (text) =>
  showWaitlist ? COMING_SOON.reduce((t, [now, soon]) => t.replace(now, soon), text) : text;
for (const page of PAGES) if (page.description) page.description = availability(page.description);

/**
 * Formulario de la lista de espera (en cada lugar donde iban los botones de las tiendas). Funciona sin
 * JS: envío común a la Edge Function, que vuelve a la página con #lista-ok o #lista-error (los avisos
 * .wl-flash se ven con :target). Con JS (assets/waitlist.js) se envía por fetch y muestra el contador.
 * `n` numera los formularios de la página (ids únicos); el primero trae los avisos y el script.
 */
function waitlistHtml(locale, { n, base, privacyUrl, path }) {
  const t = locale.t;
  const id = (name) => `wl-${name}-${n}`;
  const w = config.waitlist;
  const data = {
    endpoint: w.endpoint,
    min: String(w.minCountToShow),
    'msg-success': t.wlSuccess,
    'msg-success-count': t.wlSuccessCount,
    'msg-invalid': t.wlErrInvalid,
    'msg-consent': t.wlErrConsent,
    'msg-network': t.wlErrNetwork,
    'msg-rate': t.wlErrRate,
    'msg-server': t.wlErrServer,
    'msg-sending': t.wlSending,
  };
  const attrs = Object.entries(data)
    .map(([k, v]) => ` data-${k}="${escape(v)}"`)
    .join('');
  const flash =
    n === 1
      ? `<p class="wl-flash wl-flash-ok" id="lista-ok">${t.wlSuccess}</p><p class="wl-flash wl-flash-err" id="lista-error">${t.wlErrServer}</p>`
      : '';
  return `<form class="wl" action="${escape(w.endpoint)}" method="post" data-waitlist${attrs}>
              ${flash}<p class="wl-intro">${t.wlIntro}</p>
              <p class="wl-count" data-wl-count data-template="${escape(t.wlCounter)}" hidden></p>
              <div class="wl-row">
                <label class="wl-sr" for="${id('email')}">${t.wlEmailLabel}</label>
                <input class="wl-email" id="${id('email')}" type="email" name="email" required maxlength="254" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" placeholder="${escape(t.wlPlaceholder)}" aria-describedby="${id('status')}" />
                <button class="btn btn-primary wl-btn" type="submit">${t.wlSubmit}</button>
              </div>
              <p class="wl-consent"><input id="${id('consent')}" type="checkbox" name="consent" value="true" required /><span><label for="${id('consent')}">${t.wlConsent}</label> <a href="${privacyUrl}#${t.wlAnchor}">${t.wlPrivacyLink}</a></span></p>
              <div class="wl-hp" aria-hidden="true"><label for="${id('website')}">${t.wlHoneypot}</label><input id="${id('website')}" type="text" name="website" tabindex="-1" autocomplete="off" /></div>
              <input type="hidden" name="locale" value="${locale.code}" />
              <input type="hidden" name="consentVersion" value="${escape(w.consentVersion)}" />
              <input type="hidden" name="return" value="${escape(path)}" />
              <input type="hidden" name="source" value="" />
              <p class="wl-status" id="${id('status')}" role="status" aria-live="polite"></p>
            </form>${n === 1 ? `<script src="${base}assets/waitlist.js" defer></script>` : ''}`;
}

/** Texto plano de un fragmento HTML (para los datos estructurados): sin etiquetas ni entidades. */
const textOf = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, '\u00a0')
    .replace(/&amp;/g, '&')
    .trim();

function jsonLd(page) {
  const scripts = (docs) =>
    docs
      .map((d) => `<script type="application/ld+json">${JSON.stringify(d)}</script>`)
      .join('\n    ');
  if (page.jsonLdDocs) return scripts(page.jsonLdDocs);
  if (page.post) return scripts(postJsonLd(page.post, config.siteUrl));
  if (page.blogIndex === 'en') return scripts(indexJsonLd(EN_POSTS, config.siteUrl, 'en'));
  if (page.blogIndex === 'fr') return scripts(indexJsonLd(FR_POSTS, config.siteUrl, 'fr'));
  if (page.blogIndex) return scripts(indexJsonLd(POSTS, config.siteUrl));
  if (page.key !== 'home') return '';
  const faq = [
    ...readFileSync(join(src, page.file), 'utf8').matchAll(
      /<details class="faq-item">\s*<summary>(.*?)<\/summary>\s*<p>(.*?)<\/p>/gs,
    ),
  ].map(([, q, a]) => ({
    '@type': 'Question',
    name: textOf(q),
    acceptedAnswer: { '@type': 'Answer', text: textOf(a) },
  }));
  const app = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'PolyGo',
    operatingSystem: 'iOS, Android',
    applicationCategory: 'EducationalApplication',
    inLanguage: page.locale.lang,
    description: page.description,
    url: `${config.siteUrl}${page.path}`,
    image: `${config.siteUrl}/assets/img/og.png`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    // Los enlaces a las tiendas sólo cuando la app ya está publicada (antes darían 404).
    ...(showWaitlist ? {} : { sameAs: [config.appStoreUrl, config.playStoreUrl].filter(Boolean) }),
    publisher: { '@id': `${config.siteUrl}/#organization` },
  };
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${config.siteUrl}/#organization`,
    name: 'PolyGo',
    url: `${config.siteUrl}/`,
    logo: `${config.siteUrl}/assets/img/icon-512.png`,
    email: config.contactEmail,
    sameAs: ['https://www.instagram.com/polygo.idiomas/'],
  };
  const faqPage = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq };
  return [org, app, faqPage]
    .map((d) => `<script type="application/ld+json">${JSON.stringify(d)}</script>`)
    .join('\n    ');
}

/** Enlace relativo de la página «from» a la ruta «to» (así anda también bajo /PolyGo/ en GitHub Pages). */
function relHref(from, to) {
  const a = from
    .slice(0, from.lastIndexOf('/') + 1)
    .split('/')
    .filter(Boolean);
  const b = to.split('/').filter(Boolean);
  const toIsDir = to.endsWith('/');
  let i = 0;
  while (i < a.length && i < b.length - (toIsDir ? 0 : 1) && a[i] === b[i]) i++;
  const rel =
    '../'.repeat(a.length - i) + b.slice(i).join('/') + (toIsDir && b.length > i ? '/' : '');
  return rel || './';
}

/** Versiones de la misma página en cada idioma (para hreflang, el selector y el sitemap). */
const alternatesOf = (page) => (page.key ? PAGES.filter((p) => p.key === page.key) : []);

function render(page) {
  const locale = page.locale ?? ES;
  const partial = (name) => readFileSync(join(src, 'partials', `${name}.html`), 'utf8');
  const canonical = `${config.siteUrl}${page.path === '/' ? '/' : page.path}`;
  // La 404 se sirve en cualquier ruta: enlaces absolutos. El resto, relativos (GitHub Pages usa /PolyGo/).
  const fixedBase = page.base ?? (page.file === '404.html' ? `${config.siteUrl}/` : null);
  const base = fixedBase ?? '../'.repeat(page.path.split('/').length - 2);
  // Enlace a otra página del sitio: con base fija (404, blog) desde la raíz; si no, relativo a la página.
  const link = (to) =>
    fixedBase != null ? `${fixedBase}${to.slice(1) || './'}` : relHref(page.path, to);
  const alternates = alternatesOf(page);
  const hreflang = alternates.length
    ? [
        ...alternates.map(
          (p) =>
            `<link rel="alternate" hreflang="${p.locale.lang}" href="${config.siteUrl}${p.path}" />`,
        ),
        `<link rel="alternate" hreflang="x-default" href="${config.siteUrl}${alternates[0].path}" />`,
        ...alternates
          .filter((p) => p !== page)
          .map((p) => `<meta property="og:locale:alternate" content="${p.locale.ogLocale}" />`),
      ]
        .map((tag) => `\n    ${tag}`)
        .join('')
    : '';
  // Selector de idioma: la misma página en otro idioma o, si no existe (blog, 404), su portada.
  const langSwitch = LOCALES.map((l) => {
    const target = alternates.find((p) => p.locale === l)?.path ?? pagePath(l, 'home');
    const current = l === locale && alternates.length > 0;
    return `<a href="${link(target)}" hreflang="${l.lang}" lang="${l.lang}"${current ? ' aria-current="page"' : ''}>${l.name}</a>`;
  }).join('\n          ');
  const t = Object.fromEntries(Object.entries(locale.t).map(([k, v]) => [`t.${k}`, v]));
  // Con la lista de espera, el botón del menú invita a anotarse (lleva al mismo #descargar).
  if (showWaitlist) t['t.download'] = locale.t.wlNav;
  let forms = 0;
  const vars = {
    ...t,
    lang: locale.lang,
    ogLocale: locale.ogLocale,
    hreflang,
    langSwitch,
    home: link(pagePath(locale, 'home')),
    privacyUrl: link(pagePath(locale, 'privacy')),
    termsUrl: link(pagePath(locale, 'terms')),
    supportUrl: link(pagePath(locale, 'support')),
    deleteUrl: link(pagePath(locale, 'delete')),
    country: escape(config.countryLocalized?.[locale.code] ?? config.country),
    title: escape(page.title),
    description: escape(page.description),
    canonical,
    // La imagen del enlace compartido, en el idioma de la página (los cursos traen la suya).
    ogImage:
      page.ogImage ??
      `${config.siteUrl}/assets/img/og-${(page.lang ?? locale.lang).slice(0, 2)}.jpg`,
    siteUrl: config.siteUrl,
    year: String(new Date().getFullYear()),
    jsonLd: jsonLd(page),
    stores: showWaitlist ? '' : storesHtml(locale),
    instagram: instagramHtml(locale),
    base,
    headExtra: page.headExtra ?? '',
    robots: config.indexable ? '' : '<meta name="robots" content="noindex, nofollow" />',
  };
  let html = page.source ?? readFileSync(join(src, page.file), 'utf8');
  html = html.replace(/\{\{> (\w+)\}\}/g, (_, name) => partial(name));
  html = html.replace(/\{\{> (\w+)\}\}/g, (_, name) => partial(name));
  html = html.replace(/\{\{required:(\w+):([^}]+)\}\}/g, (_, key, label) =>
    required(key, label, locale),
  );
  html = html.replace(/\{\{([\w.]+)\}\}/g, (m, key) => {
    if (key === 'stores' && showWaitlist) {
      forms += 1;
      return waitlistHtml(locale, { n: forms, base, privacyUrl: vars.privacyUrl, path: page.path });
    }
    if (key in vars) return vars[key];
    if (key in config) return escape(config[key]);
    throw new Error(`${page.file ?? page.out}: variable desconocida ${m}`);
  });
  return html;
}

// Portadas en el celular: el visitante va directo a la tienda de su teléfono (iPhone → App Store,
// Android → Google Play). Los buscadores y las IAs leen la web completa igual: el HTML no cambia y
// la redirección es un script que se salta con bots, con ?web, al navegar dentro del sitio y si ya
// redirigió en esa visita. Sólo se activa para la tienda donde la app ya está publicada: sin eso,
// el celular caería en «app no disponible». Se comprueba al armar el sitio (hay que republicarlo
// cuando la app salga). STORES_LIVE=ios,android | none lo fuerza; launch.redirectMobile=false lo apaga.
async function storesLive() {
  const forced = process.env.STORES_LIVE;
  if (forced) return { ios: /ios/.test(forced), android: /android/.test(forced) };
  const ok = async (url, check) => {
    try {
      const res = await fetch(url, {
        headers: { 'user-agent': 'Mozilla/5.0 (compatible; PolyGoSiteBuild/1.0)' },
        signal: AbortSignal.timeout(10000),
      });
      return res.ok && (await check(res));
    } catch {
      warnings.push(`No se pudo comprobar ${url}: sin redirección a esa tienda`);
      return false;
    }
  };
  const appId = config.appStoreUrl.match(/id(\d+)/)?.[1];
  const ios = appId
    ? await ok(`https://itunes.apple.com/lookup?id=${appId}`, async (r) => (await r.json()).resultCount > 0)
    : false;
  const android = config.playStoreUrl ? await ok(config.playStoreUrl, async () => true) : false;
  return { ios, android };
}
const live =
  file.launch?.redirectMobile === false || showWaitlist ? { ios: false, android: false } : await storesLive();
if (!live.ios) warnings.push('App Store sin la app publicada: el iPhone ve la web (sin redirección)');
if (!live.android) warnings.push('Google Play sin la app publicada: Android ve la web (sin redirección)');
const BOTS =
  'bot|crawl|spider|slurp|scrape|fetcher|headless|lighthouse|preview|google-|googleother|mediapartners|adsbot|' +
  'facebookexternalhit|meta-external|gptbot|chatgpt|oai-search|claude|anthropic|perplexity|bytespider|' +
  'amazonbot|applebot|petalbot|yandex|baidu|duckduck|bing|semrush|ahrefs|whatsapp|' +
  'embedly|cohere|diffbot|youbot|mistral|timpibot|ccbot|ia_archiver';
const mobileRedirect = (locale) =>
  live.ios || live.android
    ? `<script>(function(){try{var ua=navigator.userAgent||'';if(navigator.webdriver||/${BOTS}/i.test(ua))return;` +
      `if(/[?&]web(=|&|$)/.test(location.search))return;var r=document.referrer;if(r&&r.indexOf(location.host)>-1)return;` +
      `try{if(sessionStorage.getItem('pgWeb'))return;sessionStorage.setItem('pgWeb','1')}catch(e){}` +
      `var ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);` +
      `var t=ios?${JSON.stringify(live.ios ? config.appStoreUrl : '')}:/Android/.test(ua)?${JSON.stringify(live.android ? playUrlFor(locale) : '')}:'';` +
      `if(t)location.replace(t)}catch(e){}})();</script>`
    : '';

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(src, 'assets'), join(out, 'assets'), { recursive: true });

mkdirSync(join(out, 'blog'), { recursive: true });
for (const locale of LOCALES) if (locale.dir) mkdirSync(join(out, locale.dir), { recursive: true });
for (const page of PAGES) {
  const file = join(out, page.out ?? page.file);
  mkdirSync(dirname(file), { recursive: true });
  let html = render(page);
  const redirect = page.key === 'home' ? mobileRedirect(page.locale ?? ES) : '';
  if (redirect) html = html.replace('<head>', `<head>\n    ${redirect}`);
  writeFileSync(file, html);
}
if (existsSync(join(src, '404.html'))) {
  writeFileSync(
    join(out, '404.html'),
    render({
      ...PAGES[0],
      key: undefined,
      file: '404.html',
      path: '/404',
      title: 'Página no encontrada · PolyGo',
    }),
  );
}

// Fecha del día en Buenos Aires (no en UTC: a la noche ya sería mañana).
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' });
// <lastmod> real: la fecha del último commit que tocó la fuente de la página (hoy si tiene cambios sin
// commit). Poner la fecha del día en todas las páginas en cada publicación le enseña a Google a ignorarla.
const gitDateCache = new Map();
function gitDate(files) {
  const key = files.join('|');
  if (gitDateCache.has(key)) return gitDateCache.get(key);
  let date = today;
  try {
    const dirty = execFileSync('git', ['status', '--porcelain', '--', ...files], { cwd: root, encoding: 'utf8' }).trim();
    if (!dirty) {
      date = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { cwd: root, encoding: 'utf8' }).trim() || today;
    }
  } catch {
    // Sin git (por ejemplo, armando desde un zip): la fecha del día.
  }
  gitDateCache.set(key, date);
  return date;
}
const newestPost = (posts) => posts.map((p) => p.updated || p.date).sort().at(-1) ?? today;
function lastmodOf(p) {
  if (p.lastmod) return p.lastmod;
  if (p.blogIndex === 'en') return newestPost(EN_POSTS);
  if (p.blogIndex === 'fr') return newestPost(FR_POSTS);
  if (p.blogIndex) return newestPost(POSTS);
  if (p.deps) return gitDate(p.deps);
  if (p.file) return gitDate([join('src', p.file).split('\\').join('/')]);
  return today;
}
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${PAGES.map(
    (p) => {
      // Páginas con versión en otros idiomas: cada URL lista todas (hreflang), como pide Google.
      const alternates = alternatesOf(p);
      const links = alternates.length
        ? [...alternates.map((a) => [a.locale.lang, a.path]), ['x-default', alternates[0].path]]
            .map(
              ([lang, path]) =>
                `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${config.siteUrl}${path}"/>`,
            )
            .join('')
        : '';
      return `  <url><loc>${config.siteUrl}${p.path}</loc>${links}${links ? '\n    ' : ''}<lastmod>${lastmodOf(p)}</lastmod><priority>${p.priority}</priority></url>`;
    },
  ).join('\n')}\n</urlset>\n`,
);
writeFileSync(
  join(out, 'robots.txt'),
  config.indexable
    ? // Buscadores y asistentes de IA (ChatGPT, Claude, Perplexity, Gemini) pueden leer todo.
      `${[
        '*',
        'Googlebot',
        'Bingbot',
        'GPTBot',
        'OAI-SearchBot',
        'ChatGPT-User',
        'ClaudeBot',
        'PerplexityBot',
        'Google-Extended',
      ]
        .map((ua) => `User-agent: ${ua}\nAllow: /`)
        .join('\n\n')}\n\nSitemap: ${config.siteUrl}/sitemap.xml\n`
    : // Se deja rastrear para que vean el noindex de cada página.
      'User-agent: *\nAllow: /\n',
);
// Resumen para asistentes de IA (llmstxt.org).
writeFileSync(join(out, 'llms.txt'), llmsTxt(POSTS, config.siteUrl, { launched: !showWaitlist, live, courses: coursesLlms(COURSES, config.siteUrl) }));
// /llms-full.txt: lo mismo más las preguntas frecuentes de la portada, en texto, para que una IA
// pueda responder sin tener que recorrer la página.
{
  const faq = [
    ...readFileSync(join(src, 'index.html'), 'utf8').matchAll(
      /<details class="faq-item">\s*<summary>(.*?)<\/summary>\s*<p>(.*?)<\/p>/gs,
    ),
  ].map(([, q, a]) => `### ${textOf(q)}\n\n${textOf(a)}`);
  writeFileSync(
    join(out, 'llms-full.txt'),
    `${llmsTxt(POSTS, config.siteUrl, { launched: !showWaitlist, live, courses: coursesLlms(COURSES, config.siteUrl) })}\n## Preguntas frecuentes\n\n${faq.join('\n\n')}\n`,
  );
}
// IndexNow (Bing, Yandex, Seznam…): archivo con la clave en la raíz; website/indexnow.mjs avisa
// de las URLs después de publicar. ChatGPT busca con Bing, así que conviene que Bing se entere enseguida.
if (config.indexNowKey) writeFileSync(join(out, `${config.indexNowKey}.txt`), config.indexNowKey);
// AdMob: app-ads.txt en la raíz del dominio de desarrollador declarado en las tiendas.
if (existsSync(join(src, 'app-ads.txt')))
  cpSync(join(src, 'app-ads.txt'), join(out, 'app-ads.txt'));

// Interruptor de la pantalla de mantenimiento de la app (shared/maintenance.ts). Lo cambia
// scripts/maintenance.ts directo en gh-pages; acá va apagado para que publicar el sitio nunca lo prenda.
// OJO: publicar el sitio DURANTE un mantenimiento lo apaga (vuelve a este archivo).
if (existsSync(join(src, 'status.json')))
  cpSync(join(src, 'status.json'), join(out, 'status.json'));
// Enlaces inteligentes (shared/smartLinks.ts): /invitar, /logro, /victoria y /jugar. Una página por
// ruta (la misma plantilla, website/src/enlace) para quien no tiene la app (o si el enlace no la abrió)
// y los archivos que hacen que el teléfono abra la app directo (Universal Links en iOS, App Links en
// Android). Las rutas están también en app.config.ts (APP_LINK_PATHS): cambiarlas exige un build nuevo.
if (config.appLinks && existsSync(join(src, 'enlace', 'index.html'))) {
  const links = config.appLinks;
  // Las URLs de tienda se pueden completar sin tocar el código (variables de entorno al armar el
  // sitio). Una URL con forma inválida se descarta: la página dice «muy pronto», nunca un enlace roto.
  const storeUrl = (raw, pattern, name) => {
    const value = (raw ?? '').trim();
    if (!value) return '';
    if (pattern.test(value)) return value;
    warnings.push(`${name} inválida (se ignora): ${value}`);
    return '';
  };
  const appStoreUrl = storeUrl(
    process.env.EXPO_PUBLIC_IOS_APP_STORE_URL || config.appStoreUrl,
    /^https:\/\/apps\.apple\.com\/([a-z]{2}\/)?app\/([^/?#\s]+\/)?id\d+(\?[^#\s]*)?$/i,
    'URL de App Store',
  );
  const playStoreUrl = storeUrl(
    process.env.EXPO_PUBLIC_ANDROID_PLAY_STORE_URL || config.playStoreUrl,
    /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[a-zA-Z0-9._]+(&[^#\s]*)?$/,
    'URL de Google Play',
  );
  if (!appStoreUrl) warnings.push('Sin URL de App Store: los enlaces en iPhone muestran «muy pronto»');
  const og = {
    invite: ['🎉 ¡Te invitaron a PolyGo!', 'Aprende idiomas jugando con tus amigos.'],
    achievement: ['🏆 ¡Mira este logro en PolyGo!', 'Súmate y aprende idiomas jugando.'],
    victory: ['⚔️ ¡Te desafiaron en PolyGo!', '¿Crees que puedes ganar?'],
    challenge: ['🎉 ¡Te invitaron a jugar en PolyGo!', 'Toca para entrar a la partida.'],
  };
  const template = readFileSync(join(src, 'enlace', 'index.html'), 'utf8');
  const routes = Object.entries(links.paths);
  for (const [path, kind] of routes) {
    if (!og[kind]) throw new Error(`appLinks.paths: tipo desconocido ${kind}`);
    const vars = {
      siteUrl: config.siteUrl,
      playStoreUrl,
      appStoreUrl,
      androidPackage: links.androidPackage,
      kind,
      path,
      ogTitle: og[kind][0],
      ogDescription: og[kind][1],
    };
    const page = template.replace(/\{\{(\w+)\}\}/g, (m, key) => {
      if (!(key in vars)) throw new Error(`enlace/index.html: variable desconocida ${m}`);
      return vars[key];
    });
    mkdirSync(join(out, path.slice(1)), { recursive: true });
    writeFileSync(join(out, path.slice(1), 'index.html'), page);
  }

  // Enlace de descarga inteligente (/descargar y su atajo /app): iPhone → App Store, Android →
  // Google Play, computadora → ambos botones. No va en el AASA: siempre lleva a la tienda.
  if (existsSync(join(src, 'descargar', 'index.html'))) {
    const vars = { siteUrl: config.siteUrl, playStoreUrl, appStoreUrl };
    const page = readFileSync(join(src, 'descargar', 'index.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (m, key) => {
      if (!(key in vars)) throw new Error(`descargar/index.html: variable desconocida ${m}`);
      return vars[key];
    });
    for (const dir of ['descargar', 'app']) {
      mkdirSync(join(out, dir), { recursive: true });
      writeFileSync(join(out, dir, 'index.html'), page);
    }
  }

  mkdirSync(join(out, '.well-known'), { recursive: true });
  // iOS 13+ lee appIDs/components; las versiones viejas, appID/paths.
  const aasa = {
    applinks: {
      apps: [],
      details: links.iosAppIds.map((id) => ({
        appIDs: [id],
        components: routes.flatMap(([path, kind]) => [
          { '/': path, comment: `${kind} sin barra final` },
          { '/': `${path}/*`, comment: kind },
        ]),
        appID: id,
        paths: routes.flatMap(([path]) => [path, `${path}/*`]),
      })),
    },
  };
  writeFileSync(join(out, '.well-known', 'apple-app-site-association'), JSON.stringify(aasa));
  if (links.androidSha256.length > 0) {
    writeFileSync(
      join(out, '.well-known', 'assetlinks.json'),
      JSON.stringify([
        {
          relation: ['delegate_permission/common.handle_all_urls'],
          target: {
            namespace: 'android_app',
            package_name: links.androidPackage,
            sha256_cert_fingerprints: links.androidSha256,
          },
        },
      ]),
    );
  } else {
    warnings.push('appLinks.androidSha256 vacío: sin assetlinks.json, Android abre la página web');
  }
}
// GitHub Pages: no procesar con Jekyll.
writeFileSync(join(out, '.nojekyll'), '');
// GitHub Pages con dominio propio: el archivo CNAME dice cuál (no aplica a *.github.io ni a Netlify).
const host = new URL(config.siteUrl).hostname;
if (!host.endsWith('.github.io') && !host.endsWith('.netlify.app')) {
  writeFileSync(join(out, 'CNAME'), `${host}\n`);
}

for (const w of [...new Set(warnings)]) console.warn(`⚠ ${w}`);
console.log(
  `Sitio listo en ${out} (${PAGES.length} páginas) para ${config.siteUrl}${config.indexable ? '' : ' · sin indexar (noindex)'}`,
);
