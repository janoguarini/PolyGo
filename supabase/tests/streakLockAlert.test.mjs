// «Salva tu racha» arrancada por el servidor (20270510120000_streak_lock_alert.sql): la base de verdad, el
// envío de verdad (shared/streakAlertPush.ts) y un Apple simulado.
import { test, before, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, randomUUID } from 'node:crypto';

import { createDb, createUser, as } from './harness.mjs';
import { applyAndRehearse, LIVE_FILES, readMigration } from './coachHelpers.mjs';
import pushWorker from '../../shared/pushWorker.ts';
import streakAlert from '../../src/features/widgets/streakAlert.ts';

const { runPushWorker } = pushWorker;
const { alertWindow } = streakAlert;
const FILE = '20270510120000_streak_lock_alert.sql';
const BA = 'America/Argentina/Buenos_Aires';
const KEYS = {
  key: generateKeyPairSync('ec', { namedCurve: 'P-256' }).privateKey.export({
    type: 'pkcs8',
    format: 'pem',
  }),
  keyId: 'KEYID',
  teamId: 'TEAMID',
};
let db;

before(async () => {
  db = await createDb();
  for (const file of [
    ...LIVE_FILES,
    '20270429120000_ad_gift.sql',
    '20270430120000_push_delivery.sql',
  ])
    await db.exec(readMigration(file));
  // La cuenta de siempre, para comparar.
  const { rows } = await db.query(
    `select pg_get_functiondef('public.get_learning_summary(text)'::regprocedure) as d`,
  );
  await db.exec(rows[0].d.replace('public.get_learning_summary', 'public.old_summary'));
  await applyAndRehearse(db, FILE);
});

const one = async (sql, params = []) => (await db.query(sql, params)).rows[0];
const all = async (sql, params = []) => (await db.query(sql, params)).rows;
const mode = (m) =>
  db.query(`update public.feature_switches set mode = $1 where key = 'streak_lock_alert'`, [m]);
const app = (id, sql, params) =>
  as(db, 'authenticated', id, async () => (await db.query(sql, params)).rows[0]);
const anon = (sql, params) =>
  as(db, 'anon', null, async () => (await db.query(sql, params)).rows[0]);

/** Hoy en Buenos Aires (UTC-3, sin cambio de hora) y una hora de esa noche. */
const today = () => new Date(Date.now() - 3 * 3_600_000).toISOString().slice(0, 10);
const at = (time) => new Date(`${today()}T${time}-03:00`);
const midnight = () => at('00:00:00').getTime() + 86_400_000;
const daysAgo = (n) => new Date(Date.parse(today()) - n * 86_400_000).toISOString().slice(0, 10);

const study = (id, day) =>
  db.query(
    'insert into public.user_daily_activity (user_id, activity_date, answers) values ($1, $2, 1)',
    [id, day],
  );
const freezes = (id, n) =>
  db.query(
    `insert into public.user_streak_freezes (user_id, available) values ($1, $2)
     on conflict (user_id) do update set available = excluded.available`,
    [id, n],
  );
const hex = () => randomUUID().replaceAll('-', '').repeat(2);

let n = 0;
async function person({ streak = 3, freeze = 0 } = {}) {
  const id = await createUser(db, `sl${++n}-${randomUUID()}@test.dev`);
  await db.query(
    `update public.profiles set interface_language = 'es', onboarding_completed_at = now() where id = $1`,
    [id],
  );
  for (let d = streak; d >= 1; d--) await study(id, daysAgo(d));
  if (freeze) await freezes(id, freeze);
  return id;
}
const register = async (id, phone = {}) => {
  const p = {
    device: randomUUID(),
    token: hex(),
    zone: BA,
    environment: 'production',
    images: { 'sad-panic': 'file:///g/p.png' },
    ...phone,
  };
  const row = await app(
    id,
    'select public.register_streak_alert_device($1, $2, $3, $4, $5::jsonb) as r',
    [p.device, p.token, p.zone, p.environment, JSON.stringify(p.images)],
  );
  // El reloj de la prueba puede ir detrás del de la base.
  await db.query(
    `update public.streak_alert_devices set updated_at = now() - interval '2 days' where device_id = $1`,
    [p.device],
  );
  return { ...p, on: row.r };
};
const claimInApp = async (id, phone) =>
  (await app(id, 'select public.claim_streak_alert($1) as r', [phone.device])).r;
