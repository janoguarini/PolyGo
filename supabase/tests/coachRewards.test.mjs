// El cofre del Coach con un exclusivo por mes (20270504120000_coach_rewards.sql). Las semanas se dan por
// terminadas directo en la base: cómo se termina una de verdad está en coachWeek.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { as } from './harness.mjs';
import { applyAndRehearse, coachWorld, readMigration, readRollback } from './coachHelpers.mjs';
import { COACH_CHEST_REWARDS } from '../../shared/cosmeticRewards.ts';

const FILE = '20270504120000_coach_rewards.sql';
const PRIZES = {
  1: 'frame_coach_week_1',
  4: 'bg_coach_sunrise',
  8: 'skin-coach',
  12: 'bg_coach_harbor',
  16: 'frame_coach_wave',
  20: 'skin-astronaut',
  24: 'bg_coach_moon',
};
const { db, h, learner, grantPlus } = await coachWorld();

const weeks = new Map();
/** Una semana de ese curso; `done: false`, todavía sin terminar. */
async function week(user, { source = 'es', target = 'en', done = true } = {}) {
  const key = `${user}:${target}:${source}`;
  const n = (weeks.get(key) ?? 0) + 1;
  weeks.set(key, n);
  const row = await h.one(
    `insert into public.coach_plans (user_id, target_language, source_language, week, summary, completed_at)
     values ($1, $2, $3, $4, '{}', case when $5 then now() end) returning id`,
    [user, target, source, n, done],
  );
  return row.id;
}
const open = (user, plan) =>
  as(db, 'authenticated', user, () => h.call('open_coach_chest', [plan]));
const chest = (user, target = 'en') =>
  h.service(
    async () =>
      (await db.query('select public.coach_chest($1, $2, $3) r', [user, target, 'es'])).rows[0].r,
  );
const polys = async (user) =>
  await h.one(
    `select coalesce(sum(amount), 0)::int n, count(*)::int times from public.poly_transactions
        where user_id = $1 and reason = 'coach_week'`,
    [user],
  );
const owned = async (user) =>
  (
    await h.all(
      `select item_id from public.user_cosmetics where user_id = $1 and source = 'coach' order by item_id`,
      [user],
    )
  ).map((r) => r.item_id);
const got = ({ chest: n, polys: p, item }) => ({ chest: n, polys: p, item });
async function openMany(user, n) {
  for (let i = 0; i < n; i++) await open(user, await week(user));
}

test('del 1 al 28: cada premio en su número, una vez, y lo que se muestra es lo que se entrega', async () => {
  const user = await learner();
  for (let n = 1; n <= 28; n++) {
    const plan = await week(user);
    const shown = await chest(user);
    assert.equal(shown.pending.plan, plan);
    const r = await open(user, plan);
    assert.deepEqual(got(r), {
      chest: n,
      polys: n === 28 ? 150 : 50,
      item: PRIZES[n] ?? null,
    });
    assert.deepEqual(shown.next, got(r));
    assert.equal(shown.polys, r.polys);
    assert.equal(shown.frame, n === 1 || n === 16);
    // Los cuatro de su mes, y el de ahora entre ellos.
    const first = Math.floor((n - 1) / 4) * 4 + 1;
    assert.deepEqual(
      shown.month.map((m) => m.chest),
      [first, first + 1, first + 2, first + 3],
    );
    assert.deepEqual(shown.month[n - first], got(r));
    if (n === 24) assert.equal((await polys(user)).n, 1200);
  }
  assert.deepEqual(await owned(user), Object.values(PRIZES).sort());
  assert.deepEqual(await polys(user), { n: 1200 + 3 * 50 + 150, times: 28 });
});

