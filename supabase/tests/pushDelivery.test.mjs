// Entrega de los avisos del servidor (20270430120000_push_delivery.sql) con el módulo de envío real y un
// Expo simulado: recibos, teléfonos muertos, credenciales, Expo caído y solicitudes de amistad.
import { test, before, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

import { createDb, createUser, as } from './harness.mjs';
import { applyAndRehearse, LIVE_FILES, readMigration } from './coachHelpers.mjs';
import pushSend from '../../shared/pushSend.ts';
import pushWorker from '../../shared/pushWorker.ts';

const { sendPushes } = pushSend;
const { runPushWorker } = pushWorker;
const FILE = '20270430120000_push_delivery.sql';
let db;

before(async () => {
  db = await createDb();
  for (const file of [...LIVE_FILES, '20270429120000_ad_gift.sql'])
    await db.exec(readMigration(file));
  await applyAndRehearse(db, FILE);
});

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
const mode = (m) =>
  db.query(`update public.feature_switches set mode = $1 where key = 'friend_pushes'`, [m]);
const app = (id, sql, params) =>
  as(db, 'authenticated', id, async () => (await db.query(sql, params)).rows[0]);

/** Una zona donde ahora es esa hora (Etc/GMT+3 = UTC-3). */
const zoneAt = (hour) => {
  let off = (hour - new Date().getUTCHours() + 24) % 24;
  if (off > 12) off -= 24;
  return off === 0 ? 'Etc/GMT' : off > 0 ? `Etc/GMT-${off}` : `Etc/GMT+${-off}`;
};

let n = 0;
/** Un jugador con su teléfono registrado, donde ahora es esa hora. */
async function player(hour = 15, { phone = true } = {}) {
  const name = `pd${++n}${randomUUID().slice(0, 4)}`;
  const id = await createUser(db, `${name}@test.dev`);
  await db.query(
    `update public.profiles set username = $2, onboarding_completed_at = now(), interface_language = 'es' where id = $1`,
    [id, name],
  );
  const token = `ExponentPushToken[${name}]`;
  if (phone)
    await app(id, 'select public.register_push_device($1, $2, $3)', [
      token,
      'ios',
      hour === null ? 'no/existe' : zoneAt(hour),
    ]);
  return { id, name, token };
}
const request = (a, b) => app(a.id, 'select public.send_friend_request($1) as r', [b.id]);
const active = async (p) =>
  (await one('select active from public.push_tokens where token = $1', [p.token])).active;

/** Expo simulado: `ticket` y `receipt` deciden qué contesta por teléfono; `down`, que no contesta. */
function expo({ ticket, receipt, down = false } = {}) {
  const sent = [];
  let calls = 0;
  const byTicket = new Map();
  return {
    sent,
    calls: () => calls,
    deps: {
      wait: async () => {},
      admin: {
        rpc: async (name, args = {}) => {
          const keys = Object.keys(args);
          try {
            const row = await as(
              db,
              'service_role',
              null,
              async () =>
                (
                  await db.query(
                    `select public.${name}(${keys.map((k, i) => `${k} => $${i + 1}`).join(', ')}) as r`,
                    keys.map((k) => (k === 'p_rows' ? JSON.stringify(args[k]) : args[k])),
                  )
                ).rows[0],
            );
            return { data: row.r, error: null };
          } catch (e) {
            // Como PostgREST cuando la función no existe (acá no está 20270510120000_streak_lock_alert).
            const code = e.code === '42883' ? 'PGRST202' : e.code;
            return { data: null, error: { code, message: e.message } };
          }
        },
      },
      fetch: async (url, init) => {
        calls++;
        const body = JSON.parse(init.body);
        const json = (data, status = 200) => ({
          ok: status < 400,
          status,
          json: async () => data,
        });
        if (down) return json(null, 503);
        if (url.endsWith('/getReceipts'))
          return json({
            data: Object.fromEntries(
              body.ids.map((id) => [id, receipt?.(byTicket.get(id)) ?? { status: 'ok' }]),
            ),
          });
        return json({
          data: body.map((m) => {
            const answer = ticket?.(m.to);
            if (answer) return answer;
            sent.push(m);
            const id = randomUUID();
            byTicket.set(id, m.to);
            return { status: 'ok', id };
          }),
        });
      },
    },
  };
}
const bad = (error, message = error) => ({ status: 'error', message, details: { error } });
const msg = (p) => ({
  to: p.token,
  title: 't',
  body: 'b',
  data: {},
  sound: 'default',
  priority: 'high',
});
/** Pasan esos minutos desde los envíos (y desde que se registró cada teléfono). */
const older = async (minutes) => {
  await db.query(
    `update public.push_sends set created_at = created_at - make_interval(mins => $1), checked_at = null`,
    [minutes],
  );
  await db.query(
    `update public.push_tokens set updated_at = updated_at - make_interval(mins => $1)`,
    [minutes],
  );
};
const tick = async () => (await one('select public.push_tick() as r')).r;

beforeEach(async () => {
  await db.exec(
    `delete from public.push_sends; delete from public.push_problems; delete from public.friend_request_pushes`,
  );
  await mode('on');
});

test('cada envío queda guardado y a los 15 minutos se lee su recibo', async () => {
  const [a, b] = [await player(), await player()];
  const e = expo({ receipt: (t) => (t === b.token ? bad('DeviceNotRegistered') : null) });
  await sendPushes(e.deps, 'battle_invite', [msg(a), msg(b)]);
  assert.equal(await tick(), 'nothing', 'recién enviados: no se llama a nadie');
  await runPushWorker(e.deps);
  assert.equal(e.calls(), 1, 'antes de los 15 minutos no se pide el recibo');
  await older(16);
  assert.equal(await tick(), 'not_configured');
  assert.deepEqual(await runPushWorker(e.deps), {
    requests: 0,
    cheers: 0,
    started: 0,
    ended: 0,
    receipts: 2,
  });
  const rows = (
    await db.query('select token, platform, status, error from public.push_sends order by id')
  ).rows;
  assert.deepEqual(rows, [
    { token: a.token, platform: 'ios', status: 'delivered', error: null },
    { token: b.token, platform: 'ios', status: 'failed', error: 'DeviceNotRegistered' },
  ]);
  assert.equal(await active(a), true);
  assert.equal(await active(b), false, 'el teléfono muerto se da de baja');
  assert.equal(await tick(), 'nothing');
});

test('un teléfono muerto en la respuesta también se da de baja; si se registró después, no', async () => {
  const [a, b] = [await player(), await player()];
  const e = expo({
    ticket: (t) => (t === a.token ? bad('DeviceNotRegistered') : null),
    receipt: () => bad('DeviceNotRegistered'),
  });
  await sendPushes(e.deps, 'sale', [msg(a), msg(b)]);
  assert.equal(await active(a), false);
  await older(20);
  // Reinstaló y volvió a registrarse después del envío.
  await app(b.id, 'select public.register_push_device($1, $2, $3)', [b.token, 'ios', zoneAt(15)]);
  await runPushWorker(e.deps);
  assert.equal(await active(b), true);
});

test('credenciales mal: queda anotado para el panel y no se da de baja a nadie', async () => {
  const a = await player();
  await db.query(`update public.push_tokens set platform = 'android' where token = $1`, [a.token]);
  const e = expo({ receipt: () => bad('InvalidCredentials', `falta la clave para ${a.token}`) });
  for (let i = 0; i < 2; i++) {
    await sendPushes(e.deps, 'sale', [msg(a)]);
    await older(16);
    await runPushWorker(e.deps);
  }
  const p = await one('select code, platform, message, times from public.push_problems');
  assert.deepEqual(p, {
    code: 'InvalidCredentials',
    platform: 'android',
    message: 'falta la clave para [teléfono]',
    times: 2,
  });
  assert.equal(await active(a), true);
  await assert.rejects(app(a.id, 'select public.admin_push_health()'), /admin_forbidden/);
});

test('Expo caído al leer recibos: se vuelve a intentar; pasado un día queda sin saber', async () => {
  const a = await player();
  await sendPushes(expo().deps, 'sale', [msg(a)]);
  await older(16);
  await runPushWorker(expo({ down: true }).deps);
  assert.equal((await one('select status from public.push_sends')).status, 'sent');
  await older(24 * 60);
  const e = expo();
  await runPushWorker(e.deps);
  assert.equal(e.calls(), 0);
  assert.equal((await one('select status from public.push_sends')).status, 'unknown');
});

test('solicitud de día: sale una sola vez y abre Amigos', async () => {
  const [a, b] = [await player(), await player(15)];
  await request(a, b);
  const e = expo();
  await runPushWorker(e.deps, () => 0);
  await runPushWorker(e.deps, () => 0);
  assert.equal(e.sent.length, 1);
  const [m] = e.sent;
  assert.equal(m.to, b.token);
  assert.equal(m.title, `👋 ${a.name} te agregó en PolyGo`);
  assert.deepEqual(m.data, {
    type: 'friend_request',
    kind: 'smart',
    route: '/friends',
    variant: 'friend_request_a',
  });
  assert.ok(m.ttl >= 60 && m.ttl <= 8 * 3600, `vence antes de las 23: ${m.ttl}`);
  // Volver a tocar «agregar» no manda otro.
  await request(a, b);
  await runPushWorker(e.deps);
  assert.equal(e.sent.length, 1);
});

test('de 23 a 8 espera a las 9 de su mañana; a las 8 y a las 22 suena', async () => {
  for (const [hour, sounds] of [
    [23, false],
    [0, false],
    [3, false],
    [7, false],
    [8, true],
    [22, true],
  ]) {
    const [a, b] = [await player(), await player(hour)];
    await request(a, b);
    const e = expo();
    await runPushWorker(e.deps);
    assert.equal(e.sent.length, sounds ? 1 : 0, `a las ${hour}`);
    if (sounds) continue;
    const q = await one(
      `select to_char(due_at at time zone $2, 'HH24:MI') as at, due_at - now() < interval '11 hours' as soon
         from public.friend_request_pushes where addressee_id = $1`,
      [b.id, zoneAt(hour)],
    );
    assert.deepEqual(q, { at: '09:00', soon: true });
  }
});

test('sin saber su zona sólo sale cuando es de día en América y Europa', async () => {
  const at = async (utc) =>
    (
      await one(
        `select to_char(public.push_due_at(gen_random_uuid(), $1::timestamptz) at time zone 'UTC', 'DD HH24:MI') as r`,
        [`2027-05-10 ${utc}+00`],
      )
    ).r;
  assert.equal(await at('15:30'), '10 15:30');
  assert.equal(await at('03:00'), '10 14:00');
  assert.equal(await at('21:00'), '11 14:00');
  const p = await player(null);
  assert.equal(
    (await one('select time_zone from public.push_tokens where token = $1', [p.token])).time_zone,
    null,
    'una zona inventada no se guarda',
  );
});

test('no suena si ya la contestó, si se bloquearon o si apagó los avisos', async () => {
  const cases = {
    aceptada: (a, b) => app(b.id, 'select public.respond_friend_request($1, true)', [a.id]),
    rechazada: (a, b) => app(b.id, 'select public.respond_friend_request($1, false)', [a.id]),
    bloqueo: (a, b) =>
      db.query('insert into public.user_blocks (blocker_id, blocked_id) values ($1, $2)', [
        b.id,
        a.id,
      ]),
    avisos: (_a, b) =>
      db.query(
        `insert into public.user_settings (user_id, notify_challenges) values ($1, false)
         on conflict (user_id) do update set notify_challenges = false`,
        [b.id],
      ),
  };
  for (const [name, act] of Object.entries(cases)) {
    const [a, b] = [await player(), await player()];
    await request(a, b);
    await act(a, b);
    const e = expo();
    await runPushWorker(e.deps);
    assert.equal(e.sent.length, 0, name);
  }
});

test('Expo caído: la solicitud se reintenta hasta tres veces', async () => {
  const [a, b] = [await player(), await player()];
  await request(a, b);
  for (let i = 0; i < 5; i++) {
    await runPushWorker(expo({ down: true }).deps);
    await db.query(`update public.friend_request_pushes set due_at = now()`);
  }
  assert.equal((await one('select tries from public.friend_request_pushes')).tries, 3);
  const e = expo();
  await runPushWorker(e.deps);
  assert.equal(e.sent.length, 0);
});

test('apagado no se guarda ni se manda nada, y los desafíos salen como siempre', async () => {
  await mode('off');
  const [a, b] = [await player(), await player(3)];
  await request(a, b);
  assert.equal((await one('select count(*)::int as n from public.friend_request_pushes')).n, 0);
  const targets = async () => (await one('select public.push_targets($1) as r', [b.id])).r;
  assert.deepEqual(await targets(), [b.token]);
  await mode('on');
  assert.deepEqual(await targets(), [], 'encendido, un desafío no suena a las 3');
});

test('testers: sólo la reciben los probadores', async () => {
  await mode('testers');
  const [a, b, c] = [await player(), await player(), await player()];
  await db.query('insert into public.coach_testers (user_id) values ($1)', [b.id]);
  await request(a, b);
  await request(a, c);
  const e = expo();
  await runPushWorker(e.deps);
  assert.deepEqual(
    e.sent.map((m) => m.to),
    [b.token],
  );
});

test('la base llama a la función sólo si hay algo pendiente, con su clave', async () => {
  await db.exec(`
    create schema net;
    create table net.calls (url text, headers jsonb);
    create function net.http_post(url text, body jsonb default '{}', params jsonb default '{}',
      headers jsonb default '{}', timeout_milliseconds integer default 5000) returns bigint
      language sql as $$ insert into net.calls values (url, headers); select 1::bigint $$;
    update public.push_worker set url = 'http://worker.test';`);
  const calls = async () => (await db.query('select * from net.calls')).rows;
  assert.equal(await tick(), 'nothing');
  const [a, night, day] = [await player(), await player(2), await player(12)];
  await request(a, night);
  assert.equal((await calls()).length, 0, 'de noche no hay nada para mandar ahora');
  await request(a, day);
  const made = await calls();
  assert.equal(made.length, 1);
  assert.equal(made[0].url, 'http://worker.test');
  const allowed = (k) =>
    as(
      db,
      'service_role',
      null,
      async () => (await one('select public.push_worker_allowed($1) as r', [k])).r,
    );
  assert.equal(await allowed(made[0].headers['x-push-key']), true);
  assert.equal(await allowed('otra'), false);
  // Si la llamada falla, la solicitud igual se guarda.
  await db.exec(`create or replace function net.http_post(url text, body jsonb default '{}', params jsonb default '{}',
      headers jsonb default '{}', timeout_milliseconds integer default 5000) returns bigint
      language plpgsql as $$ begin raise exception 'caido'; end $$;`);
  const c = await player();
  assert.equal((await request(a, c)).r, 'outgoing');
});

test('si no se puede despertar a la función, la solicitud queda anotada y sale con la tarea', async () => {
  await mode('on');
  const def = (await one(`select pg_get_functiondef('public.push_tick()'::regprocedure) as d`)).d;
  await db.exec(`create or replace function public.push_tick() returns text language plpgsql
    security definer set search_path = '' as $$ begin raise exception 'pg_net caído'; end; $$`);
  const [a, b] = [await player(), await player()];
  await request(a, b);
  const waiting = await one(
    'select due_at <= now() as ready, notified_at from public.friend_request_pushes where addressee_id = $1',
    [b.id],
  );
  assert.deepEqual(waiting, { ready: true, notified_at: null });
  assert.equal(
    (await one('select status from public.friendships where addressee_id = $1', [b.id])).status,
    'pending',
  );
  await db.exec(def);
  const phone = expo();
  await runPushWorker(phone.deps);
  assert.deepEqual(
    phone.sent.map((m) => m.to),
    [b.token],
  );
});

test('nadie más puede usar las funciones ni leer las tablas', async () => {
  const a = await player();
  for (const sql of [
    'select public.push_claim_friend_requests(1)',
    'select public.push_claim_receipts(1)',
    'select public.push_tick()',
    'select * from public.push_sends',
    'select * from public.push_worker',
    'select * from public.friend_request_pushes',
  ])
    await assert.rejects(app(a.id, sql), /permission denied/, sql);
});
