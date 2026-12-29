// Rutas, puertos y claves del entorno local. Las claves se inventan la primera vez y quedan fuera del repo.
import { Buffer } from 'node:buffer';
import { randomBytes, createHmac } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { networkInterfaces } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const HOME = process.env.POLYGO_DEV_HOME ?? join(REPO, '..', 'Polygo-dev-local');
/** Conector de PostgreSQL: instalado en HOME, no es una dependencia de la app. */
export const pg = createRequire(join(HOME, 'package.json'))('pg');
/** Si otro programa usa un puerto (Docker, por ejemplo), HOME/ports.json lo cambia: { "gateway": 54421 }. */
const portsFile = join(HOME, 'ports.json');
export const PORTS = {
  ...{ db: 55432, rest: 54331, functions: 54341, gateway: 54321, battle: 3001 },
  ...(existsSync(portsFile) ? JSON.parse(readFileSync(portsFile, 'utf8')) : {}),
};
export const FUNCTIONS = ['learning-session', 'coach-patterns', 'plus-store'];
export const PG_BIN = process.env.PG_BIN ?? 'C:/Program Files/PostgreSQL/17/bin';
/** Los procesos que levantó start.mjs, para apagar sólo esos. */
export const PIDS = join(HOME, 'pids.json');
export const DB = 'polygo_dev';

const b64 = (v) => Buffer.from(typeof v === 'string' ? v : JSON.stringify(v)).toString('base64url');

export function sign(payload, secret) {
  const body = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64(payload)}`;
  return `${body}.${createHmac('sha256', secret).update(body).digest('base64url')}`;
}

/** Devuelve el contenido del token, o null si la firma no es nuestra o venció. */
export function verify(token, secret) {
  const [head, body, signature] = String(token ?? '').split('.');
  if (!head || !body || !signature) return null;
  const good = createHmac('sha256', secret).update(`${head}.${body}`).digest('base64url');
  if (good !== signature) return null;
  const payload = JSON.parse(Buffer.from(body, 'base64url').toString());
  return payload.exp && payload.exp * 1000 < Date.now() ? null : payload;
}

export function keys() {
  const file = join(HOME, 'keys.json');
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
  mkdirSync(HOME, { recursive: true });
  const secret = randomBytes(32).toString('hex');
  const exp = Math.floor(Date.now() / 1000) + 10 * 365 * 86400;
  const made = {
    secret,
    dbPassword: randomBytes(16).toString('hex'),
    anon: sign({ role: 'anon', iss: 'polygo-dev-local', exp }, secret),
    service: sign({ role: 'service_role', iss: 'polygo-dev-local', exp }, secret),
  };
  writeFileSync(file, JSON.stringify(made, null, 2));
  return made;
}

/** La dirección de esta PC en el wifi (nunca la de máquinas virtuales). */
export function lanAddress() {
  if (process.env.POLYGO_DEV_IP) return process.env.POLYGO_DEV_IP;
  for (const [name, list] of Object.entries(networkInterfaces())) {
    if (/wsl|vethernet|docker|loopback/i.test(name)) continue;
    const found = list?.find((a) => a.family === 'IPv4' && !a.internal);
    if (found) return found.address;
  }
  return '127.0.0.1';
}

/** Conexión como dueño de la base local; nunca lee las variables PG* de la terminal. */
export const dbConfig = (database = DB) => ({
  host: '127.0.0.1',
  port: PORTS.db,
  user: 'postgres',
  password: 'local',
  ssl: false,
  database,
});