test('un premio nuevo es sólo una fila, y no se reparte hacia atrás', async () => {
  const user = await learner();
  await openMany(user, 27);
  await db.query('begin');
  try {
    await db.exec(`
      insert into public.cosmetic_items (id, kind, rarity, price, source, position, is_available)
        values ('frame_coach_new', 'frame', 'exclusive', null, 'coach', 72, true),
               ('frame_coach_late', 'frame', 'exclusive', null, 'coach', 73, true);
      insert into public.coach_rewards (chest, item_id, polys) values (28, 'frame_coach_new', 50), (26, 'frame_coach_late', 50)`);
    const shown = await chest(user);
    assert.deepEqual(shown.next, { chest: 28, polys: 50, item: 'frame_coach_new' });
    // El 26 ya lo abrió: muestra lo que recibió.
    assert.deepEqual(shown.month[1], { chest: 26, polys: 50, item: null });
    assert.deepEqual(got(await open(user, await week(user))), shown.next);
    assert.equal((await owned(user)).includes('frame_coach_late'), false);
  } finally {
    await db.query('rollback');
  }
});

test('dos cursos alternados y cofres pendientes: una sola cuenta', async () => {
  const user = await learner();
  const items = [];
  for (let n = 1; n <= 8; n++) {
    const r = await open(user, await week(user, { target: n % 2 ? 'en' : 'fr' }));
    assert.equal(r.chest, n);
    // La semana sí es la del curso: va por separado.
    assert.equal(r.week, Math.ceil(n / 2));
    if (r.item) items.push(r.item);
  }
  assert.deepEqual(items, [PRIZES[1], PRIZES[4], PRIZES[8]]);
  // Tres sin abrir: cada uno recibe su número al abrirse, en el orden en que se abren.
  const a = await week(user);
  const b = await week(user, { target: 'fr' });
  const c = await week(user);
  assert.equal((await chest(user)).pending.plan, a);
  assert.equal((await open(user, c)).chest, 9);
  assert.equal((await chest(user)).pending.plan, a);
  assert.deepEqual((await chest(user)).next, (await chest(user, 'fr')).next);
  assert.equal((await open(user, b)).chest, 10);
  assert.equal((await open(user, a)).chest, 11);
  assert.equal((await chest(user)).pending, null);
});

test('abrirlo otra vez devuelve lo mismo, aunque ya haya abierto otros', async () => {
  const user = await learner();
  const plan = await week(user);
  const first = await open(user, plan);
  await openMany(user, 3);
  const before = [await polys(user), await owned(user)];
  assert.deepEqual(await open(user, plan), { ...first, duplicate: true });
  assert.deepEqual([await polys(user), await owned(user)], before);
});

test('si ya tenía el premio, lo muestra igual y no falla', async () => {
  const user = await learner();
  await db.query(
    `insert into public.user_cosmetics (user_id, item_id, source) values ($1, $2, 'gift')`,
    [user, PRIZES[1]],
  );
  const shown = await chest(user);
  assert.deepEqual(got(await open(user, await week(user))), shown.next);
});

test('nadie abre el de otra persona, ni uno sin terminar, ni toca los premios', async () => {
  const user = await learner();
  const other = await learner();
  await assert.rejects(open(other, await week(user)), /plan_not_found/);
  await assert.rejects(open(user, await week(user, { done: false })), /week_not_finished/);
  for (const role of ['authenticated', 'anon']) {
    for (const sql of [
      'select * from public.coach_rewards',
      `insert into public.coach_rewards (chest, polys) values (2, 9999)`,
      'update public.coach_rewards set polys = 9999',
      'delete from public.coach_rewards',
      'select public.coach_chest_reward(28)',
      `select public.coach_chest('${other}', 'en', 'es')`,
      'select * from public.coach_week_rewards',
    ]) {
      await assert.rejects(
        as(db, role, user, () => db.query(sql)),
        /permission denied/,
        `${role}: ${sql}`,
      );
    }
  }
  assert.deepEqual(await polys(user), { n: 0, times: 0 });
});

