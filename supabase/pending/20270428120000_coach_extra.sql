-- =====================================================================
-- «Seguir entrenando»: con Plus, sesiones sueltas del Coach después del día de hoy, sin límite.
--
-- ESTADO: PREPARADA, NO APLICADA. Va última, después de 20270427120000_coach_chest. Rollback:
-- supabase/rollback/20270428120000_coach_extra.down.sql.
--
--   * Tipo de sesión 'extra': la arma coach-patterns (shared/coachPlanService.ts) y la guarda
--     coach_start_extra, que comprueba Plus y que el día de hoy esté hecho. No marca ningún día del plan.
--   * Primero sus errores; si sobra lugar, palabras nuevas de su unidad (coach_new_words). Aprenderlas acá no toca la
--     lección: ni learning_sessions, ni user_lesson_progress, ni user_word_progress.
--   * coach_finish_session: 'extra' se suma a los tipos que sin contenido no se guardan, y una palabra nueva
--     fallada entra a sus errores (failed_at). Resto IDÉNTICO.
--   * get_coach_status: 'extra' queda afuera, como 'fix'. Resto IDÉNTICO.
--   * +10 XP por sesión, las 3 primeras de cada fecha entre todos los cursos: fuente
--     'coach_extra'. Va en 'coach_days', aparte: 1.0.x no la conoce. Los valores, en xp_config() y
--     shared/xp.ts. A quien no hizo ninguna, sync_xp le contesta lo mismo que con 20270425120000.
-- =====================================================================
alter table public.coach_sessions drop constraint if exists coach_sessions_kind_check;
alter table public.coach_sessions add constraint coach_sessions_kind_check
  check (kind in ('units', 'patterns', 'ranked', 'plan', 'fix', 'extra'));

-- ---------- 1. armarla (service_role) ----------
-- La que quedó abierta hoy, o la del mismo id. Otra cosa con ese id no es una sesión extra.
create or replace function public.coach_open_extra(p_user uuid, p_session_id uuid, p_tz text)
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
    if v_row.user_id <> p_user or v_row.kind <> 'extra' then
      raise exception 'session_conflict' using errcode = '23505';
    end if;
    if v_row.payload is null then
      raise exception 'session_closed' using errcode = '22023';
    end if;
  else
    select * into c from public.coach_course(p_user);
    select s.* into v_row from public.coach_sessions s
     where s.user_id = p_user and s.kind = 'extra' and s.payload is not null and s.completed_at is null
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

-- Lo mismo que coach_plan_context, con sus errores SIN lo que ya practicó hoy: así el tope de 120 no se llena
-- con lo que acaba de hacer. 'practiced': esas unidades, para no repetir tampoco una palabra suelta.
create or replace function public.coach_extra_context(p_user uuid, p_tz text, p_level text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  c record;
  v_plus boolean := public.has_plus(p_user);
  v_tz text := public.coach_time_zone(p_user, p_tz);
  v_today date := (now() at time zone v_tz)::date;
  v_done text[];
begin
  select * into c from public.coach_course(p_user);
  select coalesce(array_agg(distinct coalesce(i.unit_key, r.item_key)), '{}') into v_done
    from public.coach_item_results r
    left join public.coach_items i on i.user_id = p_user and i.target_language = r.target_language
     and i.source_language = r.source_language and i.item_key = r.item_key
   where r.user_id = p_user and r.target_language = c.target and r.source_language = c.source
     and r.practiced_on = v_today;
  return public.coach_plan_context(p_user, p_tz, true) || jsonb_build_object(
    'practiced', to_jsonb(v_done),
    'new_words', public.coach_new_words(p_user, c.target, p_level, 20),
    'items', coalesce((
      select jsonb_agg(x.j order by x.state, x.last_at desc) from (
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
                 'accepted', case when i.kind = 'sentence' then to_jsonb(public.coach_sentence_orders(substr(i.item_key, 10))) end,
                 'mistake_id', case when i.origin = 'ranked' then (
                   select max(m.id) from public.battle_mistakes m
                    where m.user_id = p_user and m.battle_id = i.battle_id and m.kind || ':' || m.item_id = i.item_key) end,
                 'visible', public.coach_item_visible(p_user, v_plus, i),
                 -- La arregló al terminar una Ranked.
                 'fixed', exists (select 1 from public.coach_item_results r
                                    join public.coach_sessions s on s.session_id = r.session_id and s.kind = 'fix'
                                   where r.user_id = p_user and r.item_key = i.item_key)) as j, u.last_at, u.state
          from public.coach_units(p_user, c.target, c.source) u
          join public.coach_items i on i.user_id = p_user and i.target_language = c.target
           and i.source_language = c.source and i.item_key = u.item_key
         where u.state < 2 and not u.unit_key = any (v_done) and u.last_ok_on is distinct from v_today
         order by u.state, u.last_at desc limit 120) x), '[]'::jsonb));
end;
$$;

