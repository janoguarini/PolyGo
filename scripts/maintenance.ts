/**
 * Prende o apaga la pantalla de mantenimiento de la app (shared/maintenance.ts). Sólo cambia
 * status.json en la rama gh-pages (GitHub Pages → https://polygoidiomas.com/status.json) con la API de
 * GitHub (gh CLI logueado). No toca la base, ni la app, ni el resto del sitio. Pages lo publica en ~1 min.
 *
 *   npm run maintenance -- on --minutes 15
 *   npm run maintenance -- on --minutes 20 --message "Estamos ampliando el servidor. ¡Ya volvemos!"
 *   npm run maintenance -- off
 *   npm run maintenance -- status
 *
 * --minutes: cuenta regresiva que ve la gente (sin el flag, no se muestra hora estimada).
 * --message: mensaje propio en español (los demás idiomas ven el texto estándar traducido).
 */
import { execFileSync } from 'node:child_process';

import { MAINTENANCE_STATUS_URL, parseMaintenance } from '../shared/maintenance';

const REPO = 'janoguarini/PolyGo';
const BRANCH = 'gh-pages';
const PATH = 'status.json';
// Identidad genérica del sitio (como las publicaciones de gh-pages).
const COMMITTER = { name: 'Polygo Web', email: 'web@polygoidiomas.com' };

const args = process.argv.slice(2);
const cmd = args[0];
const opt = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const gh = (ghArgs: string[], input?: string) =>
  execFileSync('gh', ghArgs, { encoding: 'utf8', input, stdio: ['pipe', 'pipe', 'inherit'] });

async function live() {
  const res = await fetch(`${MAINTENANCE_STATUS_URL}?t=${Date.now()}`, { cache: 'no-store' });
  return res.ok ? parseMaintenance(await res.json()) : null;
}

async function main() {
  if (cmd === 'status') {
    console.log('Publicado ahora:', JSON.stringify(await live()));
    return;
  }
  if (cmd !== 'on' && cmd !== 'off') {
    console.error('Uso: npm run maintenance -- on [--minutes N] [--message "…"] | off | status');
    process.exit(1);
  }
  const body: Record<string, unknown> = { active: cmd === 'on' };
  if (cmd === 'on') {
    const minutes = Number(opt('minutes'));
    if (opt('minutes') !== undefined) {
      if (!Number.isFinite(minutes) || minutes <= 0 || minutes > 24 * 60)
        throw new Error('--minutes tiene que ser un número entre 1 y 1440');
      body.until = new Date(Date.now() + minutes * 60_000).toISOString();
    }
    const message = opt('message');
    if (message) body.message = { es: message };
  }
  const content = `${JSON.stringify(body, null, 2)}\n`;

  let sha: string | undefined;
  try {
    sha = JSON.parse(gh(['api', `repos/${REPO}/contents/${PATH}?ref=${BRANCH}`])).sha;
  } catch {
    sha = undefined; // todavía no existe en gh-pages
  }
  const payload = {
    message: cmd === 'on' ? 'Mantenimiento: activado' : 'Mantenimiento: desactivado',
    content: Buffer.from(content).toString('base64'),
    branch: BRANCH,
    committer: COMMITTER,
    ...(sha ? { sha } : {}),
  };
  gh(
    ['api', '-X', 'PUT', `repos/${REPO}/contents/${PATH}`, '--input', '-'],
    JSON.stringify(payload),
  );
  console.log(`gh-pages/${PATH} →`, content.trim());

  // Esperar a que GitHub Pages lo publique (hasta ~3 min).
  for (let i = 0; i < 36; i++) {
    const now = await live().catch(() => null);
    if (now && now.active === body.active) {
      console.log(`Publicado en ${MAINTENANCE_STATUS_URL}: active = ${now.active}`);
      return;
    }
    await new Promise((r) => setTimeout(r, 5_000));
  }
  console.log('Commit hecho; GitHub Pages todavía no lo muestra (puede tardar un poco más).');
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
