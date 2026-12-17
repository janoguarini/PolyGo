// Avisa a los buscadores con IndexNow (Bing, Yandex, Seznam, Naver…) de las páginas del sitio, después
// de publicar en gh-pages:   node website/indexnow.mjs            (todas las del sitemap)
//                            node website/indexnow.mjs /cursos/   (sólo las que empiezan así)
// La clave está en site.config.json (indexNowKey) y build.mjs la publica en /<clave>.txt.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const siteUrl = config.siteUrl.replace(/\/+$/, '');
const key = config.indexNowKey;
if (!key) throw new Error('Falta indexNowKey en site.config.json');

const sitemap = readFileSync(join(root, 'dist', 'sitemap.xml'), 'utf8');
const prefixes = process.argv.slice(2);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => !prefixes.length || prefixes.some((p) => u.slice(siteUrl.length).startsWith(p)));

// Antes de avisar, la clave tiene que estar publicada (si no, IndexNow rechaza el pedido).
const keyUrl = `${siteUrl}/${key}.txt`;
const check = await fetch(keyUrl);
if (!check.ok || (await check.text()).trim() !== key) {
  throw new Error(`La clave no está publicada en ${keyUrl}: publicar el sitio primero`);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(siteUrl).host, key, keyLocation: keyUrl, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URL(s) → HTTP ${res.status} ${res.statusText}`);
if (res.status >= 400) {
  console.log(await res.text());
  process.exit(1);
}
