// Coleccionista paga hasta que la persona abre su primer cofre (20270521120000_collector_first_chest).
import { test, before, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { POLYS } from '../../shared/polys.ts';
import { as, createDb, createUser } from './harness.mjs';
import { applyAndRehearse, LIVE_FILES, readMigration, readRollback } from './coachHelpers.mjs';

const FILE = '20270521120000_collector_first_chest.sql';
const TZ = 'America/Argentina/Buenos_Aires';
let db;
let lessons;

before(async () => {
  db = await createDb();
  for (const f of [...LIVE_FILES, '20270429120000_ad_gift.sql', '20270505120000_star_chests.sql'])
    await db.exec(readMigration(f));
  await applyAndRehearse(db, FILE);
  lessons = (
    await q('select id from public.lessons where is_published order by md5(id) limit 60')
  ).map((l) => l.id);
});
beforeEach(() => mode('on'));

const q = async (sql, params = []) => (await db.query(sql, params)).rows;
const mode = (m) =>
  q(`update public.feature_switches set mode = $1 where key = 'star_chests'`, [m]);
const app = async (id, sql, params) =>
  (await as(db, 'authenticated', id, () => q(sql, params)))[0].r;
const sync = (id) => app(id, 'select public.sync_polys($1) as r', [TZ]);
const open = (id, n) => app(id, 'select public.open_star_chest($1) as r', [n]);
const pays = (level) => Math.min(level * POLYS.achievement.perLevel, POLYS.achievement.max);

/** Llega a ese total y desbloquea lo que le toque, como al guardar una lección. */
async function reach(id, total) {
  await q('delete from public.user_lesson_progress where user_id = $1', [id]);
  for (let i = 0; i * 3 < total; i++)
    await q(
      `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy,
         first_completed_at, last_completed_at) values ($1, $2, 1, 0.95, 0.95, now(), now())`,
      [id, lessons[i]],
    );
  await q('select public.evaluate_achievements($1)', [id]);
}
/** Alguien con la cuenta de Polys ya en marcha. */
async function person() {
  const id = await createUser(db, `collector-${randomUUID()}@test.dev`);
  await sync(id);
  return id;
}
/** Lo cobrado por estrellas: nivel o cofre → Polys. */
const paid = async (id) =>
  Object.fromEntries(
    (
      await q(
        `select ref, amount from public.poly_transactions
         where user_id = $1 and (reason = 'star_chest' or ref like 'stars\\_%') order by id`,
        [id],
      )
    ).map((r) => [r.ref, r.amount]),
  );

test('1.0.x: sin cofres abiertos cobra todos sus niveles aunque el interruptor esté en «on»', async () => {
  const id = await person();
  await reach(id, 12);
  await sync(id);
  assert.deepEqual(await paid(id), { stars_10: pays(1) });
  await reach(id, 75);
  const { balance } = await sync(id);
  assert.deepEqual(await paid(id), { stars_10: pays(1), stars_30: pays(2), stars_75: pays(3) });
  // Reintento: no vuelve a pagar.
  assert.equal((await sync(id)).balance, balance);
  assert.deepEqual((await sync(id)).granted, []);
});

test('primer cofre: desde ahí los niveles nuevos no pagan, y lo cobrado queda', async () => {
  const id = await person();
  await reach(id, 30);
  await sync(id);
  const before = (await sync(id)).balance;
  assert.equal((await open(id, 10)).balance, before + 20);
  await reach(id, 75);
  await sync(id);
  assert.deepEqual(await paid(id), { stars_10: pays(1), stars_30: pays(2), 10: 20 });
  // La medalla sigue siendo suya aunque no pague.
  const [{ n }] = await q(
    `select count(*)::int n from public.user_achievements where user_id = $1 and achievement_id like 'stars\\_%'`,
    [id],
  );
  assert.equal(n, 3);
});

test('reintentos de todo, mezclados: cada nivel y cada cofre una sola vez', async () => {
  const id = await person();
  await reach(id, 30);
  for (let i = 0; i < 3; i++) await sync(id);
  for (const n of [10, 10, 25, 25]) {
    await open(id, n);
    await sync(id);
  }
  assert.deepEqual(await paid(id), { stars_10: pays(1), stars_30: pays(2), 10: 20, 25: 30 });
  const [{ total, balance }] = await q(
    `select (select sum(amount)::int from public.poly_transactions where user_id = $1) total,
            (select balance from public.poly_wallets where user_id = $1) balance`,
    [id],
  );
  assert.equal(balance, total);
});

test('abrir antes de sincronizar: el nivel que no se había cobrado ya no paga', async () => {
  const id = await person();
  await reach(id, 12);
  await open(id, 10);
  await sync(id);
  assert.deepEqual(await paid(id), { 10: 20 });
});

test('el cofre de otra persona no cambia lo mío, y los demás logros siguen pagando', async () => {
  const [me, other] = [await person(), await person()];
  await reach(other, 12);
  await open(other, 10);
  await reach(me, 12);
  await sync(me);
  assert.deepEqual(await paid(me), { stars_10: pays(1) });
  await q(
    `insert into public.user_achievements (user_id, achievement_id) values ($1, 'first_win')`,
    [other],
  );
  const { granted } = await sync(other);
  assert.ok(granted.some((g) => g.ref === 'first_win'));
});

test('con el interruptor apagado, Coleccionista vuelve a pagar a todos', async () => {
  const id = await person();
  await reach(id, 12);
  await open(id, 10);
  await sync(id);
  await mode('off');
  await sync(id);
  await sync(id);
  assert.deepEqual(await paid(id), { 10: 20, stars_10: pays(1) });
});

test('volver atrás y aplicar de nuevo no paga dos veces', async () => {
  const id = await person();
  await reach(id, 12);
  const { balance } = await sync(id);
  await db.exec(readRollback(FILE));
  assert.equal((await sync(id)).balance, balance);
  await db.exec(readMigration(FILE));
  assert.equal((await sync(id)).balance, balance);
  assert.deepEqual(await paid(id), { stars_10: pays(1) });
});
