// Benchmark local (PGlite, todas las migraciones): costo de las 5 RPC que carga el inicio con la
// safe_time_zone nueva (20270114120000) contra la original. No toca Supabase.
//   node --import tsx tools/perf/home-rpcs-bench.mjs
import { createDb, createUser, as } from '../../supabase/tests/harness.mjs';

const TZ = 'America/Argentina/Buenos_Aires';
const RPCS = [
  `select public.get_daily_missions('${TZ}')`,
  `select public.get_learning_summary('${TZ}')`,
  `select public.get_friend_daily_missions('${TZ}')`,
  `select public.get_welcome_rewards('${TZ}')`,
  `select public.get_streak_repair('${TZ}')`,
];

const db = await createDb();
const user = await createUser(db, 'bench@example.com');
await db
  .query(`update public.profiles set onboarding_completed = true where id = $1`, [user])
  .catch(() => {});

async function run(label, n = 15) {
  // Calentar
  await as(db, 'authenticated', user, async () => {
    for (const q of RPCS) await db.query(q);
  });
  const per = Object.fromEntries(RPCS.map((q) => [q.match(/public\.(\w+)/)[1], 0]));
  const t0 = performance.now();
  for (let i = 0; i < n; i++) {
    await as(db, 'authenticated', user, async () => {
      for (const q of RPCS) {
        const s = performance.now();
        await db.query(q);
        per[q.match(/public\.(\w+)/)[1]] += performance.now() - s;
      }
    });
  }
  const total = (performance.now() - t0) / n;
  for (const k of Object.keys(per)) per[k] = Number((per[k] / n).toFixed(2));
  console.log(JSON.stringify({ label, homeTotalMs: Number(total.toFixed(2)), perRpcMs: per }));
}

await run('nueva (tabla time_zone_names)');
await db.exec(`
  create or replace function public.safe_time_zone(p_time_zone text) returns text language sql stable
  set search_path = '' as $$
    select coalesce((select name from pg_catalog.pg_timezone_names where name = p_time_zone limit 1), 'UTC');
  $$;`);
await run('original (pg_timezone_names)');