test('los exclusivos no se compran, se equipan con la función de siempre y sólo si son suyos', async () => {
  const user = await learner();
  const equip = (kind, item) =>
    as(db, 'authenticated', user, () => h.call('equip_cosmetic', [kind, item]));
  for (const item of Object.values(PRIZES)) {
    await assert.rejects(
      as(db, 'authenticated', user, () => h.call('buy_cosmetic', [item])),
      /item_not_for_sale/,
    );
  }
  await assert.rejects(equip('skin', 'skin-coach'), /item_not_owned|locked/);
  await openMany(user, 8);
  await equip('skin', 'skin-coach');
  await equip('background', 'bg_coach_sunrise');
  await equip('frame', 'frame_coach_week_1');
  assert.deepEqual(
    await h.one('select avatar_id, frame_id, background_id from public.profiles where id = $1', [
      user,
    ]),
    {
      avatar_id: 'skin-coach',
      frame_id: 'frame_coach_week_1',
      background_id: 'bg_coach_sunrise',
    },
  );
});

test('sin Plus se abre igual, y al borrar la cuenta no queda nada', async () => {
  const user = await learner();
  await grantPlus(user);
  await openMany(user, 3);
  const plan = await week(user);
  await db.query('delete from public.user_entitlements where user_id = $1', [user]);
  assert.equal((await open(user, plan)).item, PRIZES[4]);
  assert.deepEqual(await owned(user), [PRIZES[4], PRIZES[1]]);
  await db.query('delete from auth.users where id = $1', [user]);
  for (const table of ['coach_week_rewards', 'user_cosmetics', 'coach_plans']) {
    const { n } = await h.one(`select count(*)::int n from public.${table} where user_id = $1`, [
      user,
    ]);
    assert.equal(n, 0, table);
  }
});

test('el catálogo de la app dice los mismos números', async () => {
  const rows = await h.all(
    'select chest, item_id as item from public.coach_rewards where item_id is not null order by chest',
    [],
  );
  assert.deepEqual(rows, [...COACH_CHEST_REWARDS]);
});

test('ensayo: volver atrás conserva lo ganado, y aplicar otra vez no paga dos veces', async () => {
  const wipe = `update public.profiles set frame_id = null, background_id = null, avatar_id = 'skin-classic';
    delete from public.coach_week_rewards; delete from public.user_cosmetics where source = 'coach' or item_id = '${PRIZES[1]}'`;
  // Sin cofres abiertos la base queda igual que antes de aplicarla, también las fichas.
  await db.query('begin');
  try {
    await db.exec(wipe);
    await db.exec(readRollback(FILE));
    const items = () =>
      h.all(`select id from public.cosmetic_items where source = 'coach' order by id`, []);
    assert.deepEqual(await items(), [{ id: PRIZES[1] }]);
    await applyAndRehearse(db, FILE);
    assert.equal((await items()).length, 7);
  } finally {
    await db.query('rollback');
  }

  const user = await learner();
  const plans = [];
  for (let n = 0; n < 8; n++) {
    plans.push(await week(user));
    await open(user, plans[n]);
  }
  const state = async () => ({
    polys: await polys(user),
    owned: await owned(user),
    opened: await h.all(
      'select plan_id, polys, item_id from public.coach_week_rewards where user_id = $1 order by opened_at',
      [user],
    ),
  });
  const before = await state();
  await db.exec(readRollback(FILE));
  assert.deepEqual(await state(), before);
  // Con la de antes se sigue pudiendo abrir: 50 Polys, sin repetir el marco.
  const between = await open(user, await week(user));
  assert.deepEqual([between.polys, between.item], [50, null]);
  await db.exec(readMigration(FILE));
  const numbers = await h.all(
    'select plan_id, chest from public.coach_week_rewards where user_id = $1 order by chest',
    [user],
  );
  assert.deepEqual(
    numbers.slice(0, 8),
    plans.map((plan_id, i) => ({ plan_id, chest: i + 1 })),
  );
  const again = await open(user, plans[7]);
  assert.deepEqual([again.duplicate, again.chest, again.item], [true, 8, PRIZES[8]]);
  assert.equal((await polys(user)).n, 450);
  assert.equal((await chest(user)).next.chest, 10);
});
