// Dos teléfonos abriendo el mismo cofre de estrellas (20270505120000_star_chests.sql) con PostgreSQL 17
// local: PGlite tiene una sola conexión. Cada «teléfono» es un psql distinto.
//
//   PG17_PORT=55433 PG17_DB=polygo node supabase/tests/pg17/star-chests-concurrency.mjs
//
// Usa una base local que ya tenga la migración. Siempre 127.0.0.1: ignora las variables PG* del entorno,
// que apuntan a producción.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';

const BIN = process.env.PG17_BIN ?? 'C:/Program Files/PostgreSQL/17/bin';
const PORT = process.env.PG17_PORT ?? '55433';
const DB = process.env.PG17_DB ?? 'polygo';
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^PG(?!17)/i.test(k)));

function q(sql) {
  return new Promise((resolve, reject) => {
    const args = ['-h', '127.0.0.1', '-p', PORT, '-U', 'postgres', '-d', DB];
    const p = spawn(join(BIN, 'psql.exe'), [...args, '-v', 'ON_ERROR_STOP=1', '-tAq', '-f', '-'], {
      env: { ...env, PGCLIENTENCODING: 'UTF8' },
    });
    let out = '';
    let err = '';
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (err += d));
    p.on('close', (code) => (code === 0 ? resolve(out.trim()) : reject(new Error(err.trim()))));
    p.stdin.end(sql);
  });
}

await q(`update public.feature_switches set mode = 'on' where key = 'star_chests';`);
const user = await q(
  `insert into auth.users (email) values ('${randomUUID()}@c.dev') returning id;`,
);
// Cuatro lecciones con 3 estrellas: 12.
await q(`insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy,
           first_completed_at, last_completed_at)
         select '${user}', id, 1, 1, 1, now(), now() from public.lessons where is_published order by id limit 4;`);

/** La espera antes del commit asegura que las demás lleguen con ésta todavía abierta. */
const open = () =>
  q(`begin;
     set local role authenticated;
     set local "request.jwt.claim.sub" = '${user}';
     select public.open_star_chest(10);
     do $$ begin perform pg_sleep(0.3); end $$;
     commit;`);
const got = (await Promise.all(Array.from({ length: 8 }, open))).map((r) => JSON.parse(r));
assert.equal(got.filter((r) => !r.duplicate).length, 1);
assert.deepEqual(new Set(got.map((r) => `${r.stars}/${r.polys}`)), new Set(['10/20']));
assert.equal(new Set(got.map((r) => r.balance)).size, 1);
assert.equal(
  await q(`select count(*) || '/' || sum(amount) from public.poly_transactions
            where user_id = '${user}' and reason = 'star_chest';`),
  '1/20',
);
console.log('ok · 8 teléfonos a la vez, un solo pago y la misma respuesta para todos');
