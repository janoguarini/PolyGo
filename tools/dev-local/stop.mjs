// Apaga lo que levantó start.mjs (sólo eso) y la base local.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { HOME, PG_BIN, PIDS } from './config.mjs';

const OURS = /^(node|deno|postgrest|cmd)\.exe$/i;

export function stopAll() {
  if (existsSync(PIDS)) {
    for (const pid of JSON.parse(readFileSync(PIDS, 'utf8'))) {
      // Windows reusa los números: sólo se cierra si sigue siendo uno de estos programas.
      const row = spawnSync('tasklist', [
        '/FI',
        `PID eq ${pid}`,
        '/FO',
        'CSV',
        '/NH',
      ]).stdout.toString();
      if (OURS.test(row.split('"')[1] ?? ''))
        spawnSync('taskkill', ['/PID', String(pid), '/T', '/F']);
    }
    rmSync(PIDS);
  }
  spawnSync(join(PG_BIN, 'pg_ctl.exe'), ['-D', join(HOME, 'pg'), '-m', 'fast', 'stop'], {
    stdio: 'ignore',
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) stopAll();
