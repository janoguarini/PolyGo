// Cofres de estrellas (20270505120000_star_chests.sql).
import { test, before, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { createDb, createUser, as } from './harness.mjs';
import { applyAndRehearse, LIVE_FILES, readMigration, readRollback } from './coachHelpers.mjs';
import {
  STAR_CHESTS,
  nextStarChest,
  starChestAt,
  starChestPolys,
  starChestsReached,
} from '../../shared/starChests.ts';

const FILE = '20270505120000_star_chests.sql';
const TZ = 'America/Argentina/Buenos_Aires';
let db;
let lessons;

before(async () => {
  db = await createDb();
  for (const file of [...LIVE_FILES, '20270429120000_ad_gift.sql'])
    await db.exec(readMigration(file));
  await applyAndRehearse(db, FILE);
  // De varios idiomas a la vez: los cofres suman todos.
  lessons = (
    await db.query(
      `select l.id, u.language_code as lang from public.lessons l join public.curriculum_units u on u.id = l.unit_id
        where l.is_published order by md5(l.id) limit 60`,
    )
  ).rows;
  assert.ok(new Set(lessons.map((l) => l.lang)).size > 1);
});
beforeEach(() => mode('on'));

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
const mode = (m) =>
  db.query(`update public.feature_switches set mode = $1 where key = 'star_chests'`, [m]);
const newUser = () => createUser(db, `stars-${randomUUID()}@test.dev`);
const app = (id, sql, params) =>
  as(db, 'authenticated', id, async () => (await one(sql, params)).r);
const chests = (id) => app(id, 'select public.get_star_chests() as r');
const open = (id, n) => app(id, 'select public.open_star_chest($1) as r', [n]);
const sync = (id) => app(id, 'select public.sync_polys($1) as r', [TZ]);
const paid = (id) =>
  one(
    `select coalesce(sum(amount), 0)::int as polys, count(*)::int as times from public.poly_transactions
      where user_id = $1 and reason = 'star_chest'`,
    [id],
  );
const ACCURACY = { 1: 0.4, 2: 0.7, 3: 0.95 };
/** Deja a la persona con ese total de estrellas, repartidas de a 3. */
async function stars(id, total) {
  await db.query('delete from public.user_lesson_progress where user_id = $1', [id]);
  for (let i = 0, left = total; left > 0; i++, left -= 3)
    await db.query(
      `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy,
         first_completed_at, last_completed_at) values ($1, $2, 1, $3, $3, now(), now())`,
      [id, lessons[i].id, ACCURACY[Math.min(3, left)]],
    );
}
const person = async (total) => {
  const id = await newUser();
  await stars(id, total);
  return id;
};
const rejects = (promise, message) => assert.rejects(promise, new RegExp(message));

test('los valores de la base son los de shared/starChests.ts', async () => {
  assert.deepEqual((await one('select public.star_chest_config() as r')).r, STAR_CHESTS);
  const rows = (await db.query('select stars, polys from public.star_chests_to(470)')).rows;
  assert.deepEqual(
    rows,
    rows.map((_, i) => starChestAt(i)),
  );
  assert.equal(rows.at(-1).stars, 500);
  assert.deepEqual([10, 25, 50, 100, 150].map(starChestPolys), [20, 30, 50, 50, 50]);
  assert.deepEqual([0, 9, 11, 75, 125].map(starChestPolys), [null, null, null, null, null]);
  assert.deepEqual(nextStarChest(64), { stars: 100, polys: 50, from: 50 });
});

for (const [total, ready, next] of [
  [0, [], 10],
  [9, [], 10],
  [10, [10], 25],
  [25, [10, 25], 50],
  [49, [10, 25], 50],
  [50, [10, 25, 50], 100],
  [99, [10, 25, 50], 100],
  [100, [10, 25, 50, 100], 150],
  [150, [10, 25, 50, 100, 150], 200],
]) {
  test(`${total} estrellas: listos ${ready.join(', ') || 'ninguno'}; sigue el de ${next}`, async () => {
    const state = await chests(await person(total));
    assert.deepEqual(state, {
      enabled: true,
      total,
      opened: [],
      ready: ready.map((s) => ({ stars: s, polys: starChestPolys(s) })),
      next: { stars: next, polys: starChestPolys(next) },
    });
    assert.equal(ready.length, starChestsReached(total));
    assert.equal(next, nextStarChest(total).stars);
  });
}

test('64 estrellas ya ganadas: tres cofres juntos, 100 Polys', async () => {
  const id = await person(64);
  const before = (await sync(id)).balance;
  let balance = before;
  for (const [n, polys] of [
    [10, 20],
    [25, 30],
    [50, 50],
  ]) {
    balance += polys;
    assert.deepEqual(await open(id, n), { stars: n, polys, balance, duplicate: false });
  }
  const state = await chests(id);
  assert.deepEqual([state.opened, state.ready, state.next.stars], [[10, 25, 50], [], 100]);
  assert.deepEqual(await paid(id), { polys: 100, times: 3 });
  assert.equal((await sync(id)).balance, before + 100);
});

test('abrir dos veces, o a la vez, paga una y devuelve lo mismo', async () => {
  const id = await person(10);
  const first = await open(id, 10);
  assert.deepEqual(await open(id, 10), { ...first, duplicate: true });
  assert.deepEqual(await paid(id), { polys: 20, times: 1 });
  // La carrera de verdad (dos conexiones) se ensayó aparte, en un Postgres real: acá, el que llega
  // tarde a la clave única.
  const other = await person(10);
  await db.query(`select public.poly_credit($1, 20, 'star_chest', '10')`, [other]);
  assert.equal((await open(other, 10)).duplicate, true);
  assert.deepEqual(await paid(other), { polys: 20, times: 1 });
});

test('un número que no es un cofre, o que no alcanzó, no paga', async () => {
  const id = await person(49);
  for (const n of [0, -10, 9, 11, 30, 50, 75, 100, 2147483647, null])
    await rejects(open(id, n), 'star_chest_not_ready');
  assert.deepEqual(await paid(id), { polys: 0, times: 0 });
});

test('off: como si no existiera; testers: sólo los probadores; on: todos', async () => {
  const [a, b] = [await person(10), await person(10)];
  await db.query('insert into public.coach_testers (user_id) values ($1)', [a]);
  await mode('off');
  assert.deepEqual(await chests(a), { enabled: false });
  await rejects(open(a, 10), 'star_chests_off');
  await mode('testers');
  assert.equal((await chests(a)).ready.length, 1);
  assert.equal((await open(a, 10)).polys, 20);
  assert.deepEqual(await chests(b), { enabled: false });
  await rejects(open(b, 10), 'star_chests_off');
  await mode('on');
  assert.equal((await open(b, 10)).polys, 20);
});

test('sin sesión no se puede, y nadie llama a las funciones internas', async () => {
  await assert.rejects(as(db, 'anon', null, () => one('select public.get_star_chests()')));
  await assert.rejects(as(db, 'anon', null, () => one('select public.open_star_chest(10)')));
  const id = await newUser();
  for (const sql of ['public.star_chest_config()', 'public.star_chests_to(10)'])
    await rejects(app(id, `select ${sql}`), 'permission denied');
});

test('repetir una lección sin mejorar no suma; mejorarla suma sólo la diferencia', async () => {
  const id = await person(9);
  const lesson = lessons[0].id;
  const accuracy = (a) =>
    db.query(
      `update public.user_lesson_progress set times_completed = times_completed + 1,
         best_accuracy = greatest(best_accuracy, $3), last_accuracy = $3 where user_id = $1 and lesson_id = $2`,
      [id, lesson, a],
    );
  await accuracy(0.95);
  assert.equal((await chests(id)).total, 9);
  await stars(id, 8); // 3 + 3 + 2
  await db.query(
    `update public.user_lesson_progress set best_accuracy = 0.7 where user_id = $1 and lesson_id = $2`,
    [id, lesson],
  );
  assert.equal((await chests(id)).total, 7);
  await accuracy(1);
  assert.equal((await chests(id)).total, 8);
});

test('si el total baja, lo abierto queda abierto y no se vuelve a pagar', async () => {
  const id = await person(51);
  for (const n of [10, 25, 50]) await open(id, n);
  await stars(id, 48);
  const state = await chests(id);
  assert.deepEqual([state.total, state.opened, state.ready], [48, [10, 25, 50], []]);
  // El de 50 ya está: el que sigue es el de 100.
  assert.equal(state.next.stars, 100);
  assert.equal((await open(id, 50)).duplicate, true);
  await stars(id, 51);
  assert.deepEqual((await chests(id)).ready, []);
  assert.deepEqual(await paid(id), { polys: 100, times: 3 });
});

test('Coleccionista: con los cofres prendidos sus niveles no pagan; lo cobrado queda; el resto paga igual', async () => {
  const got = async (id) =>
    (
      await db.query(
        `select ref from public.poly_transactions where user_id = $1 and reason = 'achievement' and amount > 0 order by ref`,
        [id],
      )
    ).rows.map((r) => r.ref);
  const unlock = (id, ids) =>
    db.query(
      `insert into public.user_achievements (user_id, achievement_id) select $1, unnest($2::text[]) on conflict do nothing`,
      [id, ids],
    );
  const id = await newUser();
  await sync(id);
  await mode('off');
  await unlock(id, ['stars_10', 'first_win']);
  await sync(id);
  assert.deepEqual(await got(id), ['first_win', 'stars_10']);
  const { balance } = await sync(id);

  await mode('on');
  await unlock(id, ['stars_30', 'wins_10']);
  assert.equal((await sync(id)).balance, balance + 20);
  assert.deepEqual(await got(id), ['first_win', 'stars_10', 'wins_10']);
  // La medalla sigue siendo suya.
  assert.equal(
    (
      await one(
        `select count(*)::int n from public.user_achievements where user_id = $1 and achievement_id like 'stars%'`,
        [id],
      )
    ).n,
    2,
  );
});

test('cuenta nueva sin nada: 0 estrellas, el primero a las 10', async () => {
  const state = await chests(await newUser());
  assert.deepEqual([state.total, state.ready, state.next], [0, [], { stars: 10, polys: 20 }]);
});

test('aplicar, abrir, volver atrás y aplicar de nuevo: no paga dos veces', async () => {
  const id = await person(64);
  await open(id, 10);
  await open(id, 25);
  const wallet = () => one('select balance from public.poly_wallets where user_id = $1', [id]);
  const before = await wallet();
  await db.exec(readRollback(FILE));
  await rejects(chests(id), 'does not exist');
  // Lo entregado queda, y la app de siempre sigue sincronizando.
  assert.deepEqual(await wallet(), before);
  await sync(id);
  await db.exec(readMigration(FILE));
  // Vuelve apagado.
  assert.deepEqual(await chests(id), { enabled: false });
  await mode('on');
  const state = await chests(id);
  assert.deepEqual([state.opened, state.ready], [[10, 25], [{ stars: 50, polys: 50 }]]);
  assert.equal((await open(id, 25)).duplicate, true);
  assert.equal((await open(id, 50)).duplicate, false);
  assert.deepEqual(await paid(id), { polys: 100, times: 3 });
});
