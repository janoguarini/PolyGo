// Idiomas del perfil público (supabase/migrations/20270122130000_public_profile_languages.sql y
// 20270404120000_public_languages_rank.sql).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

import { createDb, createUser, as } from './harness.mjs';

let db;
before(async () => {
  db = await createDb();
});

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
const langs = (viewer, target) =>
  as(
    db,
    'authenticated',
    viewer,
    async () => (await db.query('select public.get_public_languages($1) as r', [target])).rows[0].r,
  );
const enroll = (u, course, level = 'A1') =>
  db.query(
    `insert into public.user_courses (user_id, course_code, start_level, enrolled_at, last_selected_at)
     values ($1, $2, $3, now(), now())
     on conflict (user_id, course_code) do update set start_level = excluded.start_level, last_selected_at = now()`,
    [u, course, level],
  );
const visibility = (u, v) =>
  db.query(
    `insert into public.user_settings (user_id, profile_visibility) values ($1, $2)
     on conflict (user_id) do update set profile_visibility = excluded.profile_visibility`,
    [u, v],
  );

test('público: muestra sus cursos con el activo primero', async () => {
  const viewer = await player('pl_v');
  const target = await player('pl_t');
  await visibility(target, 'public');
  await enroll(target, 'fr-from-es');
  await enroll(target, 'en-from-es', 'A2');
  await db.query(
    `update public.profiles set active_course_code = 'en-from-es', target_language = 'en' where id = $1`,
    [target],
  );
  const r = await langs(viewer, target);
  assert.ok(r.length >= 2);
  assert.equal(r[0].course_code, 'en-from-es');
  assert.equal(r[0].current, true);
  assert.equal(r[0].language_code, 'en');
  assert.equal(r[0].start_level, 'A2');
  assert.ok(
    r.some(
      (x) => x.course_code === 'fr-from-es' && x.current === false && x.language_code === 'fr',
    ),
  );
});

// Desde 20261130190318_profiles_always_public.sql todos los perfiles son públicos (la visibilidad
// 'private'/'friends' ya no se puede guardar): cualquiera con sesión ve los idiomas.
test('siempre público: lo ven uno mismo, sus amigos y desconocidos', async () => {
  const friend = await player('pl_f');
  const stranger = await player('pl_s');
  const target = await player('pl_a');
  await visibility(target, 'public');
  await enroll(target, 'pt-from-es');
  await db.query(
    `insert into public.friendships (requester_id, addressee_id, status, responded_at) values ($1, $2, 'accepted', now())`,
    [friend, target],
  );
  for (const viewer of [target, friend, stranger]) {
    assert.ok((await langs(viewer, target)).some((x) => x.course_code === 'pt-from-es'));
  }
});

test('la visibilidad privada ya no se puede guardar', async () => {
  const target = await player('pl_p');
  await assert.rejects(visibility(target, 'private'), /user_settings_profile_visibility_check/);
  await assert.rejects(visibility(target, 'friends'), /user_settings_profile_visibility_check/);
});

test('permisos: anon no puede llamarla', async () => {
  const target = await player('pl_x');
  await assert.rejects(
    as(db, 'anon', null, () => db.query('select public.get_public_languages($1)', [target])),
    /permission denied/,
  );
});

// 20270404120000_public_languages_rank.sql: rango por idioma, de mayor a menor ELO.
const rate = (u, language, rating, wins) =>
  db.query(
    `insert into public.player_ratings (user_id, language_code, rating, peak_rating, games_played, wins)
     values ($1, $2, $3, $3, $4, $4)
     on conflict (user_id, language_code) do update
       set rating = excluded.rating, peak_rating = excluded.peak_rating,
           games_played = excluded.games_played, wins = excluded.wins, losses = 0, draws = 0`,
    [u, language, rating, wins],
  );

test('rango: trae rating y posicionado, ordenado de mayor a menor ELO (sin posicionar al final)', async () => {
  const viewer = await player('pl_v');
  const target = await player('pl_r');
  await visibility(target, 'public');
  await enroll(target, 'en-from-es', 'B2');
  await enroll(target, 'it-from-es');
  await enroll(target, 'fr-from-es');
  await db.query(
    `update public.profiles set active_course_code = 'en-from-es', target_language = 'en' where id = $1`,
    [target],
  );
  await rate(target, 'en', 416, 13);
  await rate(target, 'it', 820, 4);
  await rate(target, 'fr', 300, 0); // jugó pero nunca ganó: sin posicionar aunque tenga ELO
  const r = await langs(viewer, target);
  const mine = r.filter((x) => ['en', 'it', 'fr'].includes(x.language_code));
  assert.deepEqual(
    mine.map((x) => [x.language_code, x.rating, x.placed]),
    [
      ['it', 820, true],
      ['en', 416, true],
      ['fr', 300, false],
    ],
  );
  assert.equal(mine.find((x) => x.language_code === 'en').current, true);
});

test('rango: idioma sin partidas trae rating null y no posicionado', async () => {
  const viewer = await player('pl_v');
  const target = await player('pl_n');
  await visibility(target, 'public');
  await enroll(target, 'de-from-es');
  const de = (await langs(viewer, target)).find((x) => x.language_code === 'de');
  assert.equal(de.rating, null);
  assert.equal(de.placed, false);
});
