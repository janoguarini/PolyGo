// Rangos con números redondos (20270520120000_rank_round_numbers): la base y shared/ranking.ts iguales, y el
// cambio no es una subida: ni actividad, ni avisos, ni nadie que baje.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

import { TIERS, computeRatingChange, getRank } from '../../shared/ranking.ts';
import { ACHIEVEMENT_FAMILIES } from '../../shared/achievements.ts';
import { BOT_CONFIG } from '../../shared/bots.ts';
import { rushLevels } from '../../shared/wordRush.ts';
import { as, createDb, createUser } from './harness.mjs';
import { applyAndRehearse, LIVE_FILES, readMigration, readRollback } from './coachHelpers.mjs';

const FILE = '20270520120000_rank_round_numbers.sql';
const STEPS = [
  200, 300, 400, 500, 600, 700, 800, 900, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2400, 2600,
  2800, 3400,
];

let db;
let n = 0;
/** Personas que ya jugaron con los números de antes. */
const people = {};
let me;
let feedBefore;

const q = async (sql, params = []) => (await db.query(sql, params)).rows;
const one = async (sql, params) => (await q(sql, params))[0];
const app = (user, sql, params = []) => as(db, 'authenticated', user, () => q(sql, params));
const service = (sql, params) => as(db, 'service_role', null, () => q(sql, params));

async function player(rating, peak = rating) {
  const name = `rn${++n}`;
  const id = await createUser(db, `${name}@test.dev`);
  await db.query(
    'update public.profiles set username = $2, onboarding_completed_at = now() where id = $1',
    [id, name],
  );
  await db.query(
    'update public.player_ratings set rating = $2, peak_rating = $3, wins = 5, games_played = 5 where user_id = $1',
    [id, rating, peak],
  );
  await db.query('select public.evaluate_achievements($1)', [id]);
  // Sus logros de siempre son viejos: no cuentan como actividad.
  await db.query(
    `update public.user_achievements set unlocked_at = now() - interval '20 days' where user_id = $1`,
    [id],
  );
  return id;
}
const battle = (user, from, to, ago = '0') =>
  db.query(
    `with b as (insert into public.battles (language_code)
       select target_language from public.profiles where id = $1 returning id, language_code)
     insert into public.rating_history
       (user_id, language_code, battle_id, reason, rating_before, rating_after, created_at, season_id)
     select $1, b.language_code, b.id, 'battle', $2, $3, now() - $4::interval,
       (select id from public.seasons where status = 'active' limit 1) from b`,
    [user, from, to, ago],
  );
const feed = async () =>
  (await app(me, 'select * from public.get_friend_feed()')).map((e) => [e.kind, e.value, e.value2]);
const climber = async (user) =>
  (
    await q(
      `select achievement_id from public.user_achievements
       where user_id = $1 and achievement_id like 'peak_%' order by achievement_id`,
      [user],
    )
  ).map((r) => r.achievement_id);
const cheersToPush = (user) =>
  q('select value from public.friend_cheers_to_push($1, 0, now()) order by value', [user]);

before(async () => {
  db = await createDb();
  for (const f of [
    ...LIVE_FILES,
    '20270116120000_ranked_ladder_v2.sql',
    '20270117120000_ranked_level_mix.sql',
    '20270411120000_ranked_elo_curve.sql',
    '20270429120000_ad_gift.sql',
    '20270430120000_push_delivery.sql',
    '20270510120000_streak_lock_alert.sql',
    '20270516120000_friend_cheers.sql',
    '20270518120000_friend_cheer_push.sql',
    '20270519120000_friend_rank_ups.sql',
  ])
    await db.exec(readMigration(f));
  await db.exec(
    `update public.feature_switches set mode = 'on' where key in ('friend_cheers', 'friend_cheer_push')`,
  );
  me = await player(100);
  people.silver = await player(705, 737); // pasa a Oro
  people.gold = await player(812);
  people.top = await player(1014); // pasa a Platino
  people.bronze = await player(250);
  for (const id of Object.values(people))
    await db.query(
      `insert into public.friendships (requester_id, addressee_id, status, responded_at, created_at)
       values ($1, $2, 'accepted', now() - interval '30 days', now() - interval '30 days')`,
      [me, id],
    );
  // Su cuenta de Polys ya existía: la primera vez no paga lo anterior.
  await app(people.top, `select public.sync_polys('UTC')`);
  await battle(people.silver, 695, 715, '2 hours'); // con los números nuevos sería «subió a Oro»
  await battle(people.gold, 740, 760, '3 hours'); // subió a Oro de verdad, con los de antes
  await battle(people.top, 995, 1014, '1 hour'); // con los nuevos sería «subió a Platino»
  await battle(people.top, 1010, 1018, '30 minutes'); // subió a Oro I con los de antes
  // Felicitada de antes: por la división, que no manda aviso.
  await db.query(
    `insert into public.friend_cheers (from_user, to_user, event_key, kind, value, created_at)
     values ($1, $2, 'vieja', 'rank_up', 1014, now() - interval '50 minutes')`,
    [me, people.top],
  );
  await db.query(
    `insert into public.friend_cheers (from_user, to_user, event_key, kind, value, created_at)
     values ($1, $2, 'oro', 'rank_up', 760, now() - interval '50 minutes')`,
    [me, people.gold],
  );
  feedBefore = await feed();
});

