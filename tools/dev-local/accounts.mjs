// Cuentas de prueba del entorno local. Las borra y las vuelve a crear, con lecciones hechas de verdad.
//   nueva@ (sin lecciones) · errores@ (muchos errores) · gastada@ (usó sus 2 gratis) · plus@ (con Plus)
//   recorrido@ (errores y el día 1 sin empezar) · dia7@ (con Plus y seis días hechos)
//   pocos@ (un solo error: el Coach empieza por las 6 preguntas)
// Con nombres, sólo esas: node tools/dev-local/accounts.mjs recorrido dia7
import { randomUUID } from 'node:crypto';

import { createClient } from '@supabase/supabase-js';

import { dbConfig, keys, pg, PORTS } from './config.mjs';

export const PASSWORD = 'polygo123';
const TZ = 'America/Argentina/Buenos_Aires';
const url = `http://127.0.0.1:${PORTS.gateway}`;
const db = new pg.Client(dbConfig());
await db.connect();
const rows = async (sql, params) => (await db.query(sql, params)).rows;
const must = ({ data, error }) => {
  if (error)
    throw new Error(error.context?.text ? String(error.message) : (error.message ?? String(error)));
  return data;
};

/** Errores como los de una persona: se come el artículo o la última palabra, o cambia el orden. */
function mistake(p) {
  if (p.payload.type === 'order_words') {
    const pool = [...p.payload.tokens];
    const right = p.answer.split(/\s+/).map((w) => {
      const at = pool.findIndex((x) => x === w || w.replace(/[.,!?]+$/u, '') === x);
      return at < 0 ? w : pool.splice(at, 1)[0];
    });
    if (right.length < 3) return null;
    [right[right.length - 1], right[right.length - 2]] = [right.at(-2), right.at(-1)];
    return { kind: 'tokens', value: right };
  }
  if (p.payload.options)
    return { kind: 'option', value: p.payload.options.find((o) => o !== p.answer) };
  if (p.payload.type !== 'translate_write' && p.payload.type !== 'short_answer') return null;
  const swaps = [
    [/\ban? /i, ''],
    [/\bmy\b/i, 'mi'],
    [/\bis\b/, 'are'],
    [/ \S+$/, ''],
  ];
  for (const [from, to] of swaps) {
    if (from.test(p.answer)) return { kind: 'text', value: p.answer.replace(from, to) };
  }
  return null;
}
function correct(p) {
  if (p.payload.type === 'match_pairs') return { kind: 'pairs', value: p.payload.pairs };
  if (p.payload.type === 'order_words') {
    const pool = [...p.payload.tokens];
    const value = p.answer.split(/\s+/).map((w) => {
      const at = pool.findIndex((x) => x === w || w.replace(/[.,!?。，！？]+$/u, '') === x);
      return at < 0 ? w : pool.splice(at, 1)[0];
    });
    return { kind: 'tokens', value };
  }
  return { kind: p.payload.options ? 'option' : 'text', value: p.answer };
}

async function account(name, username) {
  const email = `${name}@polygo.local`;
  await db.query('delete from auth.users where email = $1', [email]);
  const api = createClient(url, keys().anon, { auth: { persistSession: false } });
  const { user } = must(
    await api.auth.signUp({
      email,
      password: PASSWORD,
      options: { data: { polygo_curriculum_api: 1 } },
    }),
  );
  must(
    await api.rpc('complete_onboarding_v2', {
      p_username: username,
      p_avatar_id: 'skin-classic',
      p_course_code: 'en-from-es',
      p_start_level: 'A1',
      p_daily_goal_minutes: 10,
      p_interface_language: 'es',
    }),
  );
  await db.query('update public.profiles set tutorial_completed_at = now() where id = $1', [
    user.id,
  ]);
  const call = async (fn, body) => {
    const { data, error } = await api.functions.invoke(fn, { body });
    if (error) throw new Error(`${fn} ${body.action}: ${await error.context?.text?.()}`);
    return data;
  };

  const lesson = async (id, wrong) => {
    const session_id = randomUUID();
    const base = { session_id, lesson_id: id };
    const { presentations } = await call('learning-session', { action: 'start', ...base });
    const versions = await rows(
      `select p.id, v.payload, v.answer from public.exercise_presentations p
         join public.exercise_item_versions v on v.id = p.item_version_id where p.session_id = $1`,
      [session_id],
    );
    const by = new Map(versions.map((v) => [Number(v.id), v]));
    let left = wrong;
    const attempts = presentations.map((p) => {
      const v = by.get(p.presentation_id);
      const bad = left > 0 ? mistake(v) : null;
      if (bad) left--;
      return {
        presentation_id: p.presentation_id,
        answer: bad ?? correct(v),
        response_ms: 2400,
        client_verdict: bad ? 'incorrect' : 'correct',
      };
    });
    // Una lección de verdad lleva su tiempo (el servidor rechaza las de segundos).
    await db.query('begin');
    await db.query(`set local session_replication_role = 'replica'`);
    await db.query(
      `update public.exercise_presentations set presented_at = presented_at - interval '10 minutes' where session_id = $1`,
      [session_id],
    );
    await db.query('commit');
    return call('learning-session', {
      action: 'submit',
      ...base,
      attempts,
      time_zone: TZ,
      started_at: new Date(Date.now() - 300_000).toISOString(),
    });
  };

  const day = async (n) => {
    const session_id = randomUUID();
    const s = await call('coach-patterns', {
      action: 'start',
      kind: 'plan',
      session_id,
      day: n,
      level: 'A1',
      time_zone: TZ,
    });
    if (s.phase !== 'session') throw new Error(`día ${n}: ${s.phase}`);
    if (n === 1) {
      const { rows } = await db.query('select id from public.coach_plans where user_id = $1', [
        user.id,
      ]);
      must(await api.rpc('coach_intro_seen', { p_plan: rows[0].id }));
    }
    return must(
      await api.rpc('coach_finish_session', {
        p_session_id: s.session_id,
        p_results: s.exercises.map((e, i) => ({ id: e.id, first: i % 4 !== 3, solved: true })),
        p_finished_at: new Date().toISOString(),
        p_time_zone: TZ,
      }),
    );
  };
  return {
    id: user.id,
    api,
    call,
    lesson,
    day,
    next: (n = 1) => db.query('select dev.next_day($1, $2)', [user.id, n]),
  };
}

