// Catálogo, colección 3 (supabase/migrations/20270121120000_catalog_rewards.sql).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

import { createDb, createUser, as, applySharedMirrorPending } from './harness.mjs';
import { COSMETICS } from '../../shared/cosmetics.ts';
import {
  COURSE_SKIN_REWARDS,
  STREAK_FRAME_REWARDS,
  UNITS_PER_LEVEL,
} from '../../shared/cosmeticRewards.ts';
import { TIERS } from '../../shared/ranking.ts';

let db;
before(async () => {
  db = await createDb();
  await applySharedMirrorPending(db);
});

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
const rpc = (u, sql, params = []) =>
  as(db, 'authenticated', u, async () => (await db.query(sql, params)).rows[0]?.r);
const asService = (sql, params = []) =>
  as(db, 'service_role', null, async () => (await db.query(sql, params)).rows[0]?.r);
const owned = async (u) =>
  (
    await db.query(
      `select item_id from public.user_cosmetics where user_id = $1 order by item_id`,
      [u],
    )
  ).rows.map((r) => r.item_id);
const balance = async (u) =>
  (await one(`select balance from public.poly_wallets where user_id = $1`, [u])).balance;
const setBalance = (u, n) =>
  db.query(
    `insert into public.poly_wallets (user_id, balance, initialized) values ($1, $2, true)
     on conflict (user_id) do update set balance = excluded.balance`,
    [u, n],
  );
let n = 0;
async function player(prefix) {
  n += 1;
  const id = await createUser(db, `${prefix}${n}@test.dev`);
  await db.query(
    `update public.profiles set username = $2, onboarding_completed_at = now() where id = $1`,
    [id, `${prefix}${n}`],
  );
  return id;
}

test('espejos: reglas de recompensas y umbrales de rango', async () => {
  const { r } = await one('select public.cosmetic_reward_rules() as r');
  assert.deepEqual(r.streak, JSON.parse(JSON.stringify(STREAK_FRAME_REWARDS)));
  assert.deepEqual(r.course, JSON.parse(JSON.stringify(COURSE_SKIN_REWARDS)));
  assert.equal(r.unitsPerLevel, UNITS_PER_LEVEL);
  for (const t of TIERS) {
    const { f } = await one('select public.season_tier_floor($1) as f', [t.id]);
    assert.equal(f, t.minRating, t.id);
  }
});

test('catálogo: cosmetic_items replica shared/cosmetics.ts (los 9 activos, precios aprobados, 10 nuevos)', async () => {
  const { rows } = await db.query(
    `select id, kind, rarity, price, source, is_available as available, is_retired as retired
     from public.cosmetic_items order by position`,
  );
  assert.deepEqual(
    rows,
    COSMETICS.map(({ id, kind, rarity, price, source, available, retired }) => ({
      id,
      kind,
      rarity,
      price,
      source,
      available,
      retired,
    })),
  );
  const price = Object.fromEntries(rows.map((r) => [r.id, r.price]));
  assert.deepEqual(
    ['skin-samurai', 'skin-guardian', 'skin-omega', 'frame_diamond', 'bg_temple'].map(
      (id) => price[id],
    ),
    [850, 1300, 2000, 1300, 1300],
  );
  assert.equal(rows.filter((r) => !r.available && !r.retired).length, 0, 'nada queda «sin arte»');
});

test('las 5 compras nuevas: descuentan una sola vez, quedan en el inventario y se equipan', async () => {
  const u = await player('buy');
  await setBalance(u, 10000);
  for (const [id, cost] of [
    ['skin-samurai', 850],
    ['skin-guardian', 1300],
    ['skin-omega', 2000],
    ['frame_diamond', 1300],
    ['bg_temple', 1300],
  ]) {
    const before = await balance(u);
    await rpc(u, 'select public.buy_cosmetic($1) as r', [id]);
    assert.equal(await balance(u), before - cost, id);
    await assert.rejects(rpc(u, 'select public.buy_cosmetic($1) as r', [id]), /item_owned/);
    assert.equal(await balance(u), before - cost, `${id}: sin segundo cobro`);
  }
  assert.deepEqual(await owned(u), [
    'bg_temple',
    'frame_diamond',
    'skin-guardian',
    'skin-omega',
    'skin-samurai',
  ]);
  await rpc(u, `select public.equip_cosmetic('frame', 'frame_diamond') as r`);
  await rpc(u, `select public.equip_cosmetic('frame', null) as r`);
  await rpc(u, `select public.equip_cosmetic('skin', 'skin-omega') as r`);
  assert.equal(
    (await one(`select avatar_id from public.profiles where id = $1`, [u])).avatar_id,
    'skin-omega',
  );
});