test('antes del cambio: lo que se ve con los números viejos', async () => {
  const ups = feedBefore.filter((e) => e[0] === 'rank_up');
  assert.deepEqual(ups, [
    ['rank_up', 1010, 1018],
    ['rank_up', 740, 760],
  ]);
  assert.deepEqual(await climber(people.silver), ['peak_silver']);
  assert.deepEqual(await climber(people.top), ['peak_gold', 'peak_silver']);
});

test('aplicar, volver atrás y aplicar de nuevo (dos veces) deja lo mismo', async () => {
  const history = await q('select * from public.rating_history order by id');
  const ratings = await q('select * from public.player_ratings order by user_id, language_code');
  // La fecha del cambio va en una función: dentro de una transacción es siempre la misma.
  await db.exec('begin');
  await applyAndRehearse(db, FILE);
  await db.exec('commit');
  const at = await one('select public.rank_tiers_changed_at() as at');
  await db.exec(readMigration(FILE));
  assert.deepEqual(await one('select public.rank_tiers_changed_at() as at'), at, 'no se corre');
  assert.deepEqual(await q('select * from public.rating_history order by id'), history);
  assert.deepEqual(
    await q('select * from public.player_ratings order by user_id, language_code'),
    ratings,
    'el ELO de nadie cambia',
  );
});

test('sin actividad ni avisos retroactivos', async () => {
  assert.deepEqual(await feed(), feedBefore);
  assert.deepEqual(await cheersToPush(people.top), []);
  assert.deepEqual(await cheersToPush(people.gold), [{ value: 760 }], 'la de verdad no se pierde');
});

test('quien queda más alto recibe lo suyo una sola vez, y nadie pierde nada', async () => {
  assert.deepEqual(await climber(people.silver), ['peak_gold', 'peak_silver']);
  assert.deepEqual(await climber(people.top), ['peak_gold', 'peak_platinum', 'peak_silver']);
  assert.deepEqual(await climber(people.gold), ['peak_gold', 'peak_silver']);
  assert.deepEqual(await climber(people.bronze), []);
  // Al jugar de nuevo no se vuelve a desbloquear: no hay festejo.
  const { e } = await one('select public.evaluate_achievements($1) as e', [people.top]);
  assert.deepEqual(
    e.filter((id) => id.startsWith('peak_')),
    [],
  );
  const sync = async () =>
    (await app(people.top, `select public.sync_polys('UTC') as r`))[0].r.granted
      .filter((g) => g.reason === 'rank' || String(g.ref).startsWith('peak_'))
      .map((g) => `${g.reason} ${String(g.ref).split(':').at(-1)}`)
      .sort();
  assert.ok((await sync()).includes('rank platinum'));
  assert.deepEqual(await sync(), [], 'la segunda vez no paga');
});

test('app y base iguales de 0 a 4000: rango, escalón, contenido y escritura', async () => {
  const rows = await q(`
    select r, admin.tier_index(r) as tier, public.rank_step(r) as step, public.rush_levels(r) as levels,
      public.rush_writing(r) as writing
    from generate_series(0, 4000) r order by r`);
  assert.equal(rows.length, 4001);
  const gold = TIERS.find((t) => t.id === 'gold').minRating;
  for (const { r, tier, step, levels, writing } of rows) {
    const rank = getRank(r);
    assert.equal(TIERS[tier - 1].id, rank.tier.id, `rango en ${r}`);
    assert.equal(step, rank.stepMin, `escalón en ${r}`);
    assert.deepEqual(levels, [...rushLevels(r)], `niveles en ${r}`);
    assert.equal(writing, r >= gold, `escritura en ${r}`);
  }
  assert.deepEqual(
    [...new Set(rows.map((r) => r.step))].filter((s) => s > 0),
    STEPS,
  );
});

