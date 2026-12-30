-- Coach, etapa 2: el plan de la semana, los tres estados de cada error y los días gratis.
--
-- Qué suma:
--   1. coach_settings / coach_testers: el interruptor (off, testers, on). Sale apagado.
--   2. coach_items: cada frase o palabra que la persona falló o practicó, con su ejercicio, para
--      repetirla otro día, mostrar «Dónde lo fallaste» y armar «Antes y ahora».
--   3. coach_plans / coach_plan_days: una semana por persona y curso. Avanza por día hecho.
--   4. coach_sessions: tipos 'plan' y 'fix', el día del plan y la fecha local.
--   5. coach_units: el ÚNICO lugar que decide si un error está Por entrenar (0), Te salió (1) o
--      Superado (2). De ahí salen todos los números de la app.
--   6. coach_plan_context, coach_save_items, coach_save_plan, coach_start_plan_day (service_role, los
--      usa coach-patterns) y coach_errors / coach_topic_detail (la app).
--   7. coach_finish_session: además guarda las frases, marca el día y devuelve los números nuevos.
--   8. coach_new_words: sus próximas palabras, para el día que no tiene errores que practicar.
--
-- Compatibilidad: las apps 1.0.x no llaman a nada de esto. coach_claim_session, coach_complete_session,
-- get_coach_status, get_battle_analysis, ranked_mistakes_trace y el repaso espaciado no se tocan.
--
-- Rollback: supabase/rollback/20270421120000_coach_plan.down.sql
-- ESTADO: PENDIENTE (sólo desarrollo).

-- ---------- 1. interruptor ----------
create table if not exists public.coach_settings (
  id boolean primary key default true check (id),
  -- off: todo como antes · testers: sólo coach_testers · on: todos
  mode text not null default 'off' check (mode in ('off', 'testers', 'on')),
  updated_at timestamptz not null default now()
);
insert into public.coach_settings (id) values (true) on conflict do nothing;
create table if not exists public.coach_testers (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.coach_settings enable row level security;
alter table public.coach_testers enable row level security;
revoke all on public.coach_settings, public.coach_testers from public, anon, authenticated;

create or replace function public.coach_plan_enabled(p_user uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select s.mode = 'on' or (s.mode = 'testers'
           and exists (select 1 from public.coach_testers t where t.user_id = p_user))
      from public.coach_settings s), false)
$$;

-- ---------- 2. cada error, con su ejercicio ----------
create table if not exists public.coach_items (
  user_id uuid not null references public.profiles (id) on delete cascade,
  target_language text not null,
  source_language text not null,
  -- La misma de coach_item_results: «tipo:frase», o «formato:ítem» si es de Ranked.
  item_key text not null check (char_length(item_key) between 1 and 400),
  -- Lo que se cuenta: «word:<id>» si es de UNA palabra (la misma fallada en una lección y en Ranked es
  -- un solo error), o la propia clave si es una frase.
  unit_key text not null check (char_length(unit_key) between 1 and 400),
  -- lesson = un error de una lección o repaso; ranked = de una partida; word = una palabra del repaso
  -- espaciado; coach = una frase del Coach.
  origin text not null check (origin in ('lesson', 'ranked', 'word', 'coach')),
  topic_key text check (char_length(topic_key) between 1 and 400),
  topic jsonb check (topic is null or octet_length(topic::text) <= 4096),
  -- El ejercicio para repetirla. Nulo en Ranked hasta la primera práctica: se arma con prompt/expected.
  exercise jsonb check (exercise is null or octet_length(exercise::text) <= 8192),
  kind text,
  prompt text,
  given text,
  expected text,
  word_ids text[] not null default '{}',
  lesson_id text,
  lesson_title text,
  battle_id uuid,
  opponent text,
  -- Último fallo fuera del Coach (lección o partida) y cuántos fueron.
  failed_at timestamptz,
  fails integer not null default 0,
  -- Ranked: practicado antes de que existieran los estados.
  trained_at timestamptz,
  -- Ese día en la zona horaria de la persona.
  trained_on date,
  -- La respuesta que puso ahora es válida: no es un error, no se muestra ni se cuenta.
  excused boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (user_id, target_language, source_language, item_key)
);
create index if not exists coach_items_unit_idx
  on public.coach_items (user_id, target_language, source_language, unit_key);
alter table public.coach_items enable row level security;
revoke all on public.coach_items from public, anon, authenticated;

-- Hasta qué intento se pasaron los errores de lecciones, y con qué versión.
create table if not exists public.coach_item_sync (
  user_id uuid not null references public.profiles (id) on delete cascade,
  target_language text not null,
  source_language text not null,
  version text not null,
  last_attempt_id bigint not null default 0,
  primary key (user_id, target_language, source_language)
);
alter table public.coach_item_sync enable row level security;
revoke all on public.coach_item_sync from public, anon, authenticated;

-- ---------- 3. la semana ----------
create table if not exists public.coach_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  target_language text not null,
  source_language text not null,
  week integer not null check (week >= 1),
  -- Con cuántos errores y temas se armó («Miré tus 33 errores»).
  summary jsonb not null default '{}'::jsonb,
  intro_seen_at timestamptz,
  created_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (user_id, target_language, source_language, week)
);
create unique index if not exists coach_plans_active_idx
  on public.coach_plans (user_id, target_language, source_language) where completed_at is null;

