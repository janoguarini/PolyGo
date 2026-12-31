// Concurrencia real de la economía de Polys v2 (supabase/migrations/20270119120000_polys_economy_v2.sql)
// con PostgreSQL 17 local. PGlite tiene una sola conexión: acá cada «dispositivo» es un psql distinto
// y pg_sleep dentro de la transacción fuerza el solapamiento.
//
//   node --import tsx supabase/tests/pg17/polys-v2-concurrency.mjs
//
// Crea un clúster desechable (initdb, trust, puerto 55434) en el directorio temporal, carga el stub de
// Supabase y todas las migraciones (incluida la v2), la enciende, corre los escenarios y lo
// detiene. No toca ninguna base real. Variables: PG17_BIN, PG17_PORT.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { SUPABASE_STUB } from '../harness.mjs';
import { POLYS_DAILY } from '../../../shared/polysDaily.ts';

const BIN = process.env.PG17_BIN ?? 'C:/Program Files/PostgreSQL/17/bin';
const PORT = process.env.PG17_PORT ?? '55434';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const MIGRATIONS = join(ROOT, 'migrations');
const DIR = mkdtempSync(join(tmpdir(), 'polygo-pg17-polys-'));
const DATA = join(DIR, 'data');
// Nunca heredar la conexión de la terminal: si hay PGHOST/PGPASSWORD/… de producción cargadas, psql
// se conectaría ahí. Se borran todas las PG* y se fuerza el clúster local.
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^PG/i.test(k)));
Object.assign(env, { PGCLIENTENCODING: 'UTF8', PGHOST: '127.0.0.1', PGSSLMODE: 'disable' });
const CAPS = POLYS_DAILY.caps;

