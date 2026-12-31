// Lo común de las pruebas del Coach nuevo (coachPlan y coachMoments): la base con sus migraciones, personas
// con errores reales, y los mismos pasos que da la Edge Function coach-patterns.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

import { createDb, createUser, as } from './harness.mjs';
import { helpers, answerAll, rightAnswer, wrongAnswer, TZ, j } from './learningHelpers.mjs';
import { coachHome, startExtra, startPlanDay } from '../../shared/coachPlanService.ts';

const at = (path) => new URL(path, import.meta.url);
export const readMigration = (file) =>
  readFileSync(
    existsSync(at(`../pending/${file}`)) ? at(`../pending/${file}`) : at(`../migrations/${file}`),
    'utf8',
  );
export const readRollback = (file) =>
  readFileSync(at(`../rollback/${file.replace('.sql', '.down.sql')}`), 'utf8');

/** Las del Coach 1.1.0, en orden, tal como van a salir juntas. */
export const COACH_FILES = [
  '20270420120000_coach_results.sql',
  '20270421120000_coach_plan.sql',
  '20270422120000_coach_moments.sql',
  '20270424120000_coach_ranked_hits.sql',
  '20270425120000_coach_day_xp.sql',
  '20270426120000_coach_one_day.sql',
  '20270427120000_coach_chest.sql',
  '20270428120000_coach_extra.sql',
  '20270504120000_coach_rewards.sql',
];
/** Vuelve atrás hasta `file` inclusive, de la más nueva a la más vieja. */
export async function undoTo(db, file) {
  for (const f of [...COACH_FILES].reverse().filter((f) => f >= file))
    await db.exec(readRollback(f));
}
export async function redoFrom(db, file) {
  for (const f of COACH_FILES.filter((f) => f >= file)) await db.exec(readMigration(f));
}

/** Producción aunque sigan en pending/: los bancos de Ranked, los premios por nivel y el Coach. */
export const LIVE_FILES = [
  '20261227120000_word_rush_bank.sql',
  '20270118120000_ranked_bank.sql',
  '20270412120000_level_rewards.sql',
  ...COACH_FILES,
];

