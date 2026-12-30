// Coach, etapa 3 (20270422120000_coach_moments.sql + shared/coachFix.ts): arreglar un error al terminar una
// Ranked, la palabra de cada día y la frase del aviso.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { as } from './harness.mjs';
import { TZ } from './learningHelpers.mjs';
import { coachWorld, redoFrom, undoTo } from './coachHelpers.mjs';
import { startRankedFix } from '../../shared/coachFix.ts';

const FILE = '20270422120000_coach_moments.sql';
const w = await coachWorld();
const { db, h, rpc, mode, learner, grantPlus, home, start, finish, nextDay, used } = w;
const { lesson, battle, S, MANY, diagnosticAnswers } = w;

const fix = (user, battleId, sessionId = randomUUID()) =>
  startRankedFix(rpc, user, { sessionId, battleId, timeZone: TZ });
const word = (user, tz = TZ) =>
  as(db, 'authenticated', user, () => h.call('coach_word_week', [tz]));
const missed = (user, rows, opts) => battle(user, rows, { access: null, ...opts });
const count = async (sql, args) => Number((await h.one(sql, args)).n);

test('arreglar: el primer error de la partida, gratis, sin gastar el análisis, ni día, ni racha', async () => {
  const user = await learner();
  await lesson(user, 0);
  const id = await missed(user, [
    ['swipe', 'w-house', 'house', 'casa', 'perro'],
    S('s1', 'Es un médico', 'He is a doctor', 'He is doctor'),
  ]);
  const f = await fix(user, id);
  assert.equal(f.phase, 'fix');
  assert.equal(f.exercises.length, 1);
  // Sin Plus, el primero: el que ya se ve gratis. Del otro no viaja nada.
  assert.equal(Object.values(f.items)[0].prompt, 'house');
  assert.ok(!JSON.stringify(f).includes('He is a doctor'));

  const days = await count('select count(*) n from public.user_daily_activity where user_id = $1', [
    user,
  ]);
  await finish(user, f);
  assert.equal(await used(user), 0);
  assert.equal(
    await count('select count(*) n from public.battle_analyses where user_id = $1', [user]),
    0,
  );
  assert.equal(
    await count('select count(*) n from public.user_daily_activity where user_id = $1', [user]),
    days,
  );
  const view = await home(user);
  assert.ok(view.plan.days.every((d) => !d.done_on));
  assert.equal(view.trial_remaining, 2);
  assert.equal(view.counts.got_it, 1);
  // Una por partida.
  assert.deepEqual(await fix(user, id), { phase: 'none' });
});

test('con Plus, primero una frase; dos toques o dos teléfonos reciben la misma', async () => {
  const user = await learner();
  await grantPlus(user);
  await lesson(user, 0);
  const id = await missed(user, [
    ['swipe', 'w-house', 'house', 'casa', 'perro'],
    S('s1', 'Es un médico', 'He is a doctor', 'He is doctor'),
  ]);
  const [a, b] = [await fix(user, id), await fix(user, id)];
  assert.equal(Object.values(a.items)[0].expected, 'He is a doctor');
  assert.equal(a.session_id, b.session_id);
  assert.deepEqual(a, b);
});

test('si la falló antes de acertarla cuenta igual como hoy no le salió; y vuelve al otro día', async () => {
  const user = await learner();
  await lesson(user, 0);
  const id = await missed(user, [S('s1', 'Es un médico', 'He is a doctor', 'He is doctor')]);
  const f = await fix(user, id);
  await finish(user, f, () => false);
  assert.equal((await home(user)).counts.to_train, 1);
  // La tarjeta de Aprender: hoy todavía no hay nada de otro día.
  assert.equal((await home(user)).check_on, null);
  await nextDay(user);
  assert.ok((await home(user)).check_on);
  // Con un solo error, primero las 6 preguntas; el suyo encabeza igual la sesión.
  const quiz = await start(user, { day: 1 });
  assert.equal(quiz.phase, 'diagnostic');
  const day = await start(user, { day: 1, diagnostic: diagnosticAnswers(quiz.plan, true) });
  assert.equal(day.items[day.exercises[0].id].expected, 'He is a doctor');
  assert.equal(day.items[day.exercises[0].id].review, true);
});

test('la que arregló abre el día siguiente y ahí aparece el primer Superado', async () => {
  const user = await learner();
  await lesson(user, 0);
  await battle(user, MANY);
  const id = await missed(user, [
    S('z1', 'Ella es mi amiga', 'She is my friend', 'She is mi friend'),
  ]);
  await finish(user, await fix(user, id));
  assert.equal((await home(user)).counts.mastered, 0);
  await nextDay(user);
  const day = await start(user, { day: 1 });
  assert.equal(day.items[day.exercises[0].id].expected, 'She is my friend');
  assert.equal(day.items[day.exercises[0].id].state, 1);
  await finish(user, day);
  assert.equal((await home(user)).counts.mastered, 1);
});