const saveToken = (phone, token) =>
  anon('select public.save_streak_alert_activity($1, $2)', [phone.device, token]);
const night = (phone) =>
  one('select * from public.streak_alert_nights where device_id = $1', [phone.device]);

const TIMED = new Set([
  'push_claim_streak_alerts',
  'push_claim_streak_alert_ends',
  'push_note_missing_apns',
]);
/** El servidor a esa hora, con lo que conteste Apple a cada token. */
function server(when, answer = () => [200], { keys = KEYS, break: broken } = {}) {
  const sent = [];
  const calls = [];
  const deps = {
    apns: keys,
    now: () => when.getTime(),
    wait: async () => {},
    admin: {
      rpc: async (name, args = {}) => {
        calls.push(name);
        if (name === broken) return { data: null, error: { message: 'roto' } };
        const params = TIMED.has(name) ? { ...args, p_now: when.toISOString() } : args;
        const names = Object.keys(params);
        try {
          const row = await as(
            db,
            'service_role',
            null,
            async () =>
              (
                await db.query(
                  `select public.${name}(${names.map((k, i) => `${k} => $${i + 1}`).join(', ')}) as r`,
                  names.map((k) => (k === 'p_rows' ? JSON.stringify(params[k]) : params[k])),
                )
              ).rows[0],
          );
          return { data: row.r, error: null };
        } catch (e) {
          // Igual que PostgREST cuando la función no existe.
          const code = e.code === '42883' ? 'PGRST202' : e.code;
          return { data: null, error: { code, message: e.message } };
        }
      },
    },
    fetch: async (url, init) => {
      if (!String(url).includes('push.apple.com'))
        return { ok: true, status: 200, json: async () => ({ data: [] }) };
      const token = url.split('/').at(-1);
      sent.push({ url, token, aps: JSON.parse(init.body).aps });
      const [status, reason] = answer(token);
      if (status === 'down') throw new TypeError('network');
      return {
        ok: status === 200,
        status,
        json: async () => {
          if (!reason) throw new SyntaxError('vacío');
          return { reason };
        },
      };
    },
  };
  return { sent, calls, run: () => runPushWorker(deps) };
}
const run = async (when, answer, options) => {
  const s = server(when, answer, options);
  await s.run();
  return s;
};
const dueAt = async (when, zone = BA, id) =>
  Number(
    (
      await one(
        `select count(*) n from public.streak_alerts_due($1) d
           join public.streak_alert_devices x using (device_id) where x.time_zone = $2 and ($3::uuid is null or x.user_id = $3)`,
        [when.toISOString(), zone, id ?? null],
      )
    ).n,
  );

beforeEach(async () => {
  await db.exec(`delete from public.push_sends; delete from public.push_problems;
    delete from public.streak_alert_nights; delete from public.streak_alert_devices; delete from public.apns_token;
    delete from public.coach_testers`);
  await mode('on');
});

test('el resumen responde idéntico con la cuenta de la racha afuera', async () => {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const seen = new Set();
  for (let i = 0; i < 60; i++) {
    const id = await person({ streak: 0 });
    const density = random();
    for (let d = 9; d >= 0; d--) {
      if (random() < density) await study(id, daysAgo(d));
      else if (random() < 0.25)
        await db.query(
          'insert into public.user_frozen_days (user_id, frozen_date) values ($1, $2)',
          [id, daysAgo(d)],
        );
    }
    await freezes(id, Math.floor(random() * 3));
    for (const zone of [BA, 'Asia/Tokyo', 'no/existe']) {
      const row = await app(
        id,
        'select public.get_learning_summary($1) as now, public.old_summary($1) as old',
        [zone],
      );
      assert.deepEqual(row.now, row.old);
      seen.add(`${row.now.streak_days > 0}|${row.now.active_today}|${row.now.freeze_pending}`);
    }
  }
  assert.ok(seen.size >= 5, `casos distintos: ${[...seen]}`);
  // Con la sesión de otra persona no se ve nada ajeno.
  const [a, b] = [await person(), await person({ freeze: 2 })];
  const spy = await app(a, 'select * from public.streak_state($1, $2)', [b, today()]);
  assert.deepEqual([spy.streak_days, spy.streak_freezes], [0, 0]);
});