test('lo que se gana y se pierde es igual en la app y en la base, en cada límite', async () => {
  for (const at of STEPS)
    for (const rating of [at - 1, at])
      for (const [outcome, score] of [
        ['win', 1],
        ['loss', 0],
      ]) {
        const { a } = await one('select public.ranked_rating_after($1, $1, true, $2, 1) as a', [
          rating,
          score,
        ]);
        const { after } = computeRatingChange({ rating, opponentRating: rating, outcome });
        assert.equal(a, after, `${outcome} en ${rating}`);
      }
});

test('una partida nueva que cruza cada límite sí aparece; 1014 y 812 quedan donde tienen que quedar', async () => {
  const pal = await player(100);
  await db.query(
    `insert into public.friendships (requester_id, addressee_id, status, responded_at)
     values ($1, $2, 'accepted', now())`,
    [me, pal],
  );
  for (const at of STEPS) await battle(pal, at - 1, at);
  await battle(pal, 1017, 1030); // límite de antes: ya no es nada
  const ups = (await app(me, 'select * from public.get_friend_feed()'))
    .filter((e) => e.user_id === pal && e.kind === 'rank_up')
    .map((e) => e.value2)
    .sort((a, b) => a - b);
  assert.deepEqual(ups, STEPS);
  const { a, b } = await one('select public.rank_step(1014) as a, public.rank_step(812) as b');
  assert.deepEqual([a, b], [1000, 800]);
  assert.equal(getRank(1014).label, 'Platino III');
  assert.equal(getRank(812).label, 'Oro II');
});

test('logros, pisos de temporada y avatares de Diamante siguen a TIERS; el bot no cambia', async () => {
  const rows = await q(
    `select id, threshold, description_es as description from public.achievements
     where metric = 'peak_rating' order by threshold`,
  );
  assert.deepEqual(
    rows,
    ACHIEVEMENT_FAMILIES.find((f) => f.metric === 'peak_rating').tiers.map((t) => ({
      id: t.id,
      threshold: t.threshold,
      description: t.description,
    })),
  );
  for (const t of TIERS) {
    const { f } = await one('select public.season_tier_floor($1) as f', [t.id]);
    assert.equal(f, t.minRating, t.id);
  }
  const { f } = await one(`select public.season_tier_floor('otro') as f`);
  assert.equal(f, null);
  for (const p of BOT_CONFIG.skillCurve) {
    const s = await one('select * from public.bot_skill($1)', [p.rating]);
    assert.deepEqual([s.accuracy, s.mean_ms], [p.accuracy, p.meanMs]);
  }
});

test('desde la app nadie llama a las funciones nuevas', async () => {
  for (const call of [
    'public.rank_tiers_changed_at()',
    'public.rank_tiers(now())',
    'public.rank_step(500, now())',
    'public.rank_step(500)',
  ])
    await assert.rejects(app(me, `select * from ${call}`), /permission denied/, call);
});

test('volver atrás no quita logros ni llena la actividad', async () => {
  await db.exec('begin');
  await db.exec(readRollback(FILE));
  assert.deepEqual(await climber(people.top), ['peak_gold', 'peak_platinum', 'peak_silver']);
  const old = (await feed()).filter((e) => e[0] === 'achievement');
  assert.deepEqual(old, []);
  await db.exec('rollback');
});

test('si alguien bajara de rango o de división, no se aplica nada', async () => {
  await db.exec('begin');
  await db.exec(readRollback(FILE));
  const high = await player(1780); // Esmeralda II con los de antes, III con los nuevos
  await db.exec('savepoint antes');
  await assert.rejects(db.exec(readMigration(FILE)), /1 puntajes bajarían/);
  await db.exec('rollback to savepoint antes');
  await db.query(
    'update public.player_ratings set rating = 1766, peak_rating = 1766 where user_id = $1',
    [high],
  );
  await db.exec(readMigration(FILE));
  await db.exec('rollback');
});
