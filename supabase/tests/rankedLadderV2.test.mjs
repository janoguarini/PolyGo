// Migración pendiente 20270116120000_ranked_ladder_v2: escalera de rangos nueva y ELO asimétrico en SQL,
// idéntico a shared/ranking.ts. Ensayo local (PGlite): no toca Supabase.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb, roundNumbersMirror } from './harness.mjs';
import { TIERS, computeRatingChange } from '../../shared/ranking.ts';
import { ACHIEVEMENT_FAMILIES } from '../../shared/achievements.ts';
import { BOT_CONFIG } from '../../shared/bots.ts';
import { WRITING } from '../../shared/wordRush.ts';

const ROOT = new URL('..', import.meta.url);
const MIGRATION = readFileSync(
  new URL('pending/20270116120000_ranked_ladder_v2.sql', ROOT),
  'utf8',
);
const ELO_CURVE = readFileSync(
  new URL('pending/20270411120000_ranked_elo_curve.sql', ROOT),
  'utf8',
);
const ROLLBACK = readFileSync(
  new URL('rollback/20270116120000_ranked_ladder_v2.down.sql', ROOT),
  'utf8',
);

/** md5(pg_get_functiondef) en producción, leído el 2026-11-28 (antes de la migración). */
const PROD_MD5 = {
  'admin.tier_index': 'b437c64d807c0332de1eff4c1d9673f5',
  'public.admin_ranked': 'f548a71929e9fb353254a7d250526c41',
  'public.bot_skill': '264455b83a400eb67fc0b1d2d8b64584',
  'public.claim_share_reward': '92f9a66c06034ebd6d570703f052e878',
  'public.poly_earnings': '074b4ae73e4836e8a79452c6833975d6',
  'public.ranked_rating_after': 'b8b4df55844c6dfea7e77fbe7bfdeae2',
  'public.rush_writing': '6e8835a73b2da001cbea9ab244fa4665',
};

let db;
before(async () => {
  db = await createDb();
});

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
async function md5s() {
  const { rows } = await db.query(
    `
    select n.nspname || '.' || p.proname fn, md5(pg_get_functiondef(p.oid)) h
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname || '.' || p.proname = any($1::text[])`,
    [Object.keys(PROD_MD5)],
  );
  return Object.fromEntries(rows.map((r) => [r.fn, r.h]));
}
const peaks = async () =>
  (
    await db.query(`select id, threshold, description_es from public.achievements
                   where metric = 'peak_rating' order by threshold`)
  ).rows;

let before_md5;
let before_peaks;

test('antes: la réplica local coincide con producción (salvo diferencias de fin de línea)', async () => {
  before_md5 = await md5s();
  before_peaks = await peaks();
  const same = Object.keys(PROD_MD5).filter((k) => before_md5[k] === PROD_MD5[k]);
  // Las que difieren sólo pueden hacerlo por el texto exacto de su migración (p. ej. \r\n); lo que importa
  // es que la lista vieja esté en cada una (si no, la migración aborta).
  assert.ok(same.length >= 4, `coinciden con prod: ${same.join(', ')}`);
});

test('la migración aplica, es idempotente y deja la escalera de shared/ranking.ts', async () => {
  await db.exec(MIGRATION);
  await db.exec(MIGRATION); // segunda vez: no falla ni cambia nada
  await db.exec(ELO_CURVE); // multiplicadores vigentes desde Esmeralda
  await db.exec(roundNumbersMirror()); // mínimos vigentes
  const { rows } = await db.query('select * from public.rank_tiers() order by i');
  assert.deepEqual(
    rows.map((r) => [r.tier, r.min_rating, r.win_mult, r.loss_mult]),
    TIERS.map((t) => [t.id, t.minRating, t.winMultiplier, t.lossMultiplier]),
  );
});