-- Entrega la sesión. Sin Plus, o sin el día de hoy hecho, no hay (tampoco llamando directo). Una ya empezada se
-- puede retomar aunque Plus venza en el medio. Reintentar, u otro teléfono, recibe la misma.
create or replace function public.coach_start_extra(p_user uuid, p_session_id uuid, p_tz text, p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_today date := (now() at time zone public.coach_time_zone(p_user, p_tz))::date;
  c record;
  v_open jsonb;
begin
  if p_session_id is null or jsonb_typeof(p_payload -> 'exercises') is distinct from 'array'
     or jsonb_array_length(p_payload -> 'exercises') not between 1 and 10 then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('coach_trial:' || p_user::text, 0));
  v_open := public.coach_open_extra(p_user, p_session_id, p_tz);
  if v_open is not null then
    return v_open || jsonb_build_object('reused', true);
  end if;
  if not public.coach_plan_enabled(p_user) then
    raise exception 'plan_off' using errcode = '22023';
  end if;
  if not public.has_plus(p_user) then
    raise exception 'plus_only' using errcode = '42501';
  end if;
  select * into c from public.coach_course(p_user);
  if not exists (select 1 from public.coach_plan_days d join public.coach_plans p on p.id = d.plan_id
                  where d.user_id = p_user and d.completed_on = v_today
                    and p.target_language = c.target and p.source_language = c.source) then
    raise exception 'plan_pending' using errcode = '22023';
  end if;
  insert into public.coach_sessions (session_id, user_id, language_code, source_language, unit_ids, trial, kind,
    payload, local_date)
  values (p_session_id, p_user, c.target, c.source, '{coach-patterns}', false, 'extra', p_payload, v_today);
  return jsonb_build_object('session_id', p_session_id, 'payload', p_payload, 'reused', false);
end;
$$;

do $$
declare
  f regprocedure;
begin
  foreach f in array array['public.coach_open_extra(uuid, uuid, text)', 'public.coach_extra_context(uuid, text, text)',
    'public.coach_new_words(uuid, text, text, integer)',
    'public.coach_start_extra(uuid, uuid, text, jsonb)']::regprocedure[]
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end loop;
end $$;

-- ---------- 2. terminarla ----------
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
  if s.payload is null and s.kind in ('patterns', 'ranked', 'plan', 'fix', 'extra') then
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
      from (select * from public.coach_sessions where user_id = v_user and kind not in ('fix', 'extra')
             order by created_at desc limit 20) c
      left join public.learning_sessions l on l.id = c.session_id and l.user_id = v_user), '[]'::jsonb));
end;
$$;

-- ---------- 3. XP ----------
alter table public.xp_events drop constraint xp_events_source_check;
alter table public.xp_events add constraint xp_events_source_check check (source in
  ('lesson_first', 'lesson_repeat', 'review', 'ranked_win', 'ranked_loss', 'daily_challenge', 'coach_day', 'coach_extra'));
-- Las que haya guardado su vuelta atrás.
update public.xp_events set source = 'coach_extra', ref = substr(ref, 13)
 where source = 'daily_challenge' and ref like 'coach\_extra:%';

create or replace function public.xp_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'amounts', jsonb_build_object(
      'lesson_first', 20, 'lesson_repeat', 5, 'review', 10,
      'ranked_win', 30, 'ranked_loss', 10, 'daily_challenge', 40, 'coach_day', 20, 'coach_extra', 10),
    'dailyCaps', jsonb_build_object('lesson_repeat', 10, 'review', 5, 'ranked', 10, 'coach_day', 2, 'coach_extra', 3),
    'lookbackDays', 7,
    'curve', jsonb_build_object('base', 50, 'factor', 9, 'exponent', 1.2),
    'maxLevel', 500,
    'levelRewards', jsonb_build_array());
$$;