function run(cmd, args, { detach = false } = {}) {
  const r = spawnSync(
    join(BIN, cmd),
    args,
    detach ? { env, stdio: 'ignore' } : { env, encoding: 'utf8', maxBuffer: 1 << 28 },
  );
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(' ')}\n${r.stderr}`);
  return r.stdout;
}

const psqlFile = (file) =>
  run('psql.exe', [
    '-h',
    '127.0.0.1',
    '-p',
    PORT,
    '-U',
    'postgres',
    '-d',
    'polygo',
    '-v',
    'ON_ERROR_STOP=1',
    '-q',
    '-1',
    '-f',
    file,
  ]);

/** Un psql nuevo (una conexión) que corre `sql`; rechaza si falla. */
function session(sql, { delayMs = 0 } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const p = spawn(
        join(BIN, 'psql.exe'),
        [
          '-h',
          '127.0.0.1',
          '-p',
          PORT,
          '-U',
          'postgres',
          '-d',
          'polygo',
          '-v',
          'ON_ERROR_STOP=1',
          '-tA',
          '-q',
          '-f',
          '-',
        ],
        { env },
      );
      let out = '';
      let err = '';
      p.stdout.on('data', (d) => (out += d));
      p.stderr.on('data', (d) => (err += d));
      p.on('close', (code) =>
        code === 0
          ? resolve(out.split(String.fromCharCode(13)).join('').trim())
          : reject(new Error(err)),
      );
      p.stdin.end(sql);
    }, delayMs);
  });
}

/** Una llamada como la app (rol authenticated), reteniendo los bloqueos `holdS` segundos. */
const asApp = (user, call, holdS = 0.8) => `
  begin;
  set local role authenticated;
  select set_config('request.jwt.claim.sub', '${user}', true);
  select ${call};
  select pg_sleep(${holdS});
  commit;`;
const sync = (user, holdS) => asApp(user, `public.sync_polys('UTC')::text`, holdS);

async function main() {
  const t0 = Date.now();
  run('initdb.exe', ['-D', DATA, '-U', 'postgres', '-A', 'trust', '-E', 'UTF8', '--locale=C']);
  run(
    'pg_ctl.exe',
    [
      '-D',
      DATA,
      '-o',
      `-p ${PORT} -c max_connections=100`,
      '-l',
      join(DIR, 'log.txt'),
      '-w',
      'start',
    ],
    { detach: true },
  );
  try {
    run('psql.exe', [
      '-h',
      '127.0.0.1',
      '-p',
      PORT,
      '-U',
      'postgres',
      '-c',
      'create database polygo',
    ]);
    const stub = join(DIR, 'stub.sql');
    writeFileSync(stub, SUPABASE_STUB);
    psqlFile(stub);
    for (const f of readdirSync(MIGRATIONS)
      .filter((x) => x.endsWith('.sql'))
      .sort()) {
      psqlFile(join(MIGRATIONS, f));
    }
    await session(`update public.poly_economy_settings set v2_from = now() - interval '1 minute';`);
    console.log('base lista en', Math.round((Date.now() - t0) / 1000), 's');

    const lessonIds = (await session(`select id from public.lessons order by id limit 12;`)).split(
      '\n',
    );
    const newUser = async () =>
      (
        await session(
          `insert into auth.users (email) values ('${randomUUID()}@polys.dev') returning id;`,
        )
      ).split('\n')[0];
    const lessons = (user, n, offset = 0) => `
      insert into public.learning_sessions (id, user_id, kind, lesson_id, started_at, completed_at,
        duration_seconds, total_answers, first_try_total, first_try_correct, local_date)
      select gen_random_uuid(), '${user}', 'lesson', l, now() - interval '3 minutes', now(), 180, 10, 10, 10,
        (now() at time zone 'UTC')::date
      from unnest(array[${lessonIds
        .slice(offset, offset + n)
        .map((l) => `'${l}'`)
        .join(',')}]::text[]) l;`;
    const battles = (user, n) => `
      with b as (
        insert into public.battles (id, language_code, is_ranked, status, started_at, ended_at, has_bot)
        select gen_random_uuid(), 'en', true, 'completed', now() - interval '2 minutes', now(), true
        from generate_series(1, ${n}) returning id),
      p1 as (insert into public.battle_players (battle_id, slot, user_id, result, total_answers, correct_answers)
             select id, 1, '${user}', 'win', 10, 8 from b)
      insert into public.battle_players (battle_id, slot, user_id, result, bot_name, bot_avatar_id)
      select id, 2, null, 'loss', 'Bot', 'bolt' from b;`;
    const day = async (user) =>
      (
        await session(`select coalesce(max(lessons), 0) || ',' || coalesce(max(ranked), 0) || ',' || coalesce(max(missions), 0)
                       from public.poly_daily_earnings where user_id = '${user}';`)
      )
        .split(',')
        .map(Number);
    /** Saldo = suma del registro, y cada presupuesto = suma de su parte del registro. */
    const consistent = async (user) =>
      session(`select
        (select balance from public.poly_wallets where user_id = '${user}')
          = (select coalesce(sum(amount), 0) from public.poly_transactions where user_id = '${user}')
        and not exists (
          select 1 from public.poly_daily_earnings e
          where e.user_id = '${user}' and (
            e.lessons <> (select coalesce(sum(amount), 0) from public.poly_transactions t where t.user_id = e.user_id and t.day = e.day and t.bucket = 'lessons')
            or e.ranked <> (select coalesce(sum(amount), 0) from public.poly_transactions t where t.user_id = e.user_id and t.day = e.day and t.bucket = 'ranked')
            or e.missions <> (select coalesce(sum(amount), 0) from public.poly_transactions t where t.user_id = e.user_id and t.day = e.day and t.bucket = 'missions')));`);
    const duplicates = async (user) =>
      session(
        `select count(*) - count(distinct (reason, ref)) from public.poly_transactions where user_id = '${user}';`,
      );

    // P1: primera sincronización desde dos dispositivos a la vez.
    {
      const u = await newUser();
      await session(lessons(u, 2));
      await Promise.all([session(sync(u)), session(sync(u), { delayMs: 50 })]);
      assert.equal(await duplicates(u), '0');
      assert.equal(await consistent(u), 't');
      assert.equal(
        await session(`select balance from public.poly_wallets where user_id = '${u}';`),
        '0',
      );
      console.log('P1 ok: primera sincronización simultánea, nada previo pagado ni duplicado');
    }

    // P2: 12 lecciones nuevas, 4 sincronizaciones solapadas → exactamente el tope de lecciones.
    {
      const u = await newUser();
      await session(sync(u, 0));
      await session(lessons(u, 12));
      await Promise.all([0, 30, 60, 90].map((d) => session(sync(u), { delayMs: d })));
      assert.equal((await day(u))[0], CAPS.lessons);
      assert.equal(await duplicates(u), '0');
      assert.equal(await consistent(u), 't');
      console.log('P2 ok: 12 lecciones, 4 dispositivos →', await day(u));
    }

    // P3: 15 partidas válidas, 4 sincronizaciones solapadas → exactamente el tope de Ranked.
    {
      const u = await newUser();
      await session(sync(u, 0));
      await session(battles(u, 15));
      await Promise.all([0, 30, 60, 90].map((d) => session(sync(u), { delayMs: d })));
      assert.equal((await day(u))[1], CAPS.ranked);
      assert.equal(await duplicates(u), '0');
      assert.equal(await consistent(u), 't');
      console.log('P3 ok: 15 partidas, 4 dispositivos →', await day(u));
    }

    // P4: todo a la vez (lecciones, partidas y las misiones que se completan con eso), 5 dispositivos,
    // y nuevas partidas que llegan mientras otra sincronización tiene el bloqueo → nunca más de 150.
    {
      const u = await newUser();
      await session(sync(u, 0));
      await session(lessons(u, 12));
      await session(battles(u, 6));
      await Promise.all([
        ...[0, 40, 80].map((d) => session(sync(u), { delayMs: d })),
        session(battles(u, 10), { delayMs: 150 }),
        ...[300, 340].map((d) => session(sync(u), { delayMs: d })),
      ]);
      await session(sync(u, 0));
      const [l, r, m] = await day(u);
      assert.equal(l, CAPS.lessons);
      assert.equal(r, CAPS.ranked);
      assert.ok(m <= CAPS.missions);
      assert.ok(l + r + m <= CAPS.total);
      assert.equal(await duplicates(u), '0');
      assert.equal(await consistent(u), 't');
      console.log('P4 ok: todo junto, 5 dispositivos + partidas durante el bloqueo →', [l, r, m]);
    }

    // P5: abrir el cofre dos veces a la vez → uno lo abre, el otro recibe already_claimed.
    {
      const u = await newUser();
      await session(sync(u, 0));
      await session(lessons(u, 3));
      await session(battles(u, 3));
      await session(sync(u, 0));
      const done = await session(asApp(u, `(public.get_daily_missions('UTC') ->> 'all_done')`, 0));
      if (done.split('\n').includes('true')) {
        const results = await Promise.allSettled([
          session(asApp(u, `public.claim_mission_reward('UTC')::text`)),
          session(asApp(u, `public.claim_mission_reward('UTC')::text`), { delayMs: 50 }),
        ]);
        const ok = results.filter((x) => x.status === 'fulfilled').length;
        const already = results.filter(
          (x) => x.status === 'rejected' && /already_claimed/.test(String(x.reason)),
        ).length;
        assert.equal(ok, 1);
        assert.equal(already, 1);
        assert.equal(
          await session(
            `select count(*) from public.poly_transactions where user_id = '${u}' and reason = 'chest';`,
          ),
          '1',
        );
        assert.equal(await consistent(u), 't');
        console.log('P5 ok: cofre abierto una sola vez con dos toques simultáneos');
      } else {
        // La misión de aprender del día puede pedir algo distinto (p. ej. minutos): el escenario no aplica.
        console.log(
          'P5 omitido: las misiones de este usuario no se completan sólo con lecciones y partidas',
        );
      }
    }
    console.log('polys-v2-concurrency: OK en', Math.round((Date.now() - t0) / 1000), 's');
  } finally {
    run('pg_ctl.exe', ['-D', DATA, '-m', 'fast', 'stop']);
    rmSync(DIR, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
