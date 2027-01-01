// «Te felicitaron» al teléfono (20270518120000_friend_cheer_push): la base de verdad, el envío de verdad y un
// Expo simulado. Lo que importa es todo lo que NO suena.
import { test, before, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { as, createDb, createUser } from './harness.mjs';
import { applyAndRehearse, LIVE_FILES, readMigration } from './coachHelpers.mjs';
import pushWorker from '../../shared/pushWorker.ts';

const { runPushWorker } = pushWorker;
const BA = 'America/Argentina/Buenos_Aires';
const HOUR = 3_600_000;
const DAY = 24 * HOUR;
let db;

before(async () => {
  db = await createDb();
  for (const f of [
    ...LIVE_FILES,
    '20270116120000_ranked_ladder_v2.sql',
    '20270429120000_ad_gift.sql',
    '20270430120000_push_delivery.sql',
    '20270510120000_streak_lock_alert.sql',
    '20270516120000_friend_cheers.sql',
  ])
    await db.exec(readMigration(f));
  await applyAndRehearse(db, '20270518120000_friend_cheer_push.sql');
});

const q = (sql, params = []) => db.query(sql, params);
const one = async (sql, params) => (await q(sql, params)).rows[0];
const app = (id, sql, params = []) =>
  as(db, 'authenticated', id, async () => (await q(sql, params)).rows[0]);
const mode = (key, m) => q('update public.feature_switches set mode = $2 where key = $1', [key, m]);
beforeEach(async () => {
  await q('delete from public.friend_cheer_pushes');
  await q('delete from public.push_sends');
  for (const k of ['friend_cheers', 'friend_cheer_push']) await mode(k, 'on');
});

/** Las 19:05 de hoy en Buenos Aires (UTC-3) más `days`. */
const today = new Date(Date.now() - 3 * HOUR).toISOString().slice(0, 10);
const seven = (days = 0) => new Date(Date.parse(`${today}T19:05:00-03:00`) + days * DAY);
const dayOf = (at) => new Date(at.getTime() - 3 * HOUR).toISOString().slice(0, 10);

let n = 0;
/** Alguien con su teléfono en Buenos Aires que ya abrió una app que muestra las felicitaciones. */
async function player({ name = `ch${++n}`, zone = BA, opened = true } = {}) {
  const id = await createUser(db, `${name}${randomUUID().slice(0, 4)}@test.dev`);
  await q(
    `update public.profiles set username = $2, onboarding_completed_at = now(), interface_language = 'es' where id = $1`,
    [id, name],
  );
  await app(id, 'select public.register_push_device($1, $2, $3)', [
    `ExponentPushToken[${name}]`,
    'ios',
    zone,
  ]);
  if (opened) await open(id);
  return id;
}
const open = (id) => app(id, 'select public.get_received_cheers() as r');
const practice = (id, at = seven()) =>
  q(
    `insert into public.user_daily_activity (user_id, activity_date, answers) values ($1, $2, 1)
     on conflict do nothing`,
    [id, dayOf(at)],
  );
const link = (a, b) =>
  q(
    `insert into public.friendships (requester_id, addressee_id, status, responded_at)
     values ($1, $2, 'accepted', now())`,
    [a, b],
  );
/** Una felicitación, hecha poco antes de `at`, y su turno a las 19 de ese día. */
async function cheer(to, { at = seven(), kind = 'streak', value = 30, from, before = HOUR } = {}) {
  const who = from ?? (await player());
  if (!from) await link(who, to);
  await q(
    `insert into public.friend_cheers (from_user, to_user, event_key, kind, value, created_at)
     values ($1, $2, $3, $4, $5, $6)`,
    [who, to, `${kind}:${value}`, kind, value, new Date(at.getTime() - before)],
  );
  await q(
    'update public.friend_cheer_pushes set due_at = $2 where user_id = $1 and due_at is not null',
    [to, new Date(at.getTime() - 5 * 60_000)],
  );
  return who;
}
const claim = async (at = seven()) =>
  (
    await as(db, 'service_role', null, () =>
      q('select public.push_claim_friend_cheers(100, $1) as r', [at]),
    )
  ).rows[0].r;
const row = (id) => one('select * from public.friend_cheer_pushes where user_id = $1', [id]);
/** Todo lo que se mandó ya se contestó: entró a la app después del aviso. */
const answered = (id) =>
  q(
    'update public.friend_cheer_pushes set opened_at = last_sent_at, ignored = 0 where user_id = $1',
    [id],
  );

test('varias felicitaciones, un solo aviso a las 19, aunque haya practicado o no el que felicita', async () => {
  const ana = await player();
  await practice(ana);
  await cheer(ana);
  await cheer(ana);
  const last = await cheer(ana, {
    from: await player({ name: 'Sofi' }).then(async (s) => (await link(s, ana), s)),
  });
  assert.ok(last);
  const got = await claim();
  assert.equal(got.length, 1);
  assert.deepEqual(
    [got[0].name, got[0].others, got[0].kind, got[0].value, got[0].interface_language],
    ['Sofi', 2, 'streak', 30, 'es'],
  );
  assert.equal(got[0].ttl, (3 * 60 - 5) * 60, 'vence a las 22');
  assert.deepEqual(await claim(), []);
});

test('se anota para las próximas 19 de su zona', async () => {
  const at = async (utc, zone) => {
    const id = await player({ zone });
    const r = await one('select public.friend_cheer_push_due($1, $2) as d', [id, utc]);
    return r.d.toISOString();
  };
  assert.equal(await at('2027-03-10T15:00:00Z', BA), '2027-03-10T22:00:00.000Z');
  assert.equal(await at('2027-03-10T22:00:00Z', BA), '2027-03-11T22:00:00.000Z');
  assert.equal(await at('2027-03-10T15:00:00Z', 'Europe/Madrid'), '2027-03-10T18:00:00.000Z');
  // Sin saber su zona: a las 20 UTC.
  assert.equal(await at('2027-03-10T15:00:00Z', 'no/existe'), '2027-03-10T20:00:00.000Z');
});

test('si hoy no practicó le tocan los otros avisos: espera, y a los 3 días se descarta', async () => {
  const ana = await player();
  await cheer(ana);
  assert.deepEqual(await claim(), []);
  assert.equal((await row(ana)).due_at.getTime(), seven(1).getTime() - 5 * 60_000);
  await practice(ana, seven(1));
  assert.equal((await claim(seven(1))).length, 1);

  const beto = await player();
  await cheer(beto);
  for (const d of [0, 1, 2]) assert.deepEqual(await claim(seven(d)), []);
  await practice(beto, seven(3));
  assert.deepEqual(await claim(seven(3)), []);
  assert.equal((await row(beto)).due_at, null);
});

test('no suena el día que ya recibió otro aviso de amigos', async () => {
  const ana = await player();
  const { username } = await one('select username from public.profiles where id = $1', [ana]);
  await practice(ana);
  await cheer(ana);
  await q(
    `insert into public.push_sends (kind, token, platform, status, created_at)
     values ('battle_invite', $1, 'ios', 'delivered', $2)`,
    [`ExponentPushToken[${username}]`, new Date(seven().getTime() - 8 * HOUR)],
  );
  assert.deepEqual(await claim(), []);
  await practice(ana, seven(1));
  assert.equal((await claim(seven(1))).length, 1);
});

test('uno cada 7 días; tras dos sin entrar a la app, uno cada 30', async () => {
  const ana = await player();
  const day = async (d, { back = true } = {}) => {
    await practice(ana, seven(d));
    await cheer(ana, { at: seven(d) });
    const sent = (await claim(seven(d))).length;
    if (sent && back) await answered(ana);
    await q('update public.friend_cheer_pushes set due_at = null where user_id = $1', [ana]);
    return sent;
  };
  assert.deepEqual([await day(0), await day(1), await day(6)], [1, 0, 0]);
  // Dos ignorados seguidos.
  assert.equal(await day(7, { back: false }), 1);
  assert.equal(await day(14, { back: false }), 1);
  assert.deepEqual([await day(21), await day(40)], [0, 0]);
  assert.equal(await day(44), 1);
  // Volvió a entrar: otra vez cada 7.
  assert.equal(await day(51), 1);
});

test('entrar a la app después del aviso cuenta como visto', async () => {
  const ana = await player();
  await cheer(ana);
  await q(
    `update public.friend_cheer_pushes set last_sent_at = now() - interval '30 minutes', ignored = 1 where user_id = $1`,
    [ana],
  );
  await open(ana);
  const r = await row(ana);
  assert.equal(r.ignored, 0);
  assert.ok(r.opened_at > r.last_sent_at);
});

test('si ya las vio en la app, no suena; una nueva, sí', async () => {
  const ana = await player();
  await practice(ana);
  await cheer(ana);
  assert.equal((await open(ana)).r.people, 1);
  assert.deepEqual(await claim(), []);
  await cheer(ana, { before: HOUR / 2 });
  const [got] = await claim();
  assert.equal(got.others, 0);
});

test('sólo por cambiar de rango o por 7, 30, 100 o 365 días de racha', async () => {
  const rank = async (id, from, to) => {
    await q(
      `with b as (insert into public.battles (language_code)
         select target_language from public.profiles where id = $1 returning id, language_code)
       insert into public.rating_history (user_id, language_code, battle_id, reason, rating_before, rating_after)
       select $1, b.language_code, b.id, 'battle', $2, $3 from b`,
      [id, from, to],
    );
  };
  for (const [kind, value, from, sounds] of [
    ['streak', 7, null, true],
    ['streak', 14, null, false],
    ['streak', 50, null, false],
    ['streak', 365, null, true],
    ['rank_up', 412, 395, true],
    ['rank_up', 505, 490, false],
    ['achievement', null, null, false],
    ['wins_week', 20, null, false],
    ['lessons_week', 6, null, false],
  ]) {
    const id = await player();
    await practice(id);
    if (from) await rank(id, from, value);
    await cheer(id, { kind, value });
    const got = (await claim()).filter((c) => c.user_id === id);
    assert.equal(got.length, sounds ? 1 : 0, `${kind} ${value}`);
  }
});

test('por más de un logro no nombra ninguno; quien dejó de ser amigo no cuenta', async () => {
  const ana = await player();
  await practice(ana);
  await cheer(ana, { value: 7 });
  const gone = await cheer(ana, { value: 30 });
  await cheer(ana, { value: 30 });
  await q('delete from public.friendships where requester_id = $1', [gone]);
  const [got] = await claim();
  assert.deepEqual([got.others, got.kind, got.value], [1, null, null]);
});

test('apagado, con los avisos de amigos apagados o con una app vieja: nada', async () => {
  const old = await player({ opened: false });
  await practice(old);
  await cheer(old);
  assert.equal(await row(old), undefined);

  const off = await player();
  await practice(off);
  await cheer(off);
  await q(
    `insert into public.user_settings (user_id, notify_challenges) values ($1, false)
     on conflict (user_id) do update set notify_challenges = false`,
    [off],
  );
  const ana = await player();
  await practice(ana);
  await cheer(ana);
  await mode('friend_cheer_push', 'off');
  assert.deepEqual(await claim(), []);
  const beto = await player();
  await cheer(beto);
  assert.equal((await row(beto)).due_at, null);
  await mode('friend_cheer_push', 'on');
  assert.deepEqual(await claim(), []);
});

test('testers: sólo a los probadores', async () => {
  const [ana, beto] = [await player(), await player()];
  await q('insert into public.coach_testers (user_id) values ($1)', [ana]);
  await mode('friend_cheer_push', 'testers');
  for (const id of [ana, beto]) {
    await practice(id);
    await cheer(id);
  }
  assert.deepEqual(
    (await claim()).map((c) => c.user_id),
    [ana],
  );
});

test('nunca fuera de las 19 a las 21, aunque la tarea se atrase', async () => {
  const ana = await player();
  await practice(ana);
  await cheer(ana);
  assert.deepEqual(await claim(new Date(seven().getTime() + 2 * HOUR)), []);
  assert.equal((await row(ana)).due_at.getTime(), seven(1).getTime() - 5 * 60_000);
});

test('desde la app nadie lee ni llama lo del servidor', async () => {
  const ana = await player();
  for (const sql of [
    'select * from public.friend_cheer_pushes',
    'select public.push_claim_friend_cheers()',
    `select public.push_retry_friend_cheer('${ana}')`,
  ])
    await assert.rejects(app(ana, sql), /permission denied/);
});

/** El worker entero, a la hora que se le diga. */
function worker(at, { down = false } = {}) {
  const sent = [];
  const rpc = async (name, args = {}) => {
    const all = name === 'push_claim_friend_cheers' ? { ...args, p_now: at } : args;
    const keys = Object.keys(all);
    try {
      const { rows } = await as(db, 'service_role', null, () =>
        q(
          `select public.${name}(${keys.map((k, i) => `${k} => $${i + 1}`).join(', ')}) as r`,
          keys.map((k) => (k === 'p_rows' ? JSON.stringify(all[k]) : all[k])),
        ),
      );
      return { data: rows[0].r, error: null };
    } catch (e) {
      return { data: null, error: { code: e.code, message: e.message } };
    }
  };
  const fetch = async (_url, init) => {
    if (down) return { ok: false, status: 503, json: async () => null };
    const body = JSON.parse(init.body);
    sent.push(...body);
    return {
      ok: true,
      status: 200,
      json: async () => ({ data: body.map(() => ({ status: 'ok', id: randomUUID() })) }),
    };
  };
  return {
    sent,
    run: () => runPushWorker({ admin: { rpc }, fetch, wait: async () => {}, apns: {} }),
  };
}

test('push-worker lo manda con su texto y abre Amigos; con Expo caído prueba otra vez y no lo cuenta como enviado', async () => {
  const ana = await player();
  await practice(ana);
  const sofi = await player({ name: 'Sofia' });
  await link(sofi, ana);
  await cheer(ana, { from: sofi });
  assert.equal((await one('select public.push_work_pending() as p')).p, seven() <= new Date());
  const broken = worker(seven(), { down: true });
  await broken.run();
  const r = await row(ana);
  assert.equal(r.last_sent_at, null);
  assert.equal(r.due_at.getTime(), seven().getTime() + 15 * 60_000);

  const ok = worker(new Date(seven().getTime() + 15 * 60_000));
  assert.equal((await ok.run()).cheers, 1);
  assert.equal(ok.sent.length, 1);
  assert.deepEqual(
    [ok.sent[0].title, ok.sent[0].body, ok.sent[0].data.route, ok.sent[0].data.kind],
    ['🎉 Sofia te felicitó', 'Por tus 30 días de racha.', '/friends', 'smart'],
  );
  assert.equal(
    (
      await one(
        `select count(*)::int as n from public.push_sends where kind = 'friend_cheer' and status = 'sent'`,
      )
    ).n,
    1,
  );
});
