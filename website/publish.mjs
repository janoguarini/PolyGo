// Publica el sitio en gh-pages (polygoidiomas.com). Único camino para hacerlo: ver AGENTS.md.
//   npm run website:publish              revisa, arma el sitio y muestra qué cambiaría (no publica)
//   npm run website:publish -- --push    además publica (nunca forzado)
// Frena si no se está en RAMA, si hay cambios de website/ sin commit o sin subir, o si a la rama le
// falta algo de website/ que ya está publicado. Cada publicación anota su commit de origen («Fuente: …»).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAMA = 'i18n/neutral-spanish';
const PAGES = 'gh-pages';
// Última publicación hecha a mano (sin «Fuente») y su commit en RAMA.
const INICIO = {
  publicado: '2879fba4fb3d19ede30506e6a4f86d8f6435daca',
  fuente: '67ce29eae89ab94bdc1648e4693a444c27319f54',
};
// Archivos que gh-pages cambia sin publicar el sitio: mantenimiento (scripts/maintenance.ts) y dominio.
const AJENOS = ['status.json', 'CNAME'];

const website = dirname(fileURLToPath(import.meta.url));
const repo = join(website, '..');
const dist = join(website, 'dist');
const push = process.argv.includes('--push');

const git = (args, opts = {}) =>
  execFileSync('git', args, { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts }).trim();
const ok = (args) => {
  try {
    git(args);
    return true;
  } catch {
    return false;
  }
};
const lines = (text) => text.split('\n').filter(Boolean);
function frenar(motivo, detalle = [], salida = '') {
  console.error(`\n✗ NO SE PUBLICÓ: ${motivo}`);
  for (const d of detalle) console.error(`    ${d}`);
  if (salida) console.error(`  Qué hacer: ${salida}`);
  process.exit(1);
}

// 1. La rama.
const rama = git(['branch', '--show-current']) || '(ninguna: commit suelto)';
if (rama !== RAMA)
  frenar(
    `la web se publica siempre desde «${RAMA}» y estás en «${rama}».`,
    [],
    `pasa tus commits de website/ a ${RAMA} (git cherry-pick -x) y publica desde ahí.`,
  );
try {
  git(['fetch', '-q', 'origin', `+refs/heads/${RAMA}:refs/remotes/origin/${RAMA}`, `+refs/heads/${PAGES}:refs/remotes/origin/${PAGES}`]);
} catch (e) {
  frenar('no se pudo leer GitHub para comparar con lo publicado.', [String(e.stderr || e.message).trim()]);
}

// 2. Todo lo que se publica tiene que estar en un commit y en GitHub.
const sucios = lines(git(['status', '--porcelain', '--', 'website']));
if (sucios.length) frenar('hay cambios de website/ sin commit.', sucios);
const deWebsite = (rango) => lines(git(['log', '--format=%h %cs %s', rango, '--', 'website']));
const sinSubir = deWebsite(`origin/${RAMA}..HEAD`);
if (sinSubir.length) frenar(`hay commits de website/ sin subir a origin/${RAMA}.`, sinSubir, 'súbelos y vuelve a intentar.');
const sinTraer = deWebsite(`HEAD..origin/${RAMA}`);
if (sinTraer.length) frenar(`te faltan commits de website/ que ya están en origin/${RAMA}.`, sinTraer, 'git pull --ff-only');