test('sale de 22:00 a 22:45 de la hora del teléfono, con racha y sin la lección', async () => {
  const id = await person();
  await register(id);
  const count = (t) => dueAt(at(t), BA, id);
  assert.equal(await count('21:59:59'), 0);
  assert.equal(await count('22:00:00'), 1);
  assert.equal(await count('22:45:30'), 1);
  assert.equal(await count('22:46:00'), 0);
  // A esa misma hora, un teléfono en Tokio no.
  await register(await person(), { zone: 'Asia/Tokyo' });
  assert.equal(await dueAt(at('22:10:00'), 'Asia/Tokyo'), 0);
  await register(await person({ streak: 0 }));
  await register(await person({ streak: 1 }));
  assert.equal(await dueAt(at('22:10:00')), 2, 'racha de 1 día sí; sin racha no');
  await study(id, today());
  assert.equal(await count('22:10:00'), 0, 'lección hecha');
});

test('un protector que cubre el día lo frena; el que ya se gasta en ayer, no', async () => {
  const covered = await person({ freeze: 1 });
  await register(covered);
  assert.equal(await dueAt(at('22:10:00'), BA, covered), 0);
  // Faltó ayer: el único protector es para ayer.
  const spent = await person({ streak: 0 });
  await study(spent, daysAgo(3));
  await study(spent, daysAgo(2));
  await freezes(spent, 1);
  await register(spent);
  assert.equal(await dueAt(at('22:10:00'), BA, spent), 1);
  await freezes(spent, 2);
  assert.equal(await dueAt(at('22:10:00'), BA, spent), 0);
});

test('la noche es la misma que calcula la app, también con cambio de hora', async () => {
  const cases = [
    ['America/New_York', '2027-03-13', '2027-03-14', '2027-11-06', '2027-11-07'],
    ['Europe/Madrid', '2027-03-27', '2027-03-28', '2027-10-30', '2027-10-31'],
    // Cambian justo a la medianoche.
    ['America/Santiago', '2027-04-03', '2027-04-04', '2027-09-04', '2027-09-05'],
    ['America/Havana', '2027-03-13', '2027-03-14', '2027-10-31', '2027-11-06', '2027-11-07'],
    ['Asia/Beirut', '2027-03-27', '2027-10-30', '2027-10-31'],
    ['Australia/Lord_Howe', '2027-04-03', '2027-04-04', '2027-10-02', '2027-10-03'],
    ['America/Buenos_Aires', '2027-06-01'],
  ];
  const before = process.env.TZ;
  try {
    for (const [zone, ...days] of cases) {
      for (const day of days) {
        process.env.TZ = zone;
        const now = new Date(`${day}T21:30:00`);
        assert.equal(Intl.DateTimeFormat().resolvedOptions().timeZone, zone);
        const js = alertWindow(now);
        const sql = await one(
          'select night::text, starts_at, deadline from public.streak_alert_night($1, $2)',
          [zone, now.toISOString()],
        );
        assert.deepEqual(
          [sql.night, sql.starts_at.getTime(), sql.deadline.getTime()],
          [day, js.from, js.deadline],
          `${zone} ${day}`,
        );
      }
    }
  } finally {
    if (before === undefined) delete process.env.TZ;
    else process.env.TZ = before;
  }
});

