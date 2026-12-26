import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

import { cleanPlayerName, isValidPlayerName } from '../../shared/profile.ts';
import { createDb, createUser, as } from './harness.mjs';

const MIGRATION = '20270407120000_free_player_names.sql';
const dir = new URL('../migrations/', import.meta.url);
let db;
/** Cuentas de antes de la migración: [usuario, nombre del perfil, nombre esperado después]. */
const LEGACY = [
  ['igual', 'igual', 'igual'],
  ['mayus', 'Mayus', 'Mayus'],
  ['fede99', 'Fede Pérez', 'Fede Pérez'],
  ['ocupa', 'IGUAL', 'ocupa'],
  ['larguisimo', 'x'.repeat(30), 'larguisimo'],
  ['sin_nombre', null, 'sin_nombre'],
];
const legacyIds = new Map();

before(async () => {
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.sql') && f < MIGRATION)
    .sort();
  db = await createDb({ files });
  for (const [username, displayName] of LEGACY) {
    const id = await createUser(db, `${username}@old.dev`);
    legacyIds.set(username, id);
    await db.query(
      'update public.profiles set username = $2, display_name = $3, onboarding_completed_at = now() where id = $1',
      [id, username, displayName],
    );
  }
  // Cuenta que todavía no terminó el registro.
  legacyIds.set(null, await createUser(db, 'pendiente@old.dev'));
  await db.exec(readFileSync(new URL(MIGRATION, dir), 'utf8'));
});

const names = async (id) =>
  (await db.query('select username, display_name from public.profiles where id = $1', [id]))
    .rows[0];
const asUser = (id, sql, params = []) =>
  as(db, 'authenticated', id, async () => (await db.query(sql, params)).rows);
const onboard = (id, name) =>
  asUser(
    id,
    `select username from public.complete_onboarding($1, 'skin-classic', 'en', 'A1', 10::smallint)`,
    [name],
  );
const rename = (id, name) =>
  asUser(id, 'update public.profiles set display_name = $2 where id = $1', [id, name]);
const available = async (id, name) =>
  (await asUser(id, 'select public.is_username_available($1) as ok', [name]))[0].ok;

test('cuentas viejas: el nombre del perfil pasa a ser el único, si es válido y está libre', async () => {
  for (const [username, , expected] of LEGACY) {
    assert.deepEqual(await names(legacyIds.get(username)), {
      username: expected,
      display_name: expected,
    });
  }
});

test('una cuenta sin nombre todavía es válida, antes y después de la migración', async () => {
  assert.equal((await names(legacyIds.get(null))).username, null);
  assert.equal((await names(await createUser(db, 'nueva@test.dev'))).username, null);
});

test('registro: respeta mayúsculas, espacios, tildes, otros alfabetos y emojis', async () => {
  for (const [i, name] of [
    'Jano',
    'Jano G',
    'Martín',
    'Iñaki',
    '李明',
    'Jano.10',
    'Jano🔥',
  ].entries()) {
    const id = await createUser(db, `free${i}@test.dev`);
    assert.equal(await available(id, name), true, name);
    await onboard(id, `  ${name} `);
    assert.deepEqual(await names(id), { username: name, display_name: name });
  }
});

test('sin repetidos: ni con otras mayúsculas ni con caracteres invisibles', async () => {
  const id = await createUser(db, 'copy@test.dev');
  for (const name of ['jano', 'JANO', 'Ja\u200Bno', 'Ja\u200Dno', 'Ｊａｎｏ', 'MARTÍN']) {
    assert.equal(await available(id, name), false, name);
    await assert.rejects(onboard(id, name), /username_taken/, name);
  }
  // El índice también lo frena, sin pasar por el aviso del trigger.
  await db.exec('alter table public.profiles disable trigger profiles_sync_name');
  await assert.rejects(
    db.query(`update public.profiles set username = 'jANO' where id = $1`, [id]),
    /profiles_username_key_ci/,
  );
  await assert.rejects(
    db.query(`update public.profiles set username = ' x' where id = $1`, [id]),
    /profiles_username_check/,
  );
  await db.exec('alter table public.profiles enable trigger profiles_sync_name');
});

test('nombres inválidos', async () => {
  const id = await createUser(db, 'bad@test.dev');
  for (const name of ['', ' ', 'a', 'x'.repeat(21), '\u200B\u200B\u200B', '\u200D\uFE0F']) {
    assert.equal(await available(id, name), false, JSON.stringify(name));
    await assert.rejects(onboard(id, name), /username_invalid/, JSON.stringify(name));
  }
});

test('cambiar el nombre en el perfil lo cambia en todos lados', async () => {
  const me = await createUser(db, 'ren@test.dev');
  await onboard(me, 'Primero');
  await rename(me, 'Segundo Nombre');
  assert.deepEqual(await names(me), { username: 'Segundo Nombre', display_name: 'Segundo Nombre' });
  // Sólo mayúsculas del propio nombre; y el anterior queda libre.
  await rename(me, 'SEGUNDO nombre');
  assert.equal((await names(me)).username, 'SEGUNDO nombre');
  assert.equal(await available(await createUser(db, 'ren2@test.dev'), 'primero'), true);
  await assert.rejects(rename(me, 'jano'), /username_taken/);
  await assert.rejects(rename(me, 'x'.repeat(30)), /username_invalid/);
  assert.equal((await names(me)).username, 'SEGUNDO nombre');
  // username sigue sin poder tocarse directo, y el resto del perfil se guarda igual.
  await assert.rejects(
    asUser(me, `update public.profiles set username = 'hack' where id = $1`, [me]),
    /permission denied/,
  );
  await asUser(me, 'update public.profiles set daily_goal_minutes = 15 where id = $1', [me]);
});

test('la búsqueda ignora mayúsculas, tildes y espacios', async () => {
  const me = await createUser(db, 'busca@test.dev');
  await onboard(me, 'Buscador');
  const search = async (q) =>
    (await asUser(me, 'select username from public.search_players($1)', [q])).map(
      (r) => r.username,
    );
  assert.deepEqual(await search('martin'), ['Martín']);
  assert.deepEqual(await search('@MARTÍN'), ['Martín']);
  assert.deepEqual(await search('fedepe'), ['Fede Pérez']);
  assert.deepEqual(await search('李明'), ['李明']);
  assert.ok((await search('jano')).includes('Jano G'));
  assert.equal((await search('jano'))[0], 'Jano');
  assert.deepEqual(await search('%%'), []);
});

test('la app y la base limpian y validan igual', async () => {
  const samples = [
    '  Jano \u00A0  G\n',
    'Ja\u200Bno\u202E',
    'q' + '\u0301'.repeat(10),
    'a\u0301',
    '👨‍👩‍👧 fam',
    '\u3164\u3164',
    '\u200D\uFE0F',
    'ab',
    'a',
    '李明',
    '🔥'.repeat(20),
    '🔥'.repeat(21),
    'x\ty',
    'ﬁn',
    '\u2800\u2800',
    '_',
    '',
  ];
  for (const s of samples) {
    const { rows } = await db.query(
      'select public.clean_player_name($1) c, public.is_valid_player_name(public.clean_player_name($1)) v',
      [s],
    );
    assert.equal(rows[0].c, cleanPlayerName(s), JSON.stringify(s));
    assert.equal(rows[0].v, isValidPlayerName(cleanPlayerName(s)), JSON.stringify(s));
  }
});