create or replace function public.sync_xp()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  cfg jsonb := public.xp_config();
  amounts jsonb := cfg -> 'amounts';
  caps jsonb := cfg -> 'dailyCaps';
  state public.player_xp;
  since timestamptz;
  started timestamptz := now();
  e record;
  got integer;
  granted jsonb := '[]'::jsonb;
  granted_total integer := 0;
  new_total integer;
  coach jsonb := '[]'::jsonb;
  progress jsonb;
  ranked_group text[] := array['ranked_win', 'ranked_loss'];
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  insert into public.player_xp (user_id) values (uid) on conflict do nothing;
  -- El bloqueo serializa sincronizaciones simultáneas del mismo usuario (topes diarios exactos).
  select * into state from public.player_xp where user_id = uid for update;
  since := case when state.initialized and state.synced_at is not null
    then state.synced_at - make_interval(days => (cfg ->> 'lookbackDays')::int)
    else '-infinity'::timestamptz end;

  for e in
    with candidates as (
      -- lecciones: la primera sesión de cada lección da lesson_first; las demás, lesson_repeat
      select s.completed_at as at,
        case when exists (
          select 1 from public.learning_sessions o
          where o.user_id = uid and o.kind = 'lesson' and o.lesson_id = s.lesson_id
            and (o.completed_at, o.id) < (s.completed_at, s.id))
        then 'lesson_repeat' else 'lesson_first' end as source,
        s.id::text as session_ref, s.lesson_id as lesson_ref, s.local_date as day
      from public.learning_sessions s
      where s.user_id = uid and s.kind = 'lesson' and s.completed_at >= since
      union all
      select s.completed_at, 'review', s.id::text, null, s.local_date
      from public.learning_sessions s
      where s.user_id = uid and s.kind = 'review' and s.completed_at >= since
      union all
      -- ranked terminadas: ganar (también por abandono del rival) o perder/empatar jugando hasta el
      -- final; quien abandona no gana XP
      select b.ended_at,
        case when bp.result = 'win' then 'ranked_win' else 'ranked_loss' end,
        b.id::text, null, (b.ended_at at time zone 'UTC')::date
      from public.battle_players bp
      join public.battles b on b.id = bp.battle_id
      where bp.user_id = uid and b.is_ranked and b.status in ('completed', 'forfeited')
        and b.ended_at is not null and b.ended_at >= since
        and bp.result is not null
        and (bp.result = 'win' or not bp.forfeited)
      union all
      -- desafío diario: las 3 misiones del día completas (cofre abierto)
      select r.claimed_at, 'daily_challenge', r.mission_date::text, null, r.mission_date
      from public.user_mission_rewards r
      where r.user_id = uid and r.claimed_at >= since
      union all
      -- un día del plan del Coach terminado, con la fecha en que lo hizo
      select d.completed_at, 'coach_day', d.plan_id::text || ':' || d.day, null, d.completed_on
      from public.coach_plan_days d
      where d.user_id = uid and d.completed_at >= since
      union all
      -- «Seguir entrenando»: en la fecha en que la hizo. Puede ser corta: trae lo que le queda.
      select s.completed_at, 'coach_extra', s.session_id::text, null, r.practiced_on
      from public.coach_sessions s
      cross join lateral (
        select max(i.practiced_on) as practiced_on from public.coach_item_results i
        where i.session_id = s.session_id) r
      where s.user_id = uid and r.practiced_on is not null and s.kind = 'extra' and s.completed_at >= since
    )
    select * from candidates order by at, session_ref
  loop
    got := case e.source
      when 'lesson_first' then public.xp_grant(uid, e.source, e.lesson_ref, e.day,
        (amounts ->> e.source)::int, null, null)
      when 'lesson_repeat' then public.xp_grant(uid, e.source, e.session_ref, e.day,
        (amounts ->> e.source)::int, (caps ->> 'lesson_repeat')::int, array['lesson_repeat'])
      when 'review' then public.xp_grant(uid, e.source, e.session_ref, e.day,
        (amounts ->> e.source)::int, (caps ->> 'review')::int, array['review'])
      when 'daily_challenge' then public.xp_grant(uid, e.source, e.session_ref, e.day,
        (amounts ->> e.source)::int, null, null)
      -- El tope es por fecha y entre todos los cursos: cambiar de idioma no suma más.
      when 'coach_day' then public.xp_grant(uid, e.source, e.session_ref, e.day,
        (amounts ->> e.source)::int, (caps ->> 'coach_day')::int, array['coach_day'])
      when 'coach_extra' then public.xp_grant(uid, e.source, e.session_ref, e.day,
        (amounts ->> e.source)::int, (caps ->> 'coach_extra')::int, array['coach_extra'])
      else public.xp_grant(uid, e.source, e.session_ref, e.day,
        (amounts ->> e.source)::int, (caps ->> 'ranked')::int, ranked_group)
    end;
    if got > 0 then
      granted_total := granted_total + got;
      -- La respuesta lleva el detalle sólo de lo reciente (la primera vez puede ser mucho).
      if e.source in ('coach_day', 'coach_extra') then
        coach := coach || jsonb_build_object('source', e.source, 'ref', e.session_ref, 'amount', got);
      elsif state.initialized and jsonb_array_length(granted) < 20 then
        granted := granted || jsonb_build_object(
          'source', e.source,
          'ref', case when e.source = 'lesson_first' then e.lesson_ref else e.session_ref end,
          'amount', got);
      end if;
    end if;
  end loop;

  -- El total sale del registro (no se acumula a mano: no puede desviarse).
  select coalesce(sum(amount), 0)::int into new_total from public.xp_events where user_id = uid;
  progress := public.xp_progress(new_total);

  if (progress ->> 'level')::int > state.level then
    insert into public.player_level_ups (user_id, level)
    select uid, g from generate_series(state.level + 1, (progress ->> 'level')::int) g
    on conflict do nothing;
  end if;

  update public.player_xp set
    total_xp = new_total,
    level = (progress ->> 'level')::int,
    initialized = true,
    synced_at = started,
    updated_at = now()
  where user_id = uid;

  return progress || jsonb_build_object(
    'level_before', state.level,
    'initial', not state.initialized,
    'granted', granted,
    'granted_total', granted_total)
    -- Aparte de 'granted': las versiones 1.0.x no conocen esta fuente y la anunciarían sin nombre.
    || case when state.initialized and jsonb_array_length(coach) > 0
      then jsonb_build_object('coach_days', coach) else '{}'::jsonb end;
end;
$$;