test('manda uno por teléfono y por noche, aunque corra dos veces o a la vez', async () => {
  const id = await person();
  const a = await register(id);
  const b = await register(id, { environment: 'development' });
  const [x, y] = [server(at('22:01:00')), server(at('22:01:00'))];
  await Promise.all([x.run(), y.run()]);
  await run(at('22:16:00')).then((s) => assert.equal(s.sent.length, 0));
  const sent = [...x.sent, ...y.sent];
  assert.deepEqual(sent.map((s) => s.token).sort(), [a.token, b.token].sort());
  assert.ok(
    sent.find((s) => s.token === b.token).url.startsWith('https://api.sandbox.push.apple.com/'),
  );
  assert.equal((await night(a)).state, 'shown');
  const { aps } = sent.find((s) => s.token === a.token);
  const props = JSON.parse(aps['content-state'].props);
  assert.equal(props.days, 3);
  assert.equal(props.deadline, midnight());
  assert.equal(aps['stale-date'], midnight() / 1000);
  // Contado para el panel, sin el token.
  assert.deepEqual(
    await all(
      'select kind, token, platform, status, count(*)::int n from public.push_sends group by 1, 2, 3, 4',
    ),
    [{ kind: 'streak_alert', token: '', platform: 'ios', status: 'delivered', n: 2 }],
  );
  // Apagar y prender los recordatorios esa noche no da otro.
  await anon('select public.forget_streak_alert_device($1)', [a.device]);
  await register(id, a);
  assert.equal((await run(at('22:31:00'))).sent.length, 0);
});

test('si la app ya lo mostró, el servidor no manda otro; y al revés', async () => {
  const id = await person();
  const phone = await register(id);
  assert.equal(await claimInApp(id, phone), true);
  assert.equal(await claimInApp(id, phone), false, 'la app tampoco lo repite');
  assert.equal((await run(at('22:05:00'))).sent.length, 0);

  const other = await register(id);
  assert.equal((await run(at('22:05:00'))).sent.length, 1);
  assert.equal(await claimInApp(id, other), false);
  // Con el interruptor apagado o sin registrar, la app hace lo de siempre.
  await mode('off');
  assert.equal(await claimInApp(id, other), true);
  assert.equal(await claimInApp(id, { device: randomUUID() }), true);
});

test('Apple caído o saturado: se reintenta hasta las 22:45 y después ya no', async () => {
  const id = await person();
  const phone = await register(id);
  for (const [t, answer] of [
    ['22:01:00', ['down']],
    ['22:16:00', [503, 'ServiceUnavailable']],
    ['22:31:00', [429, 'TooManyRequests']],
  ]) {
    assert.equal((await run(at(t), () => answer)).sent.length, 1, t);
    assert.equal((await night(phone)).state, 'retry');
  }
  assert.equal((await run(at('22:46:00'))).sent.length, 0);
  assert.equal((await run(at('22:45:00'))).sent.length, 1);
  const row = await night(phone);
  assert.deepEqual([row.state, row.tries], ['shown', 4]);
  assert.equal(Number((await one('select count(*) n from public.push_problems')).n), 0);
});

test('token muerto: se borra, salvo que se haya registrado de nuevo', async () => {
  const id = await person();
  const dead = await register(id);
  const back = await register(id);
  const s = server(at('22:01:00'), () => [410, 'Unregistered']);
  await db.query(
    `update public.streak_alert_devices set updated_at = $2::timestamptz + interval '1 second' where device_id = $1`,
    [back.device, at('22:01:00').toISOString()],
  );
  await s.run();
  const left = await all('select device_id from public.streak_alert_devices');
  assert.deepEqual(left, [{ device_id: back.device }]);
  assert.equal((await night(dead)).state, 'failed');
});

test('clave mal puesta: queda en el panel, sin insistir con los demás ni reintentar', async () => {
  for (let i = 0; i < 3; i++) await register(await person());
  const s = await run(at('22:01:00'), () => [403, 'InvalidProviderToken']);
  assert.equal(s.sent.length, 1);
  assert.equal((await run(at('22:16:00'))).sent.length, 0);
  const problems = await all('select code, platform, message from public.push_problems');
  assert.ok(problems.length > 0 && problems.every((p) => p.code === 'InvalidProviderToken'));
  assert.equal(await one('select 1 as x from public.apns_token'), undefined);
});