test('lo exclusivo no se compra (invitaciones, racha, idioma, temporada, evento, Plus)', async () => {
  const u = await player('excl');
  await setBalance(u, 99999);
  for (const id of [
    'skin-social-explorer',
    'skin-team-legend',
    'frame_referral_legend',
    'frame_event',
    'frame_streak_30',
    'skin-french',
    'frame_season_1',
    'bg_plus_diamond',
  ]) {
    await assert.rejects(
      rpc(u, 'select public.buy_cosmetic($1) as r', [id]),
      /item_not_for_sale/,
      id,
    );
  }
  assert.equal(await balance(u), 99999);
});

test('racha: el marco se entrega por la mejor racha del servidor, una sola vez', async () => {
  const u = await player('streak');
  const days = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const study = (ago) =>
    db.query(
      `insert into public.user_daily_activity (user_id, activity_date, sessions_completed, answers, correct_answers, seconds_spent)
       select $1, (now() at time zone 'UTC')::date - g, 1, 1, 1, 60 from unnest($2::int[]) g on conflict do nothing`,
      [u, ago],
    );
  await study(days(0, 28)); // 29 días
  let r = await rpc(u, 'select public.sync_cosmetic_rewards() as r');
  assert.deepEqual(r.granted, []);
  assert.equal(r.progress.best_streak, 29);
  await study([29]); // 30
  r = await rpc(u, 'select public.sync_cosmetic_rewards() as r');
  assert.deepEqual(r.granted, ['frame_streak_30']);
  r = await rpc(u, 'select public.sync_cosmetic_rewards() as r');
  assert.deepEqual(r.granted, [], 'no se entrega dos veces');
  assert.deepEqual(await owned(u), ['frame_streak_30']);
});

test('idioma: la skin pide el nivel completo (empezar el curso no alcanza)', async () => {
  const u = await player('course');
  // Preparación: en la base de pruebas sólo están publicados los A1 (y el A2 de inglés); se publica
  // localmente Italiano A2 (12 unidades y sus lecciones) para tener un nivel completo que probar.
  await db.query(
    `update public.curriculum_units set is_published = true where language_code = 'it' and level = 'A2'`,
  );
  await db.query(
    `update public.lessons set is_published = true where unit_id in (select id from public.curriculum_units where language_code = 'it' and level = 'A2')`,
  );
  // La primera regla de idioma cuyo nivel tiene 12 unidades publicadas en UN mismo curso (desde
  // 20270212120000 el avance se cuenta por curso: it-from-es y it-from-en no se suman). Depende del
  // contenido cargado en esta base.
  let rule = null;
  let units = [];
  for (const r of COURSE_SKIN_REWARDS) {
    const { rows } = await db.query(
      `select (array_agg(u.id order by u.position))[1:12] as ids
       from public.curriculum_units u
       where u.language_code = $1 and u.level = $2 and u.is_published
       group by u.course_code
       having count(*) >= 12
       order by u.course_code
       limit 1`,
      [r.language, r.level],
    );
    if (rows.length === 1) {
      rule = r;
      units = rows[0].ids.map((id) => ({ id }));
      break;
    }
  }
  assert.ok(rule, 'algún nivel con regla tiene 12 unidades publicadas');
  const complete = (unitIds) =>
    db.query(
      `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy, first_completed_at, last_completed_at)
       select $1, l.id, 1, 1, 1, now(), now() from public.lessons l where l.unit_id = any($2::text[]) and l.is_published
       on conflict do nothing`,
      [u, unitIds],
    );
  let r = await rpc(u, 'select public.sync_cosmetic_rewards() as r');
  assert.equal(r.progress.course_units[rule.item], 0);
  await complete(units.slice(0, 11).map((x) => x.id));
  r = await rpc(u, 'select public.sync_cosmetic_rewards() as r');
  assert.equal(r.progress.course_units[rule.item], 11);
  assert.ok(!r.granted.includes(rule.item));
  await complete([units[11].id]);
  r = await rpc(u, 'select public.sync_cosmetic_rewards() as r');
  assert.ok(r.granted.includes(rule.item));
  await rpc(u, `select public.equip_cosmetic('skin', $1) as r`, [rule.item]);
});