// 3. Lo publicado: el commit de origen que anotó la última publicación tiene que estar en esta rama.
let fuente = null;
for (const sha of lines(git(['rev-list', '--first-parent', `origin/${PAGES}`]))) {
  fuente = git(['log', '-1', '--format=%B', sha]).match(/^Fuente: ([0-9a-f]{7,40})$/m)?.[1] ?? null;
  if (!fuente && sha.startsWith(INICIO.publicado)) fuente = INICIO.fuente;
  if (fuente) break;
  const tocados = lines(git(['show', '--format=', '--name-only', sha]));
  if (tocados.some((f) => !AJENOS.includes(f)))
    frenar(
      `alguien publicó a mano (${sha.slice(0, 7)}) y no se sabe desde qué commit.`,
      [git(['log', '-1', '--format=%h %cs %s', sha])],
      `trae ese cambio a ${RAMA} y anota ese commit de gh-pages y su origen en INICIO (website/publish.mjs).`,
    );
}
if (!fuente) frenar(`no se encontró de qué commit salió lo publicado en ${PAGES}.`);
if (!ok(['cat-file', '-e', `${fuente}^{commit}`])) ok(['fetch', '-q', 'origin']);
if (!ok(['cat-file', '-e', `${fuente}^{commit}`]))
  frenar(`lo publicado salió del commit ${fuente}, que no está en GitHub.`);
const faltan = deWebsite(`HEAD..${fuente}`);
if (faltan.length)
  frenar(
    `a ${RAMA} le faltan commits de website/ que ya están publicados; publicar ahora los borraría de la web.`,
    faltan,
    'tráelos con git cherry-pick -x y vuelve a intentar.',
  );
console.log(`✓ Rama ${RAMA}, al día con lo publicado (${fuente.slice(0, 7)})`);

// 4. Armar y revisar.
for (const script of ['build.mjs', 'check.mjs']) {
  try {
    execFileSync(process.execPath, [join(website, script)], { cwd: repo, stdio: 'inherit' });
  } catch {
    frenar(`falló website/${script}.`);
  }
}
// El mantenimiento de la app no se toca: se conserva el status.json que está en vivo.
if (ok(['cat-file', '-e', `origin/${PAGES}:status.json`]))
  writeFileSync(join(dist, 'status.json'), execFileSync('git', ['show', `origin/${PAGES}:status.json`], { cwd: repo }));

// 5. Commit con el contenido exacto de dist, encima de lo publicado (índice aparte: no toca tu carpeta).
const tmp = mkdtempSync(join(tmpdir(), 'polygo-web-'));
try {
  const autor = { NAME: 'Polygo Web', EMAIL: 'web@polygoidiomas.com' };
  const env = { ...process.env, GIT_INDEX_FILE: join(tmp, 'index'), GIT_DIR: git(['rev-parse', '--absolute-git-dir']) };
  for (const quien of ['AUTHOR', 'COMMITTER'])
    for (const [k, v] of Object.entries(autor)) env[`GIT_${quien}_${k}`] = v;
  const enDist = (args) => git(args, { cwd: dist, env: { ...env, GIT_WORK_TREE: dist } });
  enDist(['-c', 'core.autocrlf=false', '-c', 'core.safecrlf=false', 'add', '-A', '-f', '.']);
  const arbol = enDist(['write-tree']);
  const cambios = git(['diff', '--stat=100', `origin/${PAGES}`, arbol]);
  if (!cambios) {
    console.log('✓ La web publicada ya es idéntica: no hay nada que publicar.');
  } else {
    console.log(`\nCambios contra lo publicado:\n${cambios}`);
    const cabeza = git(['log', '-1', '--format=%H', '--', 'website']);
    if (!push) {
      console.log('\nNo se publicó nada. Para publicar: npm run website:publish -- --push');
    } else {
      const titulo = git(['log', '-1', '--format=%s', '--', 'website']);
      const commit = enDist(['commit-tree', arbol, '-p', git(['rev-parse', `origin/${PAGES}`]), '-m', titulo, '-m', `Fuente: ${cabeza}`]);
      // Sin forzar: si alguien publicó mientras tanto, GitHub lo rechaza.
      try {
        git(['push', 'origin', `${commit}:refs/heads/${PAGES}`]);
      } catch (e) {
        frenar('GitHub rechazó la publicación.', [String(e.stderr || e.message).trim()]);
      }
      console.log(`\n✓ Publicado ${commit.slice(0, 7)} desde ${cabeza.slice(0, 7)}. Tarda ~1 min en verse.`);
      console.log('  Después: node website/indexnow.mjs');
    }
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