test('sin los secretos no toma nada y queda anotado; al cargarlos esa noche, sale', async () => {
  const id = await person();
  await register(id);
  assert.equal((await run(at('21:00:00'), undefined, { keys: {} })).sent.length, 0);
  assert.equal(
    await one('select 1 as x from public.push_problems'),
    undefined,
    'nada que mandar, nada que anotar',
  );
  assert.equal(
    (await run(at('22:01:00'), undefined, { keys: { ...KEYS, keyId: undefined } })).sent.length,
    0,
  );
  assert.equal((await one('select code from public.push_problems')).code, 'ApnsNotConfigured');
  assert.equal((await run(at('22:16:00'))).sent.length, 1);
});

test('el cierre: lección hecha en otro lado, o medianoche; una sola vez', async () => {
  const id = await person();
  const phone = await register(id);
  await run(at('22:01:00'));
  assert.equal((await run(at('22:16:00'))).sent.length, 0, 'sin token de cierre no hay qué mandar');
  const update = hex();
  await saveToken(phone, update);
  assert.equal((await run(at('22:16:00'))).sent.length, 0, 'todavía en peligro');
  await study(id, today());
  assert.equal((await run(at('22:31:00'), () => ['down'])).sent.length, 1);
  const s = await run(at('22:46:00'));
  assert.deepEqual(
    s.sent.map((x) => [x.token, x.aps.event]),
    [[update, 'end']],
  );
  assert.ok(s.sent[0].aps['dismissal-date'] < s.sent[0].aps.timestamp);
  const row = await night(phone);
  assert.ok(row.closed_at && row.update_token === null);
  assert.equal((await run(at('23:01:00'))).sent.length, 0);

  // Medianoche, sin lección.
  const late = await register(await person());
  await run(at('22:01:00'));
  await saveToken(late, hex());
  assert.equal((await run(new Date(midnight() - 1000))).sent.length, 0);
  assert.equal((await run(new Date(midnight() + 60_000))).sent.length, 1);
});

test('si la cerró la app, el servidor no manda el cierre', async () => {
  const id = await person();
  const phone = await register(id);
  await claimInApp(id, phone);
  await saveToken(phone, hex());
  await study(id, today());
  await saveToken(phone, null);
  // Un token que llega tarde no la reabre.
  await saveToken(phone, hex());
  assert.equal((await run(at('22:20:00'))).sent.length, 0);
});

test('cambio de cuenta: el teléfono es de la última; al salir no queda en ninguna', async () => {
  const [a, b] = [await person(), await person({ streak: 0 })];
  const phone = await register(a);
  await register(b, phone);
  assert.equal(await dueAt(at('22:05:00')), 0, 'la cuenta nueva no tiene racha');
  assert.equal((await one('select user_id from public.streak_alert_devices')).user_id, b);
  // Reinstaló: mismo token, otro identificador.
  await register(a, { ...phone, device: randomUUID() });
  assert.equal(Number((await one('select count(*) n from public.streak_alert_devices')).n), 1);
  const { device_id } = await one('select device_id from public.streak_alert_devices');
  await anon('select public.forget_streak_alert_device($1)', [device_id]);
  assert.equal(await one('select 1 as x from public.streak_alert_devices'), undefined);
  // Borrar la cuenta borra todo lo suyo.
  const c = await person();
  await register(c);
  await run(at('22:05:00'));
  await db.query('delete from auth.users where id = $1', [c]);
  assert.equal(
    await one('select 1 as x from public.streak_alert_nights where user_id = $1', [c]),
    undefined,
  );
});

