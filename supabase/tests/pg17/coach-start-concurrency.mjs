// Dos teléfonos a la vez en el Coach (20270420120000_coach_results.sql) con PostgreSQL 17 local: PGlite
// tiene una sola conexión. Cada «teléfono» es un psql distinto.
//
//   PG17_PORT=55433 PG17_DB=polygo node supabase/tests/pg17/coach-start-concurrency.mjs
//
// Usa una base local ya cargada con el stub, las migraciones y esta (cargarlas lleva ~20 min). Siempre
// 127.0.0.1: ignora las variables PG* del entorno, que apuntan a producción.
//   C1 · 8 teléfonos empiezan con ids distintos: una sola sesión y una sola prueba gastada.
//   C2 · 8 reintentos del mismo id: la misma sesión, una prueba.
//   C3 · patrones y Ranked a la vez: nunca más de dos pruebas.
//   C4 · 8 avisos de fin a la vez: un resultado por tema y ejercicio, y un día de racha.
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
const many = (n, fn) => Promise.allSettled(Array.from({ length: n }, (_, i) => fn(i)));
const learner = () =>
  q(`insert into auth.users (email) values ('${randomUUID()}@c.dev') returning id;`);
const ids = Array.from({ length: 9 }, (_, i) => `e${i}`);
const payload = JSON.stringify({
  exercises: ids.map((id) => ({ id })),
  topicOf: Object.fromEntries(ids.map((id, i) => [id, i % 2 ? 'en.too' : 'en.past_tense'])),
  topics: { 'en.too': { pattern: 'en.too' }, 'en.past_tense': { pattern: 'en.past_tense' } },
  items: Object.fromEntries(ids.map((id) => [id, { key: `fill_blank:${id}`, origin: 'coach' }])),
});
/** La espera antes del commit asegura que las demás lleguen con ésta todavía abierta. */
const start = (user, id, kind = 'patterns') =>
  q(`begin;
     set local role service_role;
     select public.coach_start_session('${user}', '${id}', '${kind}', 'en', 'es', 0, '${payload}') ->> 'session_id';
     do $$ begin perform pg_sleep(0.3); end $$;
     commit;`);
const trials = async (user) =>
  Number(
    await q(`select count(*) from public.coach_sessions where user_id = '${user}' and trial;`),
  );
const values = (settled) =>
  settled.map((r) => {
    assert.equal(r.status, 'fulfilled', r.reason?.message);
    return r.value;
  });

const c1 = await learner();
const got = values(await many(8, () => start(c1, randomUUID())));
assert.equal(new Set(got).size, 1);
assert.equal(await trials(c1), 1);
console.log('ok C1 · 8 teléfonos, una sesión, una prueba');

const c2 = await learner();
const id = randomUUID();
assert.deepEqual(new Set(values(await many(8, () => start(c2, id)))), new Set([id]));
assert.equal(await trials(c2), 1);
console.log('ok C2 · 8 reintentos, la misma sesión');

const c3 = await learner();
values(await many(8, (i) => start(c3, randomUUID(), i % 2 ? 'patterns' : 'ranked')));
assert.equal(await trials(c3), 2);
console.log('ok C3 · nunca más de dos pruebas');

const results = JSON.stringify(ids.map((x) => ({ id: x, first: true, solved: true })));
const done = values(
  await many(8, () =>
    q(`begin;
       set local role authenticated;
       set local "request.jwt.claim.sub" = '${c2}';
       select public.coach_finish_session('${id}', '${results}', now(), 'America/Argentina/Buenos_Aires') ->> 'duplicate';
       do $$ begin perform pg_sleep(0.2); end $$;
       commit;`),
  ),
);
assert.equal(done.filter((d) => d === 'false').length, 1);
const count = (table) => q(`select count(*) from public.${table} where user_id = '${c2}';`);
assert.equal(await count('coach_topic_results'), '2');
assert.equal(await count('coach_item_results'), '9');
assert.equal(await count('user_daily_activity'), '1');
console.log('ok C4 · 8 avisos de fin, un resultado y un día');