// Publica localmente un nivel de un curso (unidades y lecciones) y devuelve sus unidades en orden.
async function publishLevel(course, level) {
  await db.query(
    `update public.curriculum_units set is_published = true where course_code = $1 and level = $2`,
    [course, level],
  );
  await db.query(
    `update public.lessons set is_published = true
     where unit_id in (select id from public.curriculum_units where course_code = $1 and level = $2)`,
    [course, level],
  );
  const { rows } = await db.query(
    `select id from public.curriculum_units where course_code = $1 and level = $2 order by position`,
    [course, level],
  );
  return rows.map((r) => r.id);
}
const completeUnits = (u, unitIds) =>
  db.query(
    `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy, first_completed_at, last_completed_at)
     select $1, l.id, 1, 1, 1, now(), now() from public.lessons l where l.unit_id = any($2::text[]) and l.is_published
     on conflict do nothing`,
    [u, unitIds],
  );

test('idioma: mezclar cursos del mismo idioma no suma (Inglés B2 desde es + desde pt)', async () => {
  const u = await player('mix');
  const es = await publishLevel('en-from-es', 'B2');
  const pt = await publishLevel('en-from-pt', 'B2');
  assert.equal(es.length, 12);
  assert.equal(pt.length, 12);
  await completeUnits(u, [...es.slice(0, 6), ...pt.slice(0, 6)]); // 12 unidades, pero 6 + 6
  let r = await rpc(u, 'select public.sync_cosmetic_rewards() as r');
  assert.ok(!r.granted.includes('skin-british'), '6 + 6 de cursos distintos no alcanza');
  assert.equal(r.progress.course_units['skin-british'], 6);
  assert.equal(r.progress.course_totals['skin-british'], 12);
  await completeUnits(u, es.slice(6));
  r = await rpc(u, 'select public.sync_cosmetic_rewards() as r');
  assert.ok(r.granted.includes('skin-british'), 'un curso completo sí');
});

test('idioma: alcanzan 12 unidades aunque el nivel tenga más (Francés A2 tiene 13; 20270212120000)', async () => {
  const u = await player('fr13');
  const fr = await publishLevel('fr-from-es', 'A2');
  assert.equal(fr.length, 13);
  await completeUnits(u, fr.slice(0, 11));
  let r = await rpc(u, 'select public.sync_cosmetic_rewards() as r');
  assert.ok(!r.granted.includes('skin-french'), '11 no alcanza');
  assert.equal(r.progress.course_units['skin-french'], 11);
  assert.equal(r.progress.course_totals['skin-french'], 12);
  // Cualquier 12 de las 13 (no hace falta que sean las primeras).
  await completeUnits(u, [fr[12]]);
  r = await rpc(u, 'select public.sync_cosmetic_rewards() as r');
  assert.ok(r.granted.includes('skin-french'));
  assert.equal(r.progress.course_units['skin-french'], 12);
});

test('temporada: premia el rango FINAL al cerrar, una vez, sólo el servidor', async () => {
  const { id: season } = await one(
    `insert into public.seasons (name, starts_at, ends_at, status) values ('Test', now() - interval '60 days', now() - interval '1 day', 'finished') returning id`,
  );
  await db.query(
    `insert into public.season_rewards (season_id, min_tier, item_ids, badge_id) values
       ($1, 'gold', '{frame_season_1}', 'season_1_gold'), ($1, 'diamond', '{frame_season_1}', 'season_1_diamond'),
       ($1, 'grandmaster', '{frame_season_1}', 'season_1_grandmaster')`,
    [season],
  );
  const rate = async (u, ratings) => {
    for (const r of ratings) {
      const { id: b } = await one(
        `insert into public.battles (language_code, mode, is_ranked, status, protocol_version, started_at, ended_at)
         values ('en', 'word_rush', true, 'completed', 1, now(), now()) returning id`,
      );
      await db.query(
        `insert into public.rating_history (user_id, language_code, season_id, battle_id, reason, rating_before, rating_after, created_at)
         values ($1, 'en', $2, $3, 'battle', 100, $4, clock_timestamp())`,
        [u, season, b, r],
      );
    }
  };
  const peakThenGold = await player('s1a');
  const diamond = await player('s1b');
  const gm = await player('s1c');
  const silver = await player('s1d');
  await rate(peakThenGold, [2300, 800]); // tocó Diamante pero TERMINÓ en Oro
  await rate(diamond, [2200]);
  await rate(gm, [3400]);
  await rate(silver, [500]);

  await assert.rejects(
    rpc(silver, 'select public.close_season($1) as r', [season]),
    /permission denied/,
  );
  const res = await asService('select public.close_season($1) as r', [season]);
  assert.equal(res.rewarded, 3);
  const badges = async (u) =>
    (await db.query(`select badge_id from public.user_badges where user_id = $1`, [u])).rows.map(
      (r) => r.badge_id,
    );
  assert.deepEqual(await badges(peakThenGold), ['season_1_gold']);
  assert.deepEqual(await badges(diamond), ['season_1_diamond']);
  assert.deepEqual(await badges(gm), ['season_1_grandmaster']);
  assert.deepEqual(await badges(silver), []);
  assert.deepEqual(await owned(gm), ['frame_season_1']);
  const again = await asService('select public.close_season($1) as r', [season]);
  assert.equal(again.rewarded, 0, 'cerrar otra vez no entrega nada');
  const { c } = await one(
    `select count(*)::int as c from public.season_reward_grants where season_id = $1`,
    [season],
  );
  assert.equal(c, 3, 'historial: una fila por premiado');
});