test('off: ni se consulta ni se manda; testers: sólo ellos; on: todos', async () => {
  const [a, b] = [await person(), await person()];
  await mode('off');
  assert.equal((await register(a)).on, false);
  assert.equal((await run(at('22:05:00'))).sent.length, 0);
  await db.query('insert into public.coach_testers (user_id) values ($1)', [a]);
  await mode('testers');
  assert.equal((await register(a)).on, true);
  assert.equal((await register(b)).on, false);
  assert.equal(await dueAt(at('22:05:00'), BA, a), 2, 'los dos teléfonos de quien prueba');
  assert.equal(await dueAt(at('22:05:00'), BA, b), 0);
  await mode('on');
  assert.equal(await dueAt(at('22:05:00'), BA, b), 1);
});

test('push_work_pending avisa sólo si hay algo de esto', async () => {
  const pending = async () => (await one('select public.push_work_pending() as r')).r;
  const id = await person();
  const phone = await register(id);
  await claimInApp(id, phone);
  assert.equal(await pending(), false);
  await saveToken(phone, hex());
  await study(id, today());
  // El día de la noche es el de Buenos Aires ahora mismo.
  assert.equal(await pending(), true);
  await mode('off');
  assert.equal(await pending(), false);
});

test('si un paso falla, los otros siguen', async () => {
  const id = await person();
  await register(id);
  const s = server(at('22:05:00'), undefined, { break: 'push_claim_friend_requests' });
  await assert.rejects(s.run(), /friend_requests: roto/);
  assert.equal(s.sent.length, 1);
  const other = server(at('22:05:00'), undefined, { break: 'push_claim_streak_alerts' });
  await assert.rejects(other.run(), /streak_alert: roto/);
  assert.ok(other.calls.includes('push_claim_streak_alert_ends'));
  assert.ok(other.calls.includes('push_claim_friend_requests'));
});

test('validación y permisos', async () => {
  const id = await person();
  await assert.rejects(register(id, { token: 'no-hex' }), /invalid_device/);
  await assert.rejects(register(id, { environment: 'otro' }), /invalid_device/);
  await assert.rejects(register(id, { images: { a: 'https://x.y/z.png' } }), /invalid_images/);
  assert.equal((await register(id, { zone: 'no/existe' })).on, false);
  assert.equal(await one('select 1 as x from public.streak_alert_devices'), undefined);

  const can = async (role, fn) =>
    (await one(`select has_function_privilege($1, $2, 'execute') as r`, [role, fn])).r;
  const forApp = [
    'public.register_streak_alert_device(uuid, text, text, text, jsonb)',
    'public.claim_streak_alert(uuid)',
  ];
  const byDevice = [
    'public.save_streak_alert_activity(uuid, text)',
    'public.forget_streak_alert_device(uuid)',
  ];
  const forServer = [
    'public.push_apns_token(text)',
    'public.push_save_apns_token(text, text, bigint)',
    'public.push_note_missing_apns(timestamptz)',
    'public.push_claim_streak_alerts(integer, timestamptz)',
    'public.push_claim_streak_alert_ends(integer, timestamptz)',
    'public.push_record_streak_alerts(jsonb)',
  ];
  const internal = [
    'public.streak_alerts_due(timestamptz)',
    'public.streak_alerts_ending(timestamptz)',
    'public.streak_alerts_live()',
    'public.streak_alert_night(text, timestamptz)',
    'public.push_work_pending()',
  ];
  for (const f of forApp)
    assert.deepEqual([await can('anon', f), await can('authenticated', f)], [false, true], f);
  for (const f of byDevice)
    assert.deepEqual([await can('anon', f), await can('authenticated', f)], [true, true], f);
  for (const f of [...forServer, ...internal])
    assert.deepEqual([await can('anon', f), await can('authenticated', f)], [false, false], f);
  for (const f of forServer) assert.equal(await can('service_role', f), true, f);
  for (const t of ['streak_alert_devices', 'streak_alert_nights', 'apns_token'])
    for (const role of ['anon', 'authenticated'])
      await assert.rejects(
        as(db, role, id, () => db.query(`select * from public.${t}`)),
        /permission denied/,
      );
  // La que llaman las 1.0.x sigue sin existir.
  assert.equal(
    await one(`select 1 as x from pg_proc where proname = 'register_live_activity_token'`),
    undefined,
  );
});