/** Una partida perdida con errores de palabras y frases reales del curso. */
async function battle(user, opponent, list, access) {
  const id = randomUUID();
  for (const [kind, item, prompt, expected, given] of list) {
    await db.query(
      `insert into public.battle_mistakes (user_id, battle_id, language_code, opponent_name, kind, item_id, prompt, expected, given)
       values ($1, $2, 'en', $3, $4, $5, $6, $7, $8)`,
      [user, id, opponent, kind, item, prompt, expected, given],
    );
  }
  if (access) {
    await db.query(
      `insert into public.battle_analyses (user_id, battle_id, access, local_date) values ($1, $2, $3, current_date)`,
      [user, id, access],
    );
  }
}

const words = await rows(
  `select w.id, w.text, w.translation_es from public.words w
    where w.course_code = 'en-from-es' and w.text in ('house', 'Thursday', 'kitchen', 'bread', 'brother', 'water')`,
);
const w = (text) => words.find((x) => x.text === text);
const swipe = (text, given) => ['connect', w(text).id, text, w(text).translation_es, given];
const BATTLES = [
  [
    'Lucas',
    'free',
    [
      [
        'sentence',
        'dev-s1',
        'Mi hermana tiene el pelo corto y rizado',
        'My sister has short curly hair',
        'My sister has hair short curly',
      ],
      ['sentence', 'dev-s2', 'Él es médico', 'He is a doctor', 'He is doctor'],
      swipe('Thursday', 'martes'),
    ],
  ],
  [
    'Lucía',
    null,
    [
      ['sentence', 'dev-s3', 'Tengo un auto rojo', 'I have a red car', 'I have a car red'],
      ['sentence', 'dev-s4', 'Ella es ingeniera', 'She is an engineer', 'She is engineer'],
      swipe('kitchen', 'comedor'),
      swipe('bread', 'manteca'),
    ],
  ],
];
const LESSONS = (
  await rows(
    `select l.id from public.lessons l join public.curriculum_units u on u.id = l.unit_id
      where u.course_code = 'en-from-es' and u.level = 'A1' and l.is_published
      order by u.position, l.position limit 14`,
  )
).map((r) => r.id);

async function withMistakes(a, lessons) {
  for (const [i, id] of LESSONS.slice(0, lessons).entries()) {
    await a.lesson(id, i % 3 === 2 ? 1 : 3);
    if (i % 3 === 2) await a.next();
  }
  for (const [name, access, list] of BATTLES) await battle(a.id, name, list, access);
}

const plus = (id) =>
  db.query(
    `insert into public.user_entitlements (user_id, entitlement, source) values ($1, 'plus', 'manual')`,
    [id],
  );

await db.query(`update public.coach_settings set mode = 'on'`);
// El regalo de energía y los avisos entre amigos: sólo si la base ya tiene los interruptores.
if ((await db.query(`select to_regclass('public.feature_switches') is not null as ok`)).rows[0].ok)
  await db.query(`update public.feature_switches set mode = 'on'`);
const make = {
  nueva: async () => {
    await account('nueva', 'nueva_dev');
  },
  errores: async () => {
    await withMistakes(await account('errores', 'errores_dev'), 14);
  },
  pocos: async () => {
    await (await account('pocos', 'pocos_dev')).lesson(LESSONS[0], 1);
  },
  gastada: async () => {
    const a = await account('gastada', 'gastada_dev');
    await withMistakes(a, 8);
    for (const n of [1, 2]) {
      await a.day(n);
      await a.next();
    }
  },
  recorrido: async () => {
    await withMistakes(await account('recorrido', 'recorrido_dev'), 14);
  },
  dia7: async () => {
    const a = await account('dia7', 'dia7_dev');
    await plus(a.id);
    await withMistakes(a, 14);
    for (const n of [1, 2, 3, 4, 5, 6]) {
      await a.day(n);
      must(await a.api.rpc('sync_xp'));
      await a.next();
    }
  },
  plus: async () => {
    const a = await account('plus', 'plus_dev');
    await plus(a.id);
    await withMistakes(a, 14);
    await a.day(1);
    await a.next();
  },
};
const only = process.argv.slice(2);
for (const [name, run] of Object.entries(make)) {
  if (only.length && !only.includes(name)) continue;
  await run();
  console.log(`${name}@polygo.local · ${PASSWORD}`);
}
await db.end();