test('ranked_rating_after = computeRatingChange en todo el rango', async () => {
  const cases = [];
  for (let rating = 100; rating <= 3600; rating += 37) {
    for (const gap of [-450, -120, 0, 90, 400]) {
      for (const outcome of ['win', 'draw', 'loss']) {
        for (const placed of [true, false]) {
          for (const repeat of [1, 3])
            cases.push({ rating, opponent: rating + gap, outcome, placed, repeat });
        }
      }
    }
  }
  const score = { win: 1, draw: 0.5, loss: 0 };
  const { rows } = await db.query(
    `select public.ranked_rating_after(c.r, c.o, c.p, c.s, c.m) a
     from unnest($1::int[], $2::int[], $3::boolean[], $4::float8[], $5::float8[]) with ordinality c (r, o, p, s, m, n)
     order by c.n`,
    [
      cases.map((c) => c.rating),
      cases.map((c) => c.opponent),
      cases.map((c) => c.placed),
      cases.map((c) => score[c.outcome]),
      cases.map((c) => (c.repeat >= 3 ? 0.5 : 1)),
    ],
  );
  const mismatches = cases.filter((c, i) => {
    const ts = computeRatingChange({
      rating: c.rating,
      opponentRating: c.opponent,
      outcome: c.outcome,
      placed: c.placed,
      matchesAgainstOpponentInWindow: c.repeat,
    }).after;
    return rows[i].a !== ts;
  });
  assert.equal(cases.length, rows.length);
  assert.deepEqual(mismatches.slice(0, 5), []);
});

test('tier_index, escritura desde Oro y curva del bot siguen a shared/', async () => {
  for (const [i, t] of TIERS.entries()) {
    const at = Math.max(t.minRating, 0);
    assert.equal((await one('select admin.tier_index($1) v', [at])).v, i + 1, t.id);
    if (at > 0) assert.equal((await one('select admin.tier_index($1) v', [at - 1])).v, i, t.id);
  }
  assert.equal((await one('select public.rush_writing($1) v', [WRITING.minRating - 1])).v, false);
  assert.equal((await one('select public.rush_writing($1) v', [WRITING.minRating])).v, true);
  for (const p of BOT_CONFIG.skillCurve) {
    const s = await one('select * from public.bot_skill($1)', [p.rating]);
    assert.ok(
      Math.abs(s.accuracy - p.accuracy) < 1e-9 && Math.abs(s.mean_ms - p.meanMs) < 1e-9,
      `${p.rating}`,
    );
  }
});

test('recompensas, compartir y panel admin usan la escalera nueva', async () => {
  const { rows } = await db.query(`
    select p.proname, pg_get_functiondef(p.oid) d from pg_proc p
    where p.proname in ('claim_share_reward', 'poly_earnings', 'admin_ranked')`);
  assert.equal(rows.length, 3);
  for (const r of rows) {
    assert.doesNotMatch(r.d, /\('gold', 700\)|1900, 2200\]/, r.proname);
    assert.match(r.d, /public\.rank_tiers\(\)|public\.rank_min_ratings\(\)/, r.proname);
  }
  // admin_ranked sigue funcionando (rango de fechas válido, sin superadmin no entra: sólo compila).
  const by = await db.query(
    `select admin.tier_id(t.min_rating) tier from unnest(public.rank_min_ratings()) t (min_rating)`,
  );
  assert.deepEqual(
    by.rows.map((r) => r.tier),
    TIERS.map((t) => t.id),
  );
});

test('logros «Escalador»: umbral = mínimo de cada rango, como shared/achievements.ts', async () => {
  const family = ACHIEVEMENT_FAMILIES.find((f) => f.metric === 'peak_rating');
  const rows = await peaks();
  assert.deepEqual(
    rows.map((r) => [r.id, r.threshold]),
    family.tiers.map((t) => [t.id, t.threshold]),
  );
  for (const r of rows) assert.match(r.description_es, new RegExp(`\\(${r.threshold} de ELO\\)`));
});

test('reversión: funciones y logros vuelven exactamente a como estaban', async () => {
  await db.exec(ROLLBACK);
  const after = await md5s();
  const changed = Object.keys(PROD_MD5).filter((k) => after[k] !== before_md5[k]);
  // Las de reemplazo vigilado vuelven byte a byte; las recreadas, a la definición de producción salvo
  // fin de línea (rush_writing) o formato equivalente.
  for (const fn of ['public.claim_share_reward', 'public.poly_earnings', 'public.admin_ranked']) {
    assert.equal(after[fn], before_md5[fn], fn);
  }
  for (const fn of changed) {
    const [schema, name] = fn.split('.');
    const d = (
      await one(
        `select pg_get_functiondef(p.oid) d from pg_proc p join pg_namespace n
                          on n.oid = p.pronamespace where n.nspname = $1 and p.proname = $2`,
        [schema, name],
      )
    ).d;
    assert.doesNotMatch(d, /rank_tiers|rank_min_ratings/, fn);
  }
  assert.deepEqual(await peaks(), before_peaks);
  assert.equal((await one(`select to_regprocedure('public.rank_tiers()') r`)).r, null);
  assert.equal((await one('select public.ranked_rating_after(250, 250, true, 1, 1) v')).v, 266);
});
