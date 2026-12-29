// Coach, etapa 5 (20270424120000_coach_ranked_hits.sql): acertar en una Ranked algo que tenía fallado cuenta
// como un día de práctica, y no guarda nada más.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { as } from './harness.mjs';
import { TZ } from './learningHelpers.mjs';
import { coachWorld, readMigration, readRollback } from './coachHelpers.mjs';

const FILE = '20270424120000_coach_ranked_hits.sql';
const w = await coachWorld([
  '20270420120000_coach_results.sql',
  '20270421120000_coach_plan.sql',
  '20270422120000_coach_moments.sql',
  FILE,
]);
const { db, h, mode, learner, home, start, finish, nextDay, used, lesson, battle, S, MANY } = w;

const hit = (user, items, { id = randomUUID(), opponent = 'Lucas', lang = 'en' } = {}) =>
  h
    .call('record_battle_hits', [
      user,
      id,
      lang,
      opponent,
      JSON.stringify(items.map(([kind, item]) => ({ kind, item_id: item }))),
    ])
    .then((saved) => ({ id, saved: Number(saved) }));
const view = (user, id) =>
  as(db, 'authenticated', user, () => h.call('coach_battle_hit', [id, TZ]));

async function ready() {
  const user = await learner();
  await lesson(user, 0);
  await battle(user, MANY);
  await home(user);
  return user;
}

test('sólo se guarda lo que esa persona tenía fallado', async () => {
  const user = await ready();
  const { id, saved } = await hit(user, [
    ['sentence', 's1'],
    ['sentence', 'nunca-la-fallo'],
    ['audio', 'w-house'],
    ['connect', 'w-house'],
    ['picture', 'w-nueva'],
  ]);
  assert.equal(saved, 2);
  // Otra vez la misma partida: nada de más.
  assert.equal((await hit(user, [['sentence', 's1']], { id })).saved, 0);
  assert.equal((await hit(await learner(), [['sentence', 's1']])).saved, 0, 'otra persona');
});

test('un día en Ranked: Te salió; al otro día, Superado, y el resultado cuenta la historia', async () => {
  const user = await ready();
  const before = (await home(user)).counts;
  const first = await hit(user, [['sentence', 's1']]);
  const seen = await view(user, first.id);
  assert.equal(seen.text, 'He is a doctor');
  assert.equal(seen.state, 1);
  assert.equal(seen.opponent, 'Lucía');
  // Dos partidas el mismo día son un solo día.
  assert.equal((await view(user, (await hit(user, [['sentence', 's1']])).id)).state, 1);
  const mid = (await home(user)).counts;
  assert.equal(mid.to_train, before.to_train - 1);
  assert.equal(mid.got_it, before.got_it + 1);
  await nextDay(user);
  assert.equal((await view(user, (await hit(user, [['sentence', 's1']])).id)).state, 2);
  const after = (await home(user)).counts;
  assert.equal(after.mastered, before.mastered + 1);
  assert.equal(
    after.to_train + after.got_it + after.mastered,
    before.to_train + before.got_it + before.mastered,
  );
  assert.equal(await used(user), 0);
});

test('Coach un día y Ranked otro también es Superado; si la vuelve a fallar, Por entrenar', async () => {
  const user = await ready();
  const day = await start(user, { day: 1 });
  await finish(user, day);
  const item = Object.values(day.items).find((i) => /^s\d$/.test(i.item_id ?? '')) ?? null;
  const target = item?.item_id ?? 's1';
  const state = async () =>
    Number(
      (
        await h.one(
          `select u.state from public.coach_course($1) c
             cross join lateral public.coach_units($1, c.target, c.source) u where u.unit_key = $2`,
          [user, `sentence:${target}`],
        )
      ).state,
    );
  const base = await state();
  await nextDay(user);
  await hit(user, [['sentence', target]]);
  assert.equal(await state(), Math.min(base + 1, 2));
  await nextDay(user);
  const [, , prompt, expected] = MANY.find((m) => m[1] === target);
  await battle(user, [S(target, prompt, expected, 'mal')]);
  await home(user);
  assert.equal(await state(), 0);
});

test('fallarla y acertarla en la misma partida no cuenta', async () => {
  const user = await ready();
  const id = await battle(user, [S('s2', 'Soy un estudiante', 'I am a student', 'I am student')]);
  assert.equal((await hit(user, [['sentence', 's2']], { id })).saved, 0);
  assert.equal(await view(user, id), null);
});

test('apagado no guarda ni muestra; otro idioma tampoco; nadie ve ni escribe lo ajeno', async () => {
  const [user, other] = [await ready(), await learner()];
  const { id } = await hit(user, [['sentence', 's1']]);
  assert.equal((await hit(user, [['sentence', 's1']], { lang: 'it' })).saved, 0);
  assert.equal(await view(other, id), null);
  await as(db, 'authenticated', user, async () => {
    await assert.rejects(h.all('select * from public.battle_hits'), /permission denied/);
    await assert.rejects(
      h.call('record_battle_hits', [user, id, 'en', null, '[]']),
      /permission denied/,
    );
  });
  await mode('off');
  try {
    assert.equal((await hit(user, [['sentence', 's2']])).saved, 0);
    assert.equal(await view(user, id), null);
  } finally {
    await mode('on');
  }
});

test('vuelta atrás y otra vez adelante: los estados vuelven a los de antes', async () => {
  const user = await ready();
  const before = (await home(user)).counts;
  await hit(user, [['sentence', 's1']]);
  await db.exec(readRollback(FILE));
  assert.deepEqual((await home(user)).counts, before);
  await db.exec(readMigration(FILE));
  assert.deepEqual((await home(user)).counts, before);
});