test('temporada activa: no se cierra antes de terminar (salvo forzado), y una programada nunca', async () => {
  const active = await one(`select id from public.seasons where status = 'active' limit 1`);
  if (active) {
    await db.query(`update public.seasons set ends_at = now() + interval '10 days' where id = $1`, [
      active.id,
    ]);
    await assert.rejects(
      asService('select public.close_season($1) as r', [active.id]),
      /season_not_over/,
    );
  }
  const { id: sched } = await one(
    `insert into public.seasons (name, starts_at, ends_at, status) values ('Futura', now() + interval '30 days', now() + interval '60 days', 'scheduled') returning id`,
  );
  await assert.rejects(
    asService('select public.close_season($1) as r', [sched]),
    /season_not_started/,
  );
});

test('evento: el marco sólo se reclama con la ventana abierta, una vez', async () => {
  const u = await player('event');
  await assert.rejects(
    rpc(u, `select public.claim_event_item('frame_event') as r`),
    /event_closed/,
  );
  await db.query(
    `insert into public.event_windows (item_id, starts_at, ends_at) values ('frame_event', now() - interval '1 hour', now() + interval '1 day')`,
  );
  assert.deepEqual(await rpc(u, `select public.claim_event_item('frame_event') as r`), {
    granted: true,
  });
  assert.deepEqual(await rpc(u, `select public.claim_event_item('frame_event') as r`), {
    granted: false,
  });
  await assert.rejects(
    rpc(u, `select public.claim_event_item('frame_streak_30') as r`),
    /event_closed/,
  );
});

test('fondo Plus: sólo con Plus activo', async () => {
  const u = await player('plus');
  await assert.rejects(
    rpc(u, `select public.equip_cosmetic('background', 'bg_plus_diamond') as r`),
    /plus_required/,
  );
  await db.query(
    `insert into public.user_entitlements (user_id, entitlement, source, starts_at, expires_at)
     values ($1, 'plus', 'manual', now() - interval '1 day', now() + interval '30 days')`,
    [u],
  );
  await rpc(u, `select public.equip_cosmetic('background', 'bg_plus_diamond') as r`);
  assert.equal(
    (await one(`select background_id from public.profiles where id = $1`, [u])).background_id,
    'bg_plus_diamond',
  );
});

test('rollback: apaga lo nuevo sin borrar lo que los usuarios ya tienen', async () => {
  const { readFileSync } = await import('node:fs');
  const u = await player('rb');
  await db.query(
    `insert into public.user_cosmetics (user_id, item_id, source) values ($1, 'frame_streak_30', 'streak')`,
    [u],
  );
  await db.exec(
    readFileSync(
      new URL('../rollback/20270121120000_catalog_rewards.down.sql', import.meta.url),
      'utf8',
    ),
  );
  const { f } = await one(`select to_regprocedure('public.sync_cosmetic_rewards()') as f`);
  assert.equal(f, null);
  const { a } = await one(
    `select bool_or(is_available) as a from public.cosmetic_items where id in ('skin-samurai', 'frame_streak_30', 'bg_plus_diamond')`,
  );
  assert.equal(a, false);
  assert.deepEqual(await owned(u), ['frame_streak_30'], 'lo ganado se conserva');
  // Frame Diamante se compró antes en este archivo: conserva 1.300 (no se reescribe lo vendido).
  const { p } = await one(
    `select price as p from public.cosmetic_items where id = 'frame_diamond'`,
  );
  assert.equal(p, 1300);
});
