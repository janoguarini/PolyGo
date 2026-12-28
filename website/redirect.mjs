// Scripts de redirección de las portadas (los pone build.mjs al principio del <head>; los prueba check.mjs).
// - Todas las portadas: en el celular, a la tienda de su teléfono si la app ya está publicada ahí.
// - Sólo «/»: además, cada persona a la portada de su idioma (LOCALES). Google sigue viendo «/» en español.

/** Buscadores, IAs y vistas previas: leen la web completa, sin redirección. */
export const BOTS =
  'bot|crawl|spider|slurp|scrape|fetcher|headless|lighthouse|preview|google-|googleother|mediapartners|adsbot|' +
  'facebookexternalhit|meta-external|gptbot|chatgpt|oai-search|claude|anthropic|perplexity|bytespider|' +
  'amazonbot|applebot|petalbot|yandex|baidu|duckduck|bing|semrush|ahrefs|whatsapp|' +
  'embedly|cohere|diffbot|youbot|mistral|timpibot|ccbot|ia_archiver';

/** localStorage: idioma elegido a mano en el selector del pie. Manda sobre el del navegador. */
export const LANG_KEY = 'pgLang';
/** Idioma para quien usa uno que el sitio no tiene (alemán, japonés…). */
const FALLBACK = 'en';
/** Si el salto a otro idioma no ocurre, la página se muestra igual a este tiempo. */
const UNHIDE_MS = 2000;

/** «pt-BR» → «pt»: se compara sólo la base. */
export const baseLang = (lang) => lang.toLowerCase().split('-')[0];

/** Atributo de cada enlace del selector: guarda la elección antes de navegar. */
export const rememberLang = (locale) =>
  ` onclick="try{localStorage.setItem('${LANG_KEY}','${baseLang(locale.lang)}')}catch(e){}"`;

/** JSON dentro de un <script>: sin «<» literal. */
const js = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

// Bots, ?web y navegación dentro del sitio (también al elegir idioma): no se redirige.
const GUARD =
  `var ua=navigator.userAgent||'';if(navigator.webdriver||/${BOTS}/i.test(ua))return;` +
  `if(/[?&]web(=|&|$)/.test(location.search))return;var r=document.referrer;if(r&&r.indexOf(location.host)>-1)return;`;
const IOS = `/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)`;
const wrap = (body) => `<script>(function(){try{${body}}catch(e){}})();</script>`;

/**
 * Celular → tienda, una vez por visita. `appStore` y `play`: enlace, o '' si la app no está publicada ahí
 * (sin eso, el celular caería en «app no disponible»).
 */
export const storeRedirect = ({ appStore, play }) =>
  appStore || play
    ? wrap(
        GUARD +
          `try{if(sessionStorage.getItem('pgWeb'))return;sessionStorage.setItem('pgWeb','1')}catch(e){}` +
          `var ios=${IOS};` +
          `var t=ios?${js(appStore)}:/Android/.test(ua)?${js(play)}:'';` +
          `if(t)location.replace(t)`,
      )
    : '';

/**
 * Portada «/»: idioma guardado → primero soportado del navegador → inglés; y con ese idioma, a la tienda
 * (celular) o a su portada. Español, sin idiomas informados o cualquier error: se queda.
 * `playFor(locale)`: enlace de Google Play en ese idioma, o ''.
 */
export function rootRedirect({ locales, appStore, playFor }) {
  // base → [carpeta ('' = se queda en «/»), enlace de Google Play]
  const map = Object.fromEntries(
    locales.map((l) => [baseLang(l.lang), [l.dir ? `${l.dir}/` : '', playFor(l)]]),
  );
  const has = (k) => `Object.prototype.hasOwnProperty.call(m,${k})`;
  return wrap(
    GUARD +
      `var m=${js(map)},k='',i,b;` +
      `try{k=localStorage.getItem('${LANG_KEY}')||''}catch(e){}` +
      `if(!${has('k')}){k='';var n=navigator.languages;n=n&&n.length?n:navigator.language?[navigator.language]:[];` +
      `for(i=0;i<n.length&&!k;i++){b=String(n[i]).toLowerCase().split('-')[0];if(${has('b')})k=b}` +
      `if(!k)k=n.length?'${FALLBACK}':'${baseLang(locales[0].lang)}'}` +
      `var ios=${IOS},t=ios?${js(appStore)}:/Android/.test(ua)?m[k][1]:'';` +
      `if(t){try{if(sessionStorage.getItem('pgWeb'))t='';else sessionStorage.setItem('pgWeb','1')}catch(e){}}` +
      `if(t){location.replace(t);return}` +
      `if(!m[k][0])return;` +
      // Oculta mientras salta, para que no se vea un instante en español.
      `var s=document.documentElement.style;s.visibility='hidden';setTimeout(function(){s.visibility=''},${UNHIDE_MS});` +
      `try{location.replace(m[k][0]+location.search+location.hash)}catch(e){s.visibility=''}`,
  );
}