create table if not exists public.coach_plan_days (
  plan_id uuid not null references public.coach_plans (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  day smallint not null check (day between 1 and 7),
  -- topic = un tema · check = ¿se quedó el tema de otro día? · mistakes = lo que falle esta semana
  -- before_after = antes y ahora
  kind text not null check (kind in ('topic', 'check', 'mistakes', 'before_after')),
  topic_key text,
  topic jsonb,
  -- Cuántas veces lo falló y dónde, al elegirlo.
  reason jsonb,
  -- Cuándo se gastó la gratis de este día. No depende de la sesión: rehacerla no gasta otra.
  charged_at timestamptz,
  completed_at timestamptz,
  completed_on date,
  session_id uuid,
  correct smallint,
  total smallint,
  primary key (plan_id, day),
  check ((completed_at is null) = (completed_on is null))
);
create index if not exists coach_plan_days_user_idx on public.coach_plan_days (user_id, completed_on);

alter table public.coach_plans enable row level security;
alter table public.coach_plan_days enable row level security;
revoke all on public.coach_plans, public.coach_plan_days from public, anon, authenticated;

-- ---------- 4. sesiones ----------
alter table public.coach_sessions drop constraint if exists coach_sessions_kind_check;
alter table public.coach_sessions add constraint coach_sessions_kind_check
  check (kind in ('units', 'patterns', 'ranked', 'plan', 'fix'));
alter table public.coach_sessions
  add column if not exists plan_id uuid references public.coach_plans (id) on delete set null,
  add column if not exists plan_day smallint check (plan_day between 1 and 7),
  -- El día de la persona en que se armó: otro día se arma de nuevo.
  add column if not exists local_date date;

-- La zona horaria de la persona: la que manda el teléfono; si no llega (o no existe), la última que usó en
-- sus lecciones. Todo día que se guarda o se compara sale de acá: nunca del día en UTC.
create or replace function public.coach_time_zone(p_user uuid, p_tz text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select case when public.safe_time_zone(p_tz) = p_tz then p_tz
    else public.safe_time_zone((select h.time_zone from public.srs_user_head h where h.user_id = p_user)) end
$$;

-- ---------- 5. los tres estados ----------
-- Por unidad: los días con acierto al primer intento DESPUÉS del último fallo. 0 = Por entrenar,
-- 1 = Te salió, 2 o más = Superado. Un fallo en el Coach, en una lección o en una partida lo vuelve a 0.
-- Si nunca pasó por el Coach y viene de una lección, manda el repaso espaciado (etapa 0, 1–2 o 3).
create or replace function public.coach_units(p_user uuid, p_lang text, p_source text)
returns table (
  unit_key text, state smallint, item_key text, origin text, practiced boolean,
  last_ok_on date, last_fail_at timestamptz, last_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  with items as materialized (
    select i.* from public.coach_items i
     where i.user_id = p_user and i.target_language = p_lang and i.source_language = p_source
       and not i.excused
  ), results as materialized (
    select r.item_key, r.practiced_at, r.practiced_on, r.first_try_correct
      from public.coach_item_results r
     where r.user_id = p_user and r.target_language = p_lang and r.source_language = p_source
  ), events as (
    select i.unit_key, r.practiced_at as at, r.practiced_on as on_day, r.first_try_correct as ok, true as coach
      from items i join results r using (item_key)
    union all
    select i.unit_key, i.failed_at, null, false, false from items i where i.failed_at is not null
    union all
    -- Entrenado antes de que existieran los estados: Te salió.
    select i.unit_key, i.trained_at, i.trained_on, true, true from items i
     where i.trained_at is not null and not exists (
       select 1 from results r where r.item_key = i.item_key and r.practiced_at <= i.trained_at)
  ), fails as (
    select e.unit_key, max(e.at) filter (where not e.ok) as last_fail, bool_or(e.coach) as coach,
           max(e.at) as last_at
      from events e group by e.unit_key
  ), days as (
    select f.unit_key, f.last_fail, f.coach, f.last_at,
           count(distinct e.on_day) filter (where e.ok and e.at > f.last_fail) as good,
           max(e.on_day) filter (where e.ok) as last_ok_on
      from fails f join events e using (unit_key)
     -- Una frase del Coach que siempre le salió no es un error.
     where f.last_fail is not null
     group by f.unit_key, f.last_fail, f.coach, f.last_at
  ), srs as (
    select i.unit_key, min(coalesce(p.stage, 0)) as stage
      from items i
      cross join lateral unnest(i.word_ids) w(id)
      left join public.user_word_progress p on p.user_id = p_user and p.word_id = w.id
     group by i.unit_key
    having bool_and(i.origin in ('lesson', 'word'))
  ), shown as (
    select distinct on (i.unit_key) i.unit_key, i.item_key, i.origin
      from items i
     order by i.unit_key, (i.origin = 'coach'), i.failed_at desc nulls last, i.item_key
  )
  select d.unit_key,
         case when d.coach then least(d.good, 2)
              when s.stage >= 3 then 2 when s.stage >= 1 then 1 else 0 end::smallint,
         shown.item_key, shown.origin, d.coach, d.last_ok_on, d.last_fail, d.last_at
    from days d
    join shown using (unit_key)
    left join srs s using (unit_key)
$$;

-- Palabras que falló en lecciones y que ninguna frase guardada representa: las lleva el repaso espaciado.
create or replace function public.coach_loose_words(p_user uuid, p_lang text, p_source text)
returns table (word_id text, state smallint, fails integer, last_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  with linked as materialized (
    select w.id, bool_or(not i.excused) as real, count(*) filter (where i.excused) as excused
      from public.coach_items i cross join lateral unnest(i.word_ids) w(id)
     where i.user_id = p_user and i.target_language = p_lang and i.source_language = p_source
     group by w.id
  )
  select p.word_id, case when p.stage >= 3 then 2 when p.stage >= 1 then 1 else 0 end::smallint,
         p.incorrect_count, p.last_reviewed_at
    from public.user_word_progress p
    join public.words w on w.id = p.word_id
    left join public.courses c on c.code = w.course_code
    left join linked l on l.id = p.word_id
   where p.user_id = p_user and p.seen_count > 0 and p.incorrect_count > 0
     and w.language_code = p_lang and coalesce(c.source_language, 'es') = p_source
     and not coalesce(l.real, false) and p.incorrect_count > coalesce(l.excused, 0)
$$;

-- Los tres números de toda la app, y de dónde salen los que faltan entrenar.
create or replace function public.coach_counts(p_user uuid, p_lang text, p_source text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with everything as (
    select u.state, u.origin = 'ranked' as ranked from public.coach_units(p_user, p_lang, p_source) u
    union all
    select w.state, false from public.coach_loose_words(p_user, p_lang, p_source) w
  )
  select jsonb_build_object(
    'to_train', count(*) filter (where state = 0),
    'got_it', count(*) filter (where state = 1),
    'mastered', count(*) filter (where state = 2),
    'from_ranked', count(*) filter (where state = 0 and ranked),
    'from_lessons', count(*) filter (where state = 0 and not ranked))
  from everything
$$;

-- Estado de cada tema. Un día vale con 3 ejercicios o más del tema; con 80 % al primer intento, le salió.
create or replace function public.coach_topic_states(p_user uuid, p_lang text, p_source text)
returns table (topic_key text, state smallint, last_on date)
language sql
stable
security definer
set search_path = ''
as $$
  with by_day as (
    select r.topic_key, r.practiced_on, max(r.practiced_at) as at,
           sum(r.correct) >= 0.8 * sum(r.total) as ok
      from public.coach_topic_results r
     where r.user_id = p_user and r.target_language = p_lang and r.source_language = p_source
     group by r.topic_key, r.practiced_on
    having sum(r.total) >= 3
  ), fails as (
    select x.topic_key, max(x.at) as at from (
      select d.topic_key, d.at from by_day d where not d.ok
      union all
      select i.topic_key, i.failed_at from public.coach_items i
       where i.user_id = p_user and i.target_language = p_lang and i.source_language = p_source
         and i.topic_key is not null and i.failed_at is not null and not i.excused
    ) x group by x.topic_key
  )
  select k.topic_key,
         least(2, count(*) filter (where d.ok and d.at > coalesce(f.at, '-infinity')))::smallint,
         max(d.practiced_on)
    from (select topic_key from by_day union select topic_key from fails) k
    left join by_day d using (topic_key)
    left join fails f using (topic_key)
   group by k.topic_key
$$;

-- Un error listo para mostrar. En el Coach se ven todos, de lecciones y de Ranked, con Plus o sin Plus: lo que se
-- paga son las sesiones. Lo que muestra el análisis de cada partida (get_battle_analysis) no cambia.
create or replace function public.coach_item_json(i public.coach_items, p_state smallint)
returns jsonb
language sql
stable
set search_path = ''
as $$
  select jsonb_build_object(
    'key', i.item_key, 'state', p_state, 'origin', i.origin, 'kind', i.kind,
    'given', i.given, 'expected', i.expected, 'prompt', i.prompt, 'topic_key', i.topic_key, 'topic', i.topic,
    'lesson_title', i.lesson_title, 'opponent', i.opponent, 'failed_at', i.failed_at, 'fails', i.fails)
$$;

-- ---------- 6. armar el plan (service_role) ----------
-- El curso activo: el mismo criterio que coach_recent_classifications.
create or replace function public.coach_course(p_user uuid, out target text, out source text)
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(c.target_language, p.target_language, 'en'), coalesce(c.source_language, 'es')
    from public.profiles p left join public.courses c on c.code = p.active_course_code
   where p.id = p_user
$$;

-- Errores de lecciones y repasos que faltan pasar a coach_items, con lo necesario para repetirlos.
-- Vienen ya clasificados (coach_save_classifications corre antes).
create or replace function public.coach_unsynced_errors(p_user uuid, p_version text, p_limit integer)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with course as (select * from public.coach_course(p_user)),
  mark as (
    select coalesce(max(s.last_attempt_id), 0) as id from public.coach_item_sync s, course
     where s.user_id = p_user and s.target_language = course.target and s.source_language = course.source
       and s.version = p_version
  )
  select coalesce(jsonb_agg(row_to_json(x) order by x.attempt_id), '[]'::jsonb)
  from (
    select ec.attempt_id, ec.item_id, ec.graded_at, ec.ignored, ec.tags, ec.given_text, ec.expected_text,
           g.response, v.payload, v.prompt_es as prompt, v.answer, v.accepted_answers, v.explanation_es as explanation,
           now_v.answer as current_answer, now_v.accepted_answers as current_accepted,
           ls.lesson_id, l.title_es as lesson_title,
           coalesce((select array_agg(ew.word_id order by ew.word_id)
                       from public.exercises e join public.exercise_words ew on ew.exercise_id = e.id
                      where e.item_id = ec.item_id), '{}') as word_ids
      from public.error_classifications ec
      cross join course cross join mark
      join public.exercise_attempt_gradings g on g.attempt_id = ec.attempt_id
      join public.exercise_item_versions v on v.id = g.item_version_id
      join public.exercise_items i on i.id = ec.item_id
      left join public.exercise_item_versions now_v on now_v.id = i.current_version_id
      left join public.learning_sessions ls on ls.id = g.session_id
      left join public.lessons l on l.id = ls.lesson_id
     where ec.user_id = p_user and ec.target_language = course.target
       and ec.source_language = course.source and ec.attempt_id > mark.id
     order by ec.attempt_id desc
     limit greatest(1, least(coalesce(p_limit, 300), 500))
  ) x
$$;

-- Guarda los errores de lecciones (ya armados por coach-patterns) y pasa los de Ranked de los últimos 30
-- días. Un error repetido suma y actualiza el último; nunca se duplica.
-- Los otros órdenes que hoy valen para una frase de Ranked (de una lección o de los bancos).
create or replace function public.coach_sentence_orders(p_item text)
returns text[]
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select e.accepted_answers from public.exercises e where e.id = p_item and e.type = 'order_words'),
    (select s.accepted_answers from public.ranked_bank_sentences s where s.id = p_item),
    (select s.accepted_answers from public.word_rush_sentences s where s.id = p_item), '{}')
$$;

-- Errores de Ranked que no lo son: una frase en otro orden que hoy vale, o el significado de otra palabra que
-- suena igual («meet» → «carne», meat). Quedan guardados en battle_mistakes, pero el Coach no los cuenta.
create or replace function public.coach_valid_mistakes(p_user uuid, p_lang text)
returns setof bigint
language sql
stable
security definer
set search_path = ''
as $$
  with mine as materialized (
    select m.id, m.kind, m.item_id, m.given from public.battle_mistakes m
     where m.user_id = p_user and m.language_code = p_lang and m.given is not null
       and m.kind in ('sentence', 'audio') and m.created_at > now() - interval '30 days'
  )
  select m.id from mine m
   where m.kind = 'sentence' and exists (
     -- Sin mayúsculas, signos ni espacios, como el corrector.
     select 1 from unnest(public.coach_sentence_orders(m.item_id)) o
      where regexp_replace(lower(replace(o, '’', '''')), '[[:space:].,;:!?¿¡。，、；：！？]', '', 'g')
          = regexp_replace(lower(replace(m.given, '’', '''')), '[[:space:].,;:!?¿¡。，、；：！？]', '', 'g'))
  union
  select m.id from mine m
    join public.words t on t.id = m.item_id
    join public.words w on w.language_code = t.language_code and w.id <> t.id
     and coalesce(w.ipa, w.romanization) = coalesce(t.ipa, t.romanization) and w.translation_es = m.given
   where m.kind = 'audio'
$$;

create or replace function public.coach_save_items(
  p_user uuid, p_version text, p_last bigint, p_items jsonb, p_tz text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  c record;
  -- Otra versión: se vuelve a leer todo, así una respuesta que ahora vale deja de ser un error.
  v_again boolean;
  v_tz text := public.coach_time_zone(p_user, p_tz);
begin
  select * into c from public.coach_course(p_user);
  if c.target is null or jsonb_typeof(p_items) is distinct from 'array' then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('coach_plan:' || p_user::text, 0));

  if p_last > 0 then
    v_again := exists (select 1 from public.coach_item_sync s where s.user_id = p_user
      and s.target_language = c.target and s.source_language = c.source and s.version <> p_version);
    -- Dos teléfonos a la vez: el segundo no vuelve a sumar lo mismo.
    if coalesce((select s.last_attempt_id from public.coach_item_sync s where s.user_id = p_user
                  and s.target_language = c.target and s.source_language = c.source and s.version = p_version), 0) < p_last then
      insert into public.coach_items as t (user_id, target_language, source_language, item_key, unit_key,
        origin, topic_key, topic, exercise, kind, prompt, given, expected, word_ids, lesson_id, lesson_title,
        failed_at, fails, excused)
      select p_user, c.target, c.source, r.item_key, r.unit_key, 'lesson', r.topic_key, r.topic, r.exercise,
             r.kind, r.prompt, r.given, r.expected, coalesce(r.word_ids, '{}'), r.lesson_id, r.lesson_title,
             r.failed_at, r.fails, r.excused
        from jsonb_to_recordset(p_items) as r(item_key text, unit_key text, topic_key text, topic jsonb,
          exercise jsonb, kind text, prompt text, given text, expected text, word_ids text[], lesson_id text,
          lesson_title text, failed_at timestamptz, fails integer, excused boolean)
      on conflict (user_id, target_language, source_language, item_key) do update set
        origin = case when t.origin in ('coach', 'word') then 'lesson' else t.origin end,
        topic_key = coalesce(excluded.topic_key, t.topic_key), topic = coalesce(excluded.topic, t.topic),
        exercise = coalesce(excluded.exercise, t.exercise), kind = excluded.kind, prompt = excluded.prompt,
        given = excluded.given, expected = excluded.expected, word_ids = excluded.word_ids,
        lesson_id = excluded.lesson_id, lesson_title = excluded.lesson_title,
        failed_at = case when v_again then excluded.failed_at
                         else greatest(t.failed_at, excluded.failed_at) end,
        fails = case when v_again then excluded.fails else t.fails + excluded.fails end,
        excused = excluded.excused and (v_again or t.failed_at is null);
      insert into public.coach_item_sync as s (user_id, target_language, source_language, version, last_attempt_id)
      values (p_user, c.target, c.source, p_version, p_last)
      on conflict (user_id, target_language, source_language) do update set
        version = excluded.version, last_attempt_id = excluded.last_attempt_id;
    end if;
  end if;

  -- El mismo ítem fallado en varias partidas es uno solo: queda la más reciente.
  insert into public.coach_items as t (user_id, target_language, source_language, item_key, unit_key, origin,
    topic_key, topic, kind, prompt, given, expected, word_ids, battle_id, opponent, failed_at, fails, trained_at, trained_on, excused)
  select p_user, c.target, c.source, x.kind || ':' || x.item_id,
         case when x.kind = 'sentence' then x.kind || ':' || x.item_id else 'word:' || x.item_id end, 'ranked',
         -- Con tema (coach-patterns guarda su clave en la etiqueta), o el propio de esa partida.
         coalesce(x.tag ->> 'key', 'ranked:' || x.battle_id),
         case when x.tag ->> 'key' is not null then jsonb_build_object('pattern', x.tag -> 'pattern', 'pair', x.tag -> 'pair',
                'example', jsonb_build_object('given', x.tag -> 'given', 'expected', x.tag -> 'expected'))
              else jsonb_build_object('battle_id', x.battle_id, 'opponent', x.opponent_name) end, x.kind, x.prompt, x.given, x.expected,
         case when x.kind = 'sentence' then '{}' else array[x.item_id] end,
         x.battle_id, x.opponent_name, x.created_at, x.times,
         case when x.pending = 0 then x.trained_at end,
         case when x.pending = 0 then (x.trained_at at time zone v_tz)::date end,
         -- Todo lo que puso ahí vale (coach_valid_mistakes): se guarda, pero no es un error.
         x.valid
    from (
      select distinct on (m.kind, m.item_id) m.*, t.tags -> 0 as tag,
             count(*) filter (where not m.valid) over (partition by m.kind, m.item_id) as times,
             count(*) filter (where m.trained_at is null and not m.valid) over (partition by m.kind, m.item_id) as pending
        from (select b.*, b.id in (select public.coach_valid_mistakes(p_user, c.target)) as valid
                from public.battle_mistakes b
               where b.user_id = p_user and b.language_code = c.target
                 and b.created_at > now() - interval '30 days') m
        left join public.battle_mistake_topics t on t.mistake_id = m.id and t.source_language = c.source
       order by m.kind, m.item_id, m.valid, m.created_at desc
    ) x
  on conflict (user_id, target_language, source_language, item_key) do update set
    origin = 'ranked', topic_key = excluded.topic_key, topic = excluded.topic, kind = excluded.kind,
    prompt = excluded.prompt, given = excluded.given, expected = excluded.expected,
    battle_id = excluded.battle_id, opponent = excluded.opponent, failed_at = excluded.failed_at,
    fails = greatest(t.fails, excluded.fails), trained_at = excluded.trained_at,
    -- El día queda como se contó la primera vez, aunque la persona viaje.
    trained_on = case when t.trained_at = excluded.trained_at then t.trained_on else excluded.trained_on end,
    excused = excluded.excused
    where t.excused is distinct from excluded.excused or t.failed_at is distinct from excluded.failed_at or t.topic_key is distinct from excluded.topic_key
       or t.trained_at is distinct from excluded.trained_at;
end;
$$;

-- Todo lo que hace falta para mostrar o armar el día: estado, números, semana y materiales.
-- `p_materials`: además los errores con su ejercicio y las palabras, para armar la sesión.
create or replace function public.coach_plan_context(p_user uuid, p_tz text, p_materials boolean)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  c record;
  v_plus boolean := public.has_plus(p_user);
  v_today date := (now() at time zone public.coach_time_zone(p_user, p_tz))::date;
  v_tz text := public.coach_time_zone(p_user, p_tz);
  v_limit integer := (public.coach_config() ->> 'free_trial_sessions')::integer;
  v_plan public.coach_plans;
  v_out jsonb;
begin
  select * into c from public.coach_course(p_user);
  if c.target is null then
    raise exception 'user_not_found' using errcode = 'P0002';
  end if;
  select * into v_plan from public.coach_plans p
   where p.user_id = p_user and p.target_language = c.target and p.source_language = c.source
   order by p.week desc limit 1;

  v_out := jsonb_build_object(
    'target_language', c.target, 'source_language', c.source, 'plus', v_plus, 'today', v_today,
    'trial_limit', v_limit,
    'trial_remaining', greatest(0, v_limit
      - (select count(*) from public.coach_sessions s where s.user_id = p_user and s.trial)),
    'counts', public.coach_counts(p_user, c.target, c.source),
    'started', exists (
      select 1 from public.user_lesson_progress lp
        join public.lessons l on l.id = lp.lesson_id
        join public.curriculum_units u on u.id = l.unit_id
        left join public.courses k on k.code = u.course_code
       where lp.user_id = p_user and lp.times_completed > 0 and u.language_code = c.target
         and coalesce(k.source_language, 'es') = c.source),
    -- La última vez que vio sus errores presentados, en cualquier semana de este curso.
    'intro_last', (
      select jsonb_build_object('at', max(p.intro_seen_at),
               'on', (max(p.intro_seen_at) at time zone v_tz)::date)
        from public.coach_plans p
       where p.user_id = p_user and p.target_language = c.target and p.source_language = c.source),
    -- Días del plan hechos hoy, también de la semana anterior: como mucho se adelanta uno.
    'done_today', (
      select count(*) from public.coach_plan_days d join public.coach_plans p on p.id = d.plan_id
       where d.user_id = p_user and d.completed_on = v_today
         and p.target_language = c.target and p.source_language = c.source),
    'plan', case when v_plan.id is not null then jsonb_build_object(
      'id', v_plan.id, 'week', v_plan.week, 'summary', v_plan.summary,
      'intro_seen', v_plan.intro_seen_at is not null, 'completed', v_plan.completed_at is not null,
      'created_at', v_plan.created_at, 'created_on', (v_plan.created_at at time zone v_tz)::date,
      -- Ya se le armó alguna sesión de esta semana: con Plus ningún día queda como gastado.
      'started', exists (select 1 from public.coach_sessions s where s.user_id = p_user and s.plan_id = v_plan.id),
      'days', (select jsonb_agg(jsonb_build_object(
          'day', d.day, 'kind', d.kind, 'topic_key', d.topic_key, 'topic', d.topic, 'reason', d.reason,
          'charged', d.charged_at is not null, 'done_on', d.completed_on, 'correct', d.correct, 'total', d.total)
          order by d.day) from public.coach_plan_days d where d.plan_id = v_plan.id)) end,
    'topics', coalesce((select jsonb_agg(jsonb_build_object('key', t.topic_key, 'state', t.state, 'on', t.last_on))
                          from public.coach_topic_states(p_user, c.target, c.source) t), '[]'::jsonb));
  if not p_materials then
    return v_out;
  end if;

  return v_out || jsonb_build_object(
    -- Sus errores sin superar (los más recientes) y lo practicado en esta semana.
    'items', coalesce((
      select jsonb_agg(x.j order by x.last_at desc) from (
        select jsonb_build_object('key', i.item_key, 'unit', u.unit_key, 'state', u.state, 'origin', i.origin,
                 'practiced', u.practiced, 'last_ok_on', u.last_ok_on, 
                 'last_fail_on', (u.last_fail_at at time zone v_tz)::date,
                 'topic_key', i.topic_key, 'topic', i.topic, 'exercise', i.exercise, 'kind', i.kind,
                 'prompt', i.prompt, 'expected', i.expected, 'word_ids', i.word_ids,
                 -- Lo que puso, si esa vez la falló: de una frase del Coach se guarda la primera respuesta, bien o mal.
                 'given', case when i.failed_at is not null or not exists (
                   select 1 from (select r.first_try_correct as ok from public.coach_item_results r
                                   where r.user_id = p_user and r.target_language = c.target and r.source_language = c.source
                                     and r.item_key = i.item_key order by r.practiced_at limit 1) f where f.ok) then i.given end,
                 'lesson_id', i.lesson_id, 'lesson_title', i.lesson_title, 'battle_id', i.battle_id, 'opponent', i.opponent,
                 -- Lo que falló con el Coach no lleva fecha en coach_items (coach_topic_states la usa): la da coach_units.
                 'failed_at', coalesce(i.failed_at, u.last_fail_at), 'by_coach', i.failed_at is null, 'fails', i.fails,
                 'created_at', i.created_at,
                 'accepted', case when i.kind = 'sentence' then to_jsonb(public.coach_sentence_orders(substr(i.item_key, 10))) end,
                 'mistake_id', case when i.origin = 'ranked' then (
                   select max(m.id) from public.battle_mistakes m
                    where m.user_id = p_user and m.battle_id = i.battle_id and m.kind || ':' || m.item_id = i.item_key) end,
                 -- La arregló al terminar una Ranked.
                 'fixed', exists (select 1 from public.coach_item_results r
                                    join public.coach_sessions s on s.session_id = r.session_id and s.kind = 'fix'
                                   where r.user_id = p_user and r.item_key = i.item_key)) as j, u.last_at
          from public.coach_units(p_user, c.target, c.source) u
          join public.coach_items i on i.user_id = p_user and i.target_language = c.target
           and i.source_language = c.source and i.item_key = u.item_key
         where u.state < 2 or u.last_at > v_plan.created_at
         order by u.last_at desc limit 120) x), '[]'::jsonb),
    -- Frases del Coach que ya vio en esta semana: el día de comprobar trae otras.
    'seen', coalesce((
      select jsonb_agg(distinct r.item_key) from public.coach_item_results r
       where r.user_id = p_user and r.target_language = c.target and r.source_language = c.source
         and r.practiced_at > now() - interval '14 days'), '[]'::jsonb),
    -- Palabras que falló y no representa ninguna frase; después, las que ya estudió.
    'words', coalesce((
      select jsonb_agg(jsonb_build_object('id', w.id, 'text', w.text, 'translation', w.translation_es, 'emoji', w.emoji,
               'failed', x.failed, 'state', x.state, 'last_at', x.last_at) order by x.failed desc, x.state, x.rnd)
        from (
          (select lw.word_id, true as failed, lw.state, lw.last_at, md5(lw.word_id || v_today::text) as rnd
             from public.coach_loose_words(p_user, c.target, c.source) lw where lw.state < 2
            order by lw.state, lw.fails desc limit 20)
          union all
          (select p.word_id, false, 0, p.last_reviewed_at, md5(p.word_id || v_today::text)
             from public.user_word_progress p join public.words k on k.id = p.word_id
             left join public.courses q on q.code = k.course_code
            where p.user_id = p_user and p.seen_count > 0 and p.incorrect_count = 0
              and k.language_code = c.target and coalesce(q.source_language, 'es') = c.source
            order by md5(p.word_id || v_today::text) limit 40)
        ) x join public.words w on w.id = x.word_id), '[]'::jsonb));
end;
$$;

create or replace function public.coach_bare_word(p_word text)
returns text
language sql
immutable
set search_path = ''
as $$
  select regexp_replace(lower(btrim(p_word)),
    '^((the|an?|to|el|la|los|las|una?|le|les|une|il|lo|gli|i|uno|os?|as?|um|uma)\s+|[ld][''’])(?=\S)', '')
$$;

-- Frases publicadas de un curso con alguna de estas palabras, y qué significa cada una. `p_words` puede
-- traer el significado que eligió («goodbye» → «sí»): se busca también la palabra que lo tiene.
create or replace function public.coach_pair_phrases(p_target text, p_source text, p_words text[])
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with wanted as (
    -- Con o sin artículo («la madre», «madre»).
    select distinct public.coach_bare_word(x) as x from unnest(p_words) x where btrim(coalesce(x, '')) <> ''
  ), vocabulary as materialized (
    select w.text, w.translation_es, w.accepted_translations, w.example_en, w.example_es
      from public.words w left join public.courses c on c.code = w.course_code
     where w.language_code = p_target and coalesce(c.source_language, 'es') = p_source and w.is_published
  ), found as materialized (
    select v.text, array_prepend(v.translation_es, v.accepted_translations) as meanings
      from vocabulary v
     where public.coach_bare_word(v.text) in (select x from wanted)
        or public.coach_bare_word(v.translation_es) in (select x from wanted)
        or exists (select 1 from unnest(v.accepted_translations) t
                    where public.coach_bare_word(t) in (select x from wanted))
     limit 8
  ), phrases as (
    select v.example_en as text, v.example_es as translation from vocabulary v
     where v.example_en is not null and v.example_es is not null
    union
    select replace(e.payload ->> 'sentence', '___', e.answer), e.payload ->> 'translation'
      from public.exercises e
      join public.lessons l on l.id = e.lesson_id
      join public.curriculum_units u on u.id = l.unit_id
      left join public.courses c on c.code = u.course_code
     where e.type = 'fill_blank' and e.is_published and l.is_published
       and u.language_code = p_target and coalesce(c.source_language, 'es') = p_source
       and e.payload ->> 'translation' is not null
  )
  select jsonb_build_object(
    'words', coalesce((select jsonb_agg(to_jsonb(f)) from found f), '[]'::jsonb),
    'phrases', coalesce((
      -- Primero las cortas, y de cada palabra por separado: una muy común no tapa a la otra.
      select jsonb_agg(jsonb_build_object('text', x.text, 'translation', x.translation) order by x.len, x.text)
        from (select distinct p.text, p.translation, length(p.text) as len from found f
               cross join lateral (
                 select q.text, q.translation from phrases q
                  where strpos(lower(q.text), public.coach_bare_word(f.text)) > 0
                  order by length(q.text), q.text limit 80) p) x), '[]'::jsonb))
$$;

-- Guarda la semana. Dos teléfonos a la vez: queda la primera. Con la semana ya creada sólo completa días
-- sin hacer; los hechos no cambian nunca.
create or replace function public.coach_save_plan(p_user uuid, p_week integer, p_summary jsonb, p_days jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  c record;
  v_plan public.coach_plans;
begin
  select * into c from public.coach_course(p_user);
  if jsonb_typeof(p_days) is distinct from 'array' or jsonb_array_length(p_days) <> 7 then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('coach_plan:' || p_user::text, 0));
  select * into v_plan from public.coach_plans p
   where p.user_id = p_user and p.target_language = c.target and p.source_language = c.source
   order by p.week desc limit 1;
  if v_plan.id is null or (v_plan.completed_at is not null and p_week = v_plan.week + 1) then
    insert into public.coach_plans (user_id, target_language, source_language, week, summary)
    values (p_user, c.target, c.source, coalesce(v_plan.week, 0) + 1, coalesce(p_summary, '{}'))
    returning * into v_plan;
    insert into public.coach_plan_days (plan_id, user_id, day, kind, topic_key, topic, reason)
    select v_plan.id, p_user, r.day, r.kind, r.topic_key, r.topic, r.reason
      from jsonb_to_recordset(p_days) as r(day smallint, kind text, topic_key text, topic jsonb, reason jsonb);
  elsif v_plan.week = p_week and v_plan.completed_at is null then
    update public.coach_plan_days d set topic_key = r.topic_key, topic = r.topic, reason = r.reason
      from jsonb_to_recordset(p_days) as r(day smallint, topic_key text, topic jsonb, reason jsonb)
     where d.plan_id = v_plan.id and d.day = r.day and d.completed_at is null and d.charged_at is null
       and d.topic_key is distinct from r.topic_key;
  end if;
end;
$$;

-- La sesión ya entregada de este día, si es de hoy (o la de este mismo id).
create or replace function public.coach_open_plan_session(p_user uuid, p_session_id uuid, p_tz text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_today date := (now() at time zone public.coach_time_zone(p_user, p_tz))::date;
  c record;
  v_row public.coach_sessions;
begin
  select * into v_row from public.coach_sessions where session_id = p_session_id;
  if found then
    if v_row.user_id <> p_user then
      raise exception 'session_conflict' using errcode = '23505';
    end if;
    if v_row.payload is null then
      raise exception 'session_closed' using errcode = '22023';
    end if;
  else
    select * into c from public.coach_course(p_user);
    select s.* into v_row from public.coach_sessions s
      join public.coach_plan_days d on d.plan_id = s.plan_id and d.day = s.plan_day and d.completed_at is null
     where s.user_id = p_user and s.kind = 'plan' and s.payload is not null and s.completed_at is null
       and s.local_date = v_today and s.language_code = c.target and s.source_language = c.source
     order by s.created_at desc limit 1;
  end if;
  if v_row.session_id is null then
    return null;
  end if;
  update public.coach_sessions set delivered_at = now() where session_id = v_row.session_id;
  return jsonb_build_object('session_id', v_row.session_id, 'payload', v_row.payload);
end;
$$;

-- Entrega el día del plan. Gasta una gratis al entregar (sin importar cuántos ejercicios tenga) y una sola
-- vez por día del plan; un diagnóstico sin nada que practicar no gasta. Reintentar, u otro teléfono el
-- mismo día, recibe la misma sesión.
create or replace function public.coach_start_plan_day(
  p_user uuid, p_session_id uuid, p_plan uuid, p_day integer, p_tz text, p_diagnostic integer, p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_today date := (now() at time zone public.coach_time_zone(p_user, p_tz))::date;
  v_plus boolean := public.has_plus(p_user);
  v_plan public.coach_plans;
  v_day public.coach_plan_days;
  v_base date;
  v_done integer;
  v_open jsonb;
  v_n integer;
  v_trial boolean := false;
begin
  if p_session_id is null or jsonb_typeof(p_payload -> 'exercises') is distinct from 'array' then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  v_n := jsonb_array_length(p_payload -> 'exercises');
  if v_n > (public.coach_config() ->> 'session_size')::integer then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  -- El mismo candado que las gratis de siempre (también las de 1.0.x).
  perform pg_advisory_xact_lock(hashtextextended('coach_trial:' || p_user::text, 0));
  v_open := public.coach_open_plan_session(p_user, p_session_id, p_tz);
  if v_open is not null then
    return v_open || jsonb_build_object('reused', true);
  end if;

  select * into v_plan from public.coach_plans where id = p_plan and user_id = p_user and completed_at is null;
  select * into v_day from public.coach_plan_days d
   where d.plan_id = p_plan and d.user_id = p_user and d.completed_at is null order by d.day limit 1;
  if v_plan.id is null or v_day.day is distinct from p_day then
    raise exception 'plan_changed' using errcode = '22023';
  end if;
  select count(*) into v_done from public.coach_plan_days d join public.coach_plans p on p.id = d.plan_id
   where d.user_id = p_user and d.completed_on = v_today
     and p.target_language = v_plan.target_language and p.source_language = v_plan.source_language;
  -- Los días de comprobar piden otro día que el del tema que comprueban.
  select max(d.completed_on) into v_base from public.coach_plan_days d
   where d.plan_id = p_plan and d.day = case p_day when 3 then 1 when 5 then 2 when 7 then 6 end;
  if v_done >= 2 or v_base >= v_today then
    raise exception 'plan_wait' using errcode = '22023';
  end if;

  if not v_plus and v_day.charged_at is null and v_n > 0 then
    if (select count(*) from public.coach_sessions where user_id = p_user and trial)
         >= (public.coach_config() ->> 'free_trial_sessions')::integer then
      raise exception 'coach_trial_exhausted' using errcode = '42501';
    end if;
    v_trial := true;
    update public.coach_plan_days set charged_at = now() where plan_id = p_plan and day = p_day;
  end if;

  -- Lo entregado y nunca terminado se borra a los 30 días. La gratis gastada queda contada igual.
  update public.coach_sessions set payload = null
   where user_id = p_user and payload is not null and completed_at is null
     and delivered_at < now() - interval '30 days';

  insert into public.coach_sessions (session_id, user_id, language_code, source_language, unit_ids, trial, kind,
    diagnostic_count, payload, plan_id, plan_day, local_date)
  values (p_session_id, p_user, v_plan.target_language, v_plan.source_language, '{coach-patterns}', v_trial,
    'plan', greatest(0, least(coalesce(p_diagnostic, 0), 20)), p_payload, p_plan, p_day, v_today);
  return jsonb_build_object('session_id', p_session_id, 'payload', p_payload, 'reused', false);
end;
$$;

-- «Antes y ahora»: frases que falló y ya le salen, y los temas de la semana con su último día.
-- Sólo prácticas del Coach.
create or replace function public.coach_week_review(p_user uuid, p_plan uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with plan as (select * from public.coach_plans where id = p_plan and user_id = p_user)
  select jsonb_build_object(
    'phrases', coalesce((
      select jsonb_agg(jsonb_build_object('key', x.item_key, 'given', x.given, 'now', x.expected)) from (
        select i.item_key, i.given, i.expected from plan
          cross join lateral public.coach_units(p_user, plan.target_language, plan.source_language) u
          join public.coach_items i on i.user_id = p_user and i.target_language = plan.target_language
           and i.source_language = plan.source_language and i.item_key = u.item_key
         where u.practiced and u.state >= 1 and u.last_ok_on is not null and u.last_at >= plan.created_at
           and i.given is not null and i.expected is not null and lower(i.given) <> lower(i.expected)
         -- Las frases primero: se nota más el cambio que en una palabra.
         order by position(' ' in i.expected) > 0 desc, u.state desc, i.failed_at desc nulls last limit 5) x), '[]'::jsonb),
    'topics', coalesce((
      select jsonb_agg(jsonb_build_object('key', d.topic_key, 'topic', d.topic, 'state', coalesce(st.state, 0),
               'correct', r.correct, 'total', r.total) order by d.day)
        from plan
        cross join lateral (select distinct on (y.topic_key) y.* from public.coach_plan_days y
                             where y.plan_id = plan.id and y.topic_key is not null order by y.topic_key, y.day) d
        cross join lateral (
          select sum(t.correct) as correct, sum(t.total) as total from public.coach_topic_results t
           where t.user_id = p_user and t.target_language = plan.target_language
             and t.source_language = plan.source_language and t.topic_key = d.topic_key
             and t.practiced_at >= plan.created_at
           group by t.practiced_on order by t.practiced_on desc limit 1) r
        left join public.coach_topic_states(p_user, plan.target_language, plan.source_language) st
          on st.topic_key = d.topic_key), '[]'::jsonb))
$$;

-- Palabras que todavía no vio: las publicadas de las lecciones que le faltan en su unidad actual y, después, en la
-- siguiente; nunca más lejos. En el orden de su camino, desde su nivel (el que manda la app; si no, el guardado, con
-- la regla de courseStartLevel). Afuera: las que ya vio en lecciones, las que el Coach ya le presentó y las que ya
-- son un error suyo, también si son la misma palabra con otro id.
create or replace function public.coach_new_words(p_user uuid, p_target text, p_level text, p_limit integer)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with course as materialized (
    select public.user_course_for(p_user, p_target) as code
  ), start as materialized (
    select coalesce(p_level,
      (select uc.start_level from public.user_courses uc where uc.user_id = p_user and uc.course_code = course.code),
      (select p.start_level from public.profiles p where p.id = p_user and p.active_course_code = course.code),
      'A1') as level from course
  ), units as materialized (
    select o.unit_id, o.level, o.ord from public.curriculum_unit_order(p_user) o
      join public.curriculum_units u on u.id = o.unit_id
      join course on course.code = u.course_code
  ), path as materialized (
    select unit_id, row_number() over (order by units.level, ord, unit_id) as n from units, start
     -- Un nivel que este curso no tiene: desde el principio, como el camino de la app.
     where units.level >= start.level or not exists (select 1 from units x where x.level = start.level)
  ), lessons as materialized (
    select l.id, path.n, l.position,
           exists (select 1 from public.user_lesson_progress p
                    where p.user_id = p_user and p.lesson_id = l.id and p.times_completed > 0) as done
      from path join public.lessons l on l.unit_id = path.unit_id and l.is_published
  ), here as materialized (
    select min(n) as n from lessons where not done
  ), found as materialized (
    select ew.word_id, l.n, l.position, min(e.position) as at,
           row_number() over (partition by ew.word_id order by l.n, l.position) as nth
      from lessons l join here on l.n in (here.n, here.n + 1)
      join public.exercises e on e.lesson_id = l.id and e.is_published
      join public.exercise_words ew on ew.exercise_id = e.id
     where not l.done
     group by ew.word_id, l.n, l.position
  ), known as materialized (
    select lower(w.text) as text from public.user_word_progress p join public.words w on w.id = p.word_id
     where p.user_id = p_user and p.seen_count > 0 and w.language_code = p_target
    union
    select lower(i.prompt) from public.coach_items i
     where i.user_id = p_user and i.target_language = p_target and i.unit_key like 'word:%' and i.prompt is not null
  ), fresh as (
    select w.*, f.n, f.position as lesson, f.at,
           row_number() over (partition by lower(w.text) order by f.n, f.position, f.at, w.id) as twin
      from found f join public.words w on w.id = f.word_id and w.is_published and w.language_code = p_target
     where f.nth = 1 and btrim(coalesce(w.example_en, '')) <> ''
       and not exists (select 1 from known k where k.text = lower(w.text))
       and not exists (select 1 from public.coach_items i
                        where i.user_id = p_user and i.target_language = p_target
                          and (i.unit_key = 'word:' || w.id or w.id = any (i.word_ids)))
       and not exists (select 1 from public.exercise_words ew join public.exercises e on e.id = ew.exercise_id
                         join public.user_lesson_progress p on p.lesson_id = e.lesson_id
                        where ew.word_id = w.id and p.user_id = p_user and p.times_completed > 0)
  )
  select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'text', x.text, 'translation_es', x.translation_es,
           'emoji', x.emoji, 'ipa', x.ipa, 'romanization', x.romanization, 'example_en', x.example_en,
           'example_es', x.example_es) order by x.n, x.lesson, x.at, x.id), '[]'::jsonb)
    from (select * from fresh where twin = 1 order by n, lesson, at, id limit p_limit) x
$$;

-- ---------- 7. lo que lee la app ----------
-- Marca vista la presentación de sus errores: la primera («Miré tus 33 errores») y las de errores nuevos.
create or replace function public.coach_intro_seen(p_plan uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.coach_plans set intro_seen_at = now()
   where id = p_plan and user_id = (select auth.uid())
$$;

-- Todos sus errores del curso, con su estado.
create or replace function public.coach_errors()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  c record;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into c from public.coach_course(uid);
  return jsonb_build_object(
    'counts', public.coach_counts(uid, c.target, c.source),
    'items', coalesce((
      select jsonb_agg(x.j order by x.state, x.at desc nulls last) from (
        select u.state, u.last_at as at,
               public.coach_item_json(i, u.state) as j
          from public.coach_units(uid, c.target, c.source) u
          join public.coach_items i on i.user_id = uid and i.target_language = c.target
           and i.source_language = c.source and i.item_key = u.item_key
        union all
        select lw.state, lw.last_at, jsonb_build_object('key', 'word:' || w.id, 'state', lw.state, 'origin', 'word',
                 'kind', 'word', 'expected', w.translation_es, 'prompt', w.text, 'fails', lw.fails,
                 'failed_at', lw.last_at)
          from public.coach_loose_words(uid, c.target, c.source) lw join public.words w on w.id = lw.word_id
         order by 1, 2 desc nulls last limit 200) x), '[]'::jsonb));
end;
$$;

-- Un tema: su estado, dónde lo falló y cómo le va cada día.
create or replace function public.coach_topic_detail(p_topic_key text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  c record;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into c from public.coach_course(uid);
  return jsonb_build_object(
    'state', coalesce((select t.state from public.coach_topic_states(uid, c.target, c.source) t
                        where t.topic_key = p_topic_key), 0),
    'items', coalesce((
      select jsonb_agg(x.j order by x.failed_at desc) from (
        select i.failed_at, public.coach_item_json(i, u.state) as j
          from public.coach_units(uid, c.target, c.source) u
          join public.coach_items i on i.user_id = uid and i.target_language = c.target
           and i.source_language = c.source and i.item_key = u.item_key
         where i.topic_key = p_topic_key and i.failed_at is not null
         order by i.failed_at desc limit 20) x), '[]'::jsonb),
    'days', coalesce((
      select jsonb_agg(jsonb_build_object('on', d.practiced_on, 'correct', d.correct, 'total', d.total)
                       order by d.practiced_on desc) from (
        select r.practiced_on, sum(r.correct) as correct, sum(r.total) as total
          from public.coach_topic_results r
         where r.user_id = uid and r.target_language = c.target and r.source_language = c.source
           and r.topic_key = p_topic_key
         group by r.practiced_on order by r.practiced_on desc limit 14) d), '[]'::jsonb));
end;
$$;

-- ---------- 8. terminar ----------
-- Igual que en 20270420120000, y además: guarda cada frase con su ejercicio (coach_items), marca el día
-- del plan una sola vez y devuelve los números de antes y de ahora. p_results suma `given`: lo primero que
-- puso mal, para «Antes y ahora».
--   kind 'fix' (arreglar un error al terminar una Ranked): guarda el resultado, sin día ni racha.
create or replace function public.coach_finish_session(
  p_session_id uuid, p_results jsonb, p_finished_at timestamptz, p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  s public.coach_sessions;
  v_at timestamptz;
  v_day date;
  v_answered integer;
  v_right integer;
  v_counts boolean;
  v_new boolean := false;
  v_marked boolean := false;
  v_before text[];
  v_before_counts jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if jsonb_typeof(p_results) is distinct from 'array' or jsonb_array_length(p_results) > 40 then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  select * into s from public.coach_sessions where session_id = p_session_id and user_id = uid for update;
  if not found then
    return jsonb_build_object('saved', false);
  end if;
  if s.completed_at is not null then
    return jsonb_build_object('saved', true, 'duplicate', true);
  end if;
  -- Quedó sin terminar más de 30 días: ya no hay con qué guardar el resultado.
  if s.payload is null and s.kind in ('patterns', 'ranked', 'plan', 'fix') then
    return jsonb_build_object('saved', false);
  end if;

  v_at := case
    when p_finished_at is null or p_finished_at >= now() - interval '10 minutes' then now()
    else least(greatest(p_finished_at, s.created_at), s.delivered_at + interval '3 hours', now()) end;

  v_day := (v_at at time zone public.coach_time_zone(uid, p_time_zone))::date;

  if s.source_language is not null then
    v_before_counts := public.coach_counts(uid, s.language_code, s.source_language);
    select coalesce(array_agg(u.unit_key), '{}') into v_before
      from public.coach_units(uid, s.language_code, s.source_language) u where u.state = 2;
  end if;

  with answers as (
    select r ->> 'id' as id, bool_or(r -> 'first' = 'true'::jsonb) as first,
           bool_or(r -> 'solved' = 'true'::jsonb) as solved, max(left(r ->> 'given', 300)) as given
      from jsonb_array_elements(p_results) r
     where exists (select 1 from jsonb_array_elements(s.payload -> 'exercises') e
                   where e ->> 'id' = r ->> 'id')
     group by 1
  ), topics as (
    insert into public.coach_topic_results (session_id, user_id, target_language, source_language,
      topic_key, topic, correct, total, practiced_at, practiced_on)
    select s.session_id, uid, s.language_code, s.source_language, s.payload -> 'topicOf' ->> a.id,
           coalesce(s.payload -> 'topics' -> (s.payload -> 'topicOf' ->> a.id), '{}'::jsonb),
           count(*) filter (where a.first), count(*), v_at, v_day
      from answers a
     where s.payload -> 'topicOf' ->> a.id is not null
     group by s.payload -> 'topicOf' ->> a.id
    on conflict do nothing
  ), items as (
    insert into public.coach_item_results (session_id, exercise_id, user_id, target_language,
      source_language, item_key, topic_key, origin, first_try_correct, practiced_at, practiced_on)
    select s.session_id, a.id, uid, s.language_code, s.source_language,
           s.payload -> 'items' -> a.id ->> 'key',
           -- Una palabra de repaso no es de ningún tema.
           coalesce(s.payload -> 'topicOf' ->> a.id, 'word'),
           case s.payload -> 'items' -> a.id ->> 'origin' when 'word' then 'lesson'
             else s.payload -> 'items' -> a.id ->> 'origin' end, a.first, v_at, v_day
      from answers a
     where s.payload -> 'items' -> a.id is not null
    on conflict do nothing
  ), kept as (
    insert into public.coach_items as t (user_id, target_language, source_language, item_key, unit_key, origin,
      topic_key, topic, exercise, kind, prompt, given, expected, word_ids, lesson_id, lesson_title, battle_id,
      opponent, failed_at, fails)
    select distinct on (i.j ->> 'key') uid, s.language_code, s.source_language, i.j ->> 'key',
           coalesce(i.j ->> 'unit', i.j ->> 'key'), i.j ->> 'origin', s.payload -> 'topicOf' ->> a.id,
           s.payload -> 'topics' -> (s.payload -> 'topicOf' ->> a.id), e, e ->> 'type', i.j ->> 'prompt',
           coalesce(i.j ->> 'given', a.given), coalesce(i.j ->> 'expected', e ->> 'answer'),
           coalesce((select array_agg(w) from jsonb_array_elements_text(
             case when jsonb_typeof(i.j -> 'word_ids') = 'array' then i.j -> 'word_ids' else '[]' end) w), '{}'),
           i.j ->> 'lesson_id', i.j ->> 'lesson_title', (i.j ->> 'battle_id')::uuid, i.j ->> 'opponent',
           -- Una palabra nueva es un error suyo recién cuando la falla: sin fecha, el plan no la trae.
           case when i.j -> 'new' = 'true'::jsonb and not a.first then v_at
             else (i.j ->> 'failed_at')::timestamptz end,
           case when i.j -> 'new' = 'true'::jsonb and not a.first then 1
             else coalesce((i.j ->> 'fails')::integer, 0) end
      from answers a
      cross join lateral (select s.payload -> 'items' -> a.id as j) i
      join lateral jsonb_array_elements(s.payload -> 'exercises') e on e ->> 'id' = a.id
     where i.j ->> 'key' is not null
    on conflict (user_id, target_language, source_language, item_key) do update set
      exercise = excluded.exercise, topic_key = coalesce(t.topic_key, excluded.topic_key),
      topic = coalesce(t.topic, excluded.topic), given = coalesce(t.given, excluded.given),
      expected = coalesce(t.expected, excluded.expected)
  ), trained as (
    -- Con sus repeticiones: el mismo ítem fallado en otras partidas.
    update public.battle_mistakes m set trained_at = now()
     where m.user_id = uid and m.language_code = s.language_code and m.trained_at is null
       and exists (select 1 from answers a
                     join public.battle_mistakes o
                       on o.id = (s.payload -> 'rankedOf' ->> a.id)::bigint and o.user_id = uid
                    where a.solved and o.kind = m.kind and o.item_id = m.item_id)
  )
  select count(*), count(*) filter (where first) into v_answered, v_right from answers;

  update public.coach_sessions set completed_at = v_at, payload = null where session_id = s.session_id;

  -- El día se marca una vez: una sesión vieja que llega tarde guarda sus resultados y nada más.
  if s.kind = 'plan' and v_answered + s.diagnostic_count > 0 then
    update public.coach_plan_days d set completed_at = v_at, completed_on = v_day, session_id = s.session_id,
           correct = v_right, total = v_answered,
           -- Un día sin tema queda con el que más practicó.
           topic_key = coalesce(d.topic_key, x.topic_key), topic = coalesce(d.topic, x.topic)
      from (select 1) one
      left join lateral (
        select r.topic_key, r.topic from public.coach_topic_results r
         where r.session_id = s.session_id and r.topic ? 'pattern'
         order by r.total - r.correct desc, r.total desc, r.topic_key limit 1) x on true
     where d.plan_id = s.plan_id and d.day = s.plan_day and d.completed_at is null;
    v_marked := found;
    if v_marked and s.plan_day = 7 then
      update public.coach_plans set completed_at = v_at where id = s.plan_id and completed_at is null;
    end if;
  end if;

  v_counts := s.kind <> 'fix'
    and v_answered + s.diagnostic_count >= (public.coach_config() ->> 'streak_min')::integer;
  if v_counts then
    insert into public.user_daily_activity (user_id, activity_date) values (uid, v_day)
    on conflict (user_id, activity_date) do nothing;
    v_new := found;
  end if;
  return jsonb_build_object('saved', true, 'duplicate', false,
    'activity_date', case when v_counts then v_day end, 'new_day', v_new, 'plan_day_done', v_marked,
    'counts_before', v_before_counts,
    'counts', case when s.source_language is not null
      then public.coach_counts(uid, s.language_code, s.source_language) end,
    'mastered', coalesce((
      select jsonb_agg(u.item_key) from public.coach_units(uid, s.language_code, s.source_language) u
       where u.state = 2 and not u.unit_key = any (v_before)), '[]'::jsonb));
end;
$$;

-- El historial del Coach de siempre no muestra los arreglos sueltos. Resto IDÉNTICO.
create or replace function public.get_coach_status()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_limit integer := (public.coach_config() ->> 'free_trial_sessions')::integer;
  v_used integer;
begin
  if v_user is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select count(*) into v_used from public.coach_sessions where user_id = v_user and trial;
  return jsonb_build_object(
    'plus', public.has_plus(v_user),
    'trial_limit', v_limit,
    'trial_used', v_used,
    'trial_remaining', greatest(0, v_limit - v_used),
    'sessions', coalesce((
      select jsonb_agg(jsonb_build_object(
               'session_id', c.session_id, 'language_code', c.language_code, 'unit_ids', to_jsonb(c.unit_ids),
               'trial', c.trial, 'created_at', c.created_at,
               'completed_at', l.completed_at, 'correct', l.first_try_correct, 'total', l.first_try_total)
             order by c.created_at desc)
      from (select * from public.coach_sessions where user_id = v_user and kind <> 'fix'
             order by created_at desc limit 20) c
      left join public.learning_sessions l on l.id = c.session_id and l.user_id = v_user), '[]'::jsonb));
end;
$$;

-- ---------- 9. permisos ----------
do $$
declare
  f regprocedure;
begin
  foreach f in array array[
    'public.coach_plan_enabled(uuid)', 'public.coach_units(uuid, text, text)',
    'public.coach_loose_words(uuid, text, text)', 'public.coach_counts(uuid, text, text)',
    'public.coach_topic_states(uuid, text, text)',
    'public.coach_item_json(public.coach_items, smallint)', 'public.coach_course(uuid)',
    'public.coach_unsynced_errors(uuid, text, integer)', 'public.coach_sentence_orders(text)',
    'public.coach_valid_mistakes(uuid, text)', 'public.coach_save_items(uuid, text, bigint, jsonb, text)', 'public.coach_time_zone(uuid, text)',
    'public.coach_plan_context(uuid, text, boolean)', 'public.coach_bare_word(text)', 'public.coach_pair_phrases(text, text, text[])', 'public.coach_save_plan(uuid, integer, jsonb, jsonb)',
    'public.coach_new_words(uuid, text, text, integer)',
    'public.coach_open_plan_session(uuid, uuid, text)', 'public.coach_week_review(uuid, uuid)',
    'public.coach_start_plan_day(uuid, uuid, uuid, integer, text, integer, jsonb)']::regprocedure[]
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end loop;
  foreach f in array array[
    'public.coach_intro_seen(uuid)', 'public.coach_errors()', 'public.coach_topic_detail(text)',
    'public.coach_finish_session(uuid, jsonb, timestamptz, text)', 'public.get_coach_status()']::regprocedure[]
  loop
    execute format('revoke all on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
end $$;
