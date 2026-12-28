// Levanta el entorno local entero. Ctrl+C lo apaga todo (también la base).
import { spawn, spawnSync } from 'node:child_process';
import { createWriteStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { DB, FUNCTIONS, HOME, keys, lanAddress, PG_BIN, PIDS, PORTS, REPO } from './config.mjs';
import { stopAll } from './stop.mjs';

stopAll();
const { secret, anon, service } = keys();
const data = join(HOME, 'pg');
const logs = join(HOME, 'logs');
mkdirSync(logs, { recursive: true });
if (!existsSync(data)) {
  console.error(`No existe la base local en ${data}. Ver tools/dev-local/README.md.`);
  process.exit(1);
}

// Nada de la terminal que apunte a producción llega a estos procesos.
const clean = Object.fromEntries(
  Object.entries(process.env).filter(
    ([k]) =>
      !/^PG[A-Z]*$/.test(k) && !/^(EXPO_PUBLIC_|SUPABASE_|META_|REVENUECAT_|GOOGLE_)/.test(k),
  ),
);
const children = [];
function run(name, command, args, { env = {}, cwd = REPO, inherit = false, shell = false } = {}) {
  const child = spawn(command, args, {
    cwd,
    env: { ...clean, ...env },
    shell,
    stdio: inherit ? 'inherit' : ['ignore', 'pipe', 'pipe'],
  });
  if (!inherit) {
    const log = createWriteStream(join(logs, `${name}.log`));
    child.stdout.pipe(log);
    child.stderr.pipe(log);
  }
  child.on('exit', (code) => {
    if (!stopping) console.error(`${name} se cerró (${code}). Mira ${join(logs, `${name}.log`)}`);
  });
  children.push(child);
  writeFileSync(PIDS, JSON.stringify(children.map((c) => c.pid)));
  return child;
}

let stopping = false;
function stop() {
  if (stopping) return;
  stopping = true;
  stopAll();
  process.exit(0);
}
process.on('SIGINT', stop);
process.on('SIGTERM', stop);

const options = `-p ${PORTS.db} -c listen_addresses=127.0.0.1`;
const up = spawnSync(
  join(PG_BIN, 'pg_ctl.exe'),
  ['-D', data, '-o', options, '-l', join(logs, 'pg.log'), '-w', 'start'],
  { stdio: 'ignore' },
);
if (up.status !== 0) {
  console.error(`La base no arrancó. Mira ${join(logs, 'pg.log')}`);
  process.exit(1);
}

const local = `http://127.0.0.1:${PORTS.gateway}`;
run('rest', join(HOME, 'bin/postgrest/postgrest.exe'), [], {
  env: {
    PATH: `${PG_BIN};${clean.PATH ?? clean.Path}`,
    PGRST_DB_URI: `postgres://authenticator:local@127.0.0.1:${PORTS.db}/${DB}`,
    PGRST_DB_SCHEMAS: 'public',
    PGRST_DB_ANON_ROLE: 'anon',
    PGRST_JWT_SECRET: secret,
    PGRST_DB_MAX_ROWS: '1000',
    PGRST_DB_POOL: '10',
    PGRST_SERVER_HOST: '127.0.0.1',
    PGRST_SERVER_PORT: String(PORTS.rest),
  },
});
run('gateway', process.execPath, ['tools/dev-local/gateway.mjs']);
FUNCTIONS.forEach((name, i) =>
  run(
    `fn-${name}`,
    join(HOME, 'bin/deno/deno.exe'),
    ['run', '-A', '--no-check', '--no-lock', '--watch', `supabase/functions/${name}/index.ts`],
    {
      env: {
        DENO_DIR: join(HOME, 'deno-cache'),
        DENO_NO_PACKAGE_JSON: '1',
        DENO_SERVE_ADDRESS: `tcp:127.0.0.1:${PORTS.functions + i}`,
        SUPABASE_URL: local,
        SUPABASE_SERVICE_ROLE_KEY: service,
      },
    },
  ),
);
run('battle', process.execPath, ['--import', 'tsx', 'src/index.ts'], {
  cwd: join(REPO, 'server'),
  env: { SUPABASE_URL: local, SUPABASE_SERVICE_ROLE_KEY: service, PORT: String(PORTS.battle) },
});

const ip = lanAddress();
console.log(`Servidor de desarrollo: http://${ip}:${PORTS.gateway}`);
if (!process.argv.includes('--no-app')) {
  run('app', 'npx expo start --dev-client --clear', [], {
    inherit: true,
    shell: true,
    env: {
      REACT_NATIVE_PACKAGER_HOSTNAME: ip,
      EXPO_PUBLIC_SUPABASE_URL: `http://${ip}:${PORTS.gateway}`,
      EXPO_PUBLIC_SUPABASE_ANON_KEY: anon,
      EXPO_PUBLIC_BATTLE_SERVER_URL: `http://${ip}:${PORTS.battle}`,
      // Sin tiendas, analítica ni anuncios de verdad: lo que está vacío no se usa ni se lee de .env.
      EXPO_PUBLIC_REVENUECAT_IOS_KEY: '',
      EXPO_PUBLIC_REVENUECAT_ANDROID_KEY: '',
      EXPO_PUBLIC_POSTHOG_KEY: '',
      EXPO_PUBLIC_META_DEV: '',
      EXPO_PUBLIC_EXPERIMENTS_FORCE: '1',
      EXPO_PUBLIC_DEV_BACKEND: '1',
    },
  });
}