export async function coachWorld() {
  const db = await createDb();
  for (const file of LIVE_FILES) await db.exec(readMigration(file));
  // El reloj de prueba del entorno de desarrollo: corre los datos de la persona hacia atrás.
  const dev = readFileSync(at('../../tools/dev-local/dev.sql'), 'utf8');
  await db.exec('create schema if not exists dev');
  await db.exec(dev.match(/create or replace function dev\.next_day[\s\S]*?\n\$\$;/)[0]);
  const h = helpers(db);

  const mode = (m) => db.query('update public.coach_settings set mode = $1', [m]);
  const JSONB = new Set(['p_rows', 'p_payload', 'p_items', 'p_days', 'p_summary']);
  /** Como admin.rpc de supabase-js. */
  const rpc = (fn, args) =>
    h.service(async () => {
      const keys = Object.keys(args);
      const list = keys
        .map((k, i) => `${k} => $${i + 1}${JSONB.has(k) ? '::jsonb' : ''}`)
        .join(', ');
      const values = keys.map((k) => (JSONB.has(k) ? j(args[k]) : args[k]));
      const sql =
        fn === 'coach_course'
          ? `select to_jsonb(r) as r from public.${fn}(${list}) r`
          : `select public.${fn}(${list}) as r`;
      return (await db.query(sql, values)).rows[0].r;
    });

  let n = 0;
  const learner = () => createUser(db, `coach-plan-${++n}-${randomUUID()}@test.dev`);
  const grantPlus = (user) =>
    db.query(
      `insert into public.user_entitlements (user_id, entitlement, source) values ($1, 'plus', 'manual')`,
      [user],
    );
  const home = (user, tz = TZ) => coachHome(rpc, user, tz);
  const start = async (user, { day, id = randomUUID(), tz = TZ, diagnostic } = {}) => {
    const d = day ?? (await home(user, tz)).today.day;
    return startPlanDay(rpc, user, {
      sessionId: id,
      day: d,
      timeZone: tz,
      level: 'A1',
      diagnostic,
    });
  };
  const extra = (user, id = randomUUID(), tz = TZ) =>
    startExtra(rpc, user, { sessionId: id, timeZone: tz, level: 'A1' });
  const finish = (user, s, right = () => true, tz = TZ, when = new Date()) =>
    as(db, 'authenticated', user, () =>
      h.call('coach_finish_session', [
        s.session_id,
        j(s.exercises.map((e, i) => ({ id: e.id, first: right(e, i), solved: true }))),
        when.toISOString(),
        tz,
      ]),
    );
  const nextDay = (user, days = 1) => db.query('select dev.next_day($1, $2)', [user, days]);
  const used = async (user) =>
    Number(
      (
        await h.one('select count(*) n from public.coach_sessions where user_id = $1 and trial', [
          user,
        ])
      ).n,
    );
  const diagnosticAnswers = (plan, correct) =>
    plan.exercises.map((e) => {
      const value = correct ? e.answer : (e.payload.options?.find((o) => o !== e.answer) ?? 'zzz');
      return {
        exerciseId: e.id,
        correct,
        response: { kind: e.payload.options ? 'option' : 'text', value },
      };
    });

  /** Un error de persona: en ordenar, dos palabras cambiadas (al revés entera no cuenta como error claro). */
  function missed(s) {
    const answer = rightAnswer(s);
    if (answer.kind !== 'tokens' || answer.value.length < 3) return wrongAnswer(s);
    const [last, before, ...rest] = [...answer.value].reverse();
    return { ...answer, value: [...rest.reverse(), last, before] };
  }

  /** Una lección hecha de verdad, bien o mal. */
  async function lesson(user, wrong = 0, skip = 0) {
    const { lesson_id: id } = await h.one(
      `select l.id as lesson_id from public.lessons l join public.curriculum_units u on u.id = l.unit_id
      where u.language_code = 'en' and l.is_published and u.course_code = (select active_course_code from public.profiles where id = $1)
      order by u.id, l.id offset $2 limit 1`,
      [user, skip],
    );
    await db.query(
      `insert into public.user_lesson_progress (user_id, lesson_id, times_completed, best_accuracy, last_accuracy,
       first_completed_at, last_completed_at) values ($1, $2, 1, 0.5, 0.5, now(), now())`,
      [user, id],
    );
    const session = randomUUID();
    await h.startLesson(user, session, id);
    const snaps = await h.snapshotsOf(user, session);
    let left = wrong;
    await h.submitLesson(
      user,
      session,
      id,
      answerAll(snaps, (s) =>
        left > 0 && (s.payload.options || s.payload.type === 'order_words') && left-- > 0
          ? missed(s)
          : rightAnswer(s),
      ),
    );
    return id;
  }

  /** Errores de una partida; `rows`: [kind, item, prompt, expected, given]. */
  async function battle(user, rows, { opponent = 'Lucía', access = 'free' } = {}) {
    const id = randomUUID();
    for (const [kind, item, prompt, expected, given] of rows) {
      await db.query(
        `insert into public.battle_mistakes (user_id, battle_id, language_code, opponent_name, kind, item_id, prompt,
         expected, given) values ($1, $2, 'en', $3, $4, $5, $6, $7, $8)`,
        [user, id, opponent, kind, item, prompt, expected, given],
      );
    }
    if (access) {
      await db.query(
        `insert into public.battle_analyses (user_id, battle_id, access, local_date) values ($1, $2, $3, current_date)`,
        [user, id, access],
      );
    }
    return id;
  }
  const S = (item, prompt, expected, given) => ['sentence', item, prompt, expected, given];
  /** Tres temas distintos: artículos, my/mi y verbo to be. */
  const MANY = [
    S('s1', 'Es un médico', 'He is a doctor', 'He is doctor'),
    S('s2', 'Soy un estudiante', 'I am a student', 'I am student'),
    S('s3', 'Ella es una profesora', 'She is a teacher', 'She is teacher'),
    S('s4', 'Mi hermana es alta', 'My sister is tall', 'Mi sister is tall'),
    S('s5', 'Mi casa es grande', 'My house is big', 'Mi house is big'),
    S('s6', 'Tengo un auto rojo', 'I have a red car', 'I have a car red'),
    ['swipe', 'w-house', 'house', 'casa', null],
    ['swipe', 'w-dog', 'dog', 'perro', null],
  ];
  async function many(user) {
    await lesson(user, 0);
    await battle(user, MANY);
  }
  await mode('on');
  return {
    db,
    h,
    mode,
    JSONB,
    rpc,
    n,
    learner,
    grantPlus,
    home,
    start,
    extra,
    finish,
    nextDay,
    used,
    diagnosticAnswers,
    missed,
    lesson,
    battle,
    S,
    MANY,
    many,
  };
}

/** Funciones, tablas, columnas, índices, disparadores y permisos: para comparar antes y después de deshacer. */
const shape = async (db) =>
  (
    await db.query(`
      select 'f' as k, p.oid::regprocedure::text as n, pg_get_functiondef(p.oid) || coalesce(p.proacl::text, '') as d
        from pg_proc p where p.pronamespace = 'public'::regnamespace and p.prokind = 'f'
      union all
      select 'c', c.oid::regclass::text || '.' || a.attname, format_type(a.atttypid, a.atttypmod) || coalesce(c.relacl::text, '')
        from pg_class c join pg_attribute a on a.attrelid = c.oid and a.attnum > 0 and not a.attisdropped
       where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'i')
      union all
      select 't', t.tgrelid::regclass::text || '.' || t.tgname, pg_get_triggerdef(t.oid)
        from pg_trigger t join pg_class c on c.oid = t.tgrelid
       where c.relnamespace = 'public'::regnamespace and not t.tgisinternal
      order by 1, 2`)
  ).rows;

/** Aplica, deshace y vuelve a aplicar (dos veces), comprobando que la base quede igual en cada vuelta. */
export async function applyAndRehearse(db, file) {
  const clean = await shape(db);
  await db.exec(readMigration(file));
  const applied = await shape(db);
  await db.exec(readRollback(file));
  assert.deepEqual(await shape(db), clean, 'deshacer deja la base igual que antes');
  await db.exec(readMigration(file));
  await db.exec(readMigration(file));
  assert.deepEqual(await shape(db), applied, 'volver a aplicar da lo mismo');
}