test('nada que ofrecer: apagado, partida ajena o sin errores', async () => {
  const [user, other] = [await learner(), await learner()];
  await lesson(user, 0);
  const id = await missed(other, [S('s1', 'Es un médico', 'He is a doctor', 'He is doctor')]);
  assert.deepEqual(await fix(user, id), { phase: 'none' });
  assert.deepEqual(await fix(user, randomUUID()), { phase: 'none' });
  await mode('off');
  try {
    assert.deepEqual(await fix(other, id), { phase: 'none' });
    assert.equal(await word(user), null);
  } finally {
    await mode('on');
  }
});

test('la palabra: 7 días sin repetir; la de hoy queda fija aunque falle otra cosa', async () => {
  const user = await learner();
  await lesson(user, 0);
  const a = await word(user);
  assert.equal(a.length, 7);
  assert.equal(new Set(a.map((d) => d.word.id)).size, 7);
  assert.ok(a.every((d) => d.reason === null));
  // La de hoy es la de siempre: la misma que da la función vieja.
  const [old] = await as(db, 'authenticated', user, () =>
    h.all('select * from public.word_of_the_day($1::date, $2)', [a[0].day, 'en']),
  );
  assert.equal(a[0].word.id, old.id);

  const {
    id: wordId,
    text,
    translation_es: es,
  } = await h.one(
    `select id, text, translation_es from public.words where language_code = 'en' and is_published
       and example_en is not null and course_code = (select active_course_code from public.profiles where id = $1)
       and not id = any ($2) order by id limit 1`,
    [user, a.map((d) => d.word.id)],
  );
  await missed(user, [['swipe', wordId, text, es, 'jueves']], { opponent: 'Lucas' });
  await home(user);
  const b = await word(user);
  assert.equal(b[0].word.id, a[0].word.id);
  assert.equal(b[1].word.id, wordId);
  assert.deepEqual(b[1].reason, {
    origin: 'ranked',
    opponent: 'Lucas',
    lesson: null,
    given: 'jueves',
  });
  // Al otro día es esa, y abrir muchas veces no la cambia.
  await nextDay(user);
  const c = await word(user);
  assert.equal(c[0].word.id, wordId);
  assert.deepEqual(
    (await word(user)).map((d) => d.word.id),
    c.map((d) => d.word.id),
  );
});

test('la palabra del día sale de cualquier error de Ranked, también sin Plus', async () => {
  const user = await learner();
  await lesson(user, 0);
  const rows = await h.all(
    `select id, text, translation_es as es from public.words where language_code = 'en' and is_published
       and example_en is not null and course_code = (select active_course_code from public.profiles where id = $1)
      order by id limit 3`,
    [user],
  );
  await battle(
    user,
    rows.map((r) => ['swipe', r.id, r.text, r.es, 'jueves']),
    { access: 'partial' },
  );
  await home(user);
  const reasons = (await word(user)).filter((d) => d.reason);
  assert.ok(reasons.length > 1, 'no sólo el primero de la partida');
});

test('el aviso: apagado no da nada; encendido, la frase que le salió hoy', async () => {
  const user = await learner();
  await lesson(user, 0);
  const id = await missed(user, [S('s1', 'Es un médico', 'He is a doctor', 'He is doctor')]);
  await finish(user, await fix(user, id));
  assert.equal((await home(user)).push_item, null);
  await db.query('update public.coach_settings set item_push = true');
  try {
    assert.equal((await home(user)).push_item.text, 'He is a doctor');
  } finally {
    await db.query('update public.coach_settings set item_push = false');
  }
});

test('la app no ejecuta lo del servidor, y nadie lee las palabras de otro', async () => {
  const user = await learner();
  await as(db, 'authenticated', user, async () => {
    await assert.rejects(h.call('coach_battle_fix', [user, randomUUID()]), /permission denied/);
    await assert.rejects(h.all('select * from public.coach_word_days'), /permission denied/);
  });
});

test('vuelta atrás y otra vez adelante', async () => {
  const user = await learner();
  await lesson(user, 0);
  const id = await missed(user, [S('s1', 'Es un médico', 'He is a doctor', 'He is doctor')]);
  await finish(user, await fix(user, id));
  await undoTo(db, FILE);
  await redoFrom(db, FILE);
  assert.equal(
    await count('select count(*) n from public.coach_item_results where user_id = $1', [user]),
    1,
  );
});
