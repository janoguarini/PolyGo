-- Deshace 20270420120000_coach_results. Antes, volver a la versión anterior de la Edge Function
-- coach-patterns (la nueva llama a funciones que acá se borran).
-- Se pierden: resultados por tema y por ejercicio, temas de los errores de Ranked y el contenido de sesiones sin terminar.
-- Se conservan: las sesiones, las pruebas gastadas, las horas de cierre, los errores y los días de racha.

-- Definiciones anteriores, tal cual.
create or replace function public.coach_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object('free_trial_sessions', 2, 'session_size', 12, 'max_areas', 3)
$$;

create or replace function public.learning_start_focus_review(
  p_user uuid, p_session_id uuid, p_lang text, p_tz text, p_plan jsonb, p_orders jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_n integer;
  v_bad integer;
  v_cand jsonb;
  v_tz text := public.safe_time_zone(p_tz);
  v_focus jsonb := p_plan -> 'focus';
  v_kind text;
  v_unit text;
  v_units text[];
  v_source text;
begin
  if p_user is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if p_session_id is null or jsonb_typeof(p_plan) is distinct from 'object'
     or jsonb_typeof(p_plan -> 'items') is distinct from 'array' or jsonb_typeof(p_orders) is distinct from 'object'
     or jsonb_typeof(v_focus) is distinct from 'object' then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  v_kind := v_focus ->> 'kind';
  v_unit := v_focus ->> 'unit_id';
  -- coach: 1 a 3 unidades distintas.
  if v_kind = 'coach' then
    if jsonb_typeof(v_focus -> 'unit_ids') is distinct from 'array' then
      raise exception 'invalid_request' using errcode = '22023';
    end if;
    select array_agg(u) into v_units from jsonb_array_elements_text(v_focus -> 'unit_ids') u;
    if v_units is null or cardinality(v_units) not between 1 and 3
       or (select count(distinct u) from unnest(v_units) u) <> cardinality(v_units) then
      raise exception 'invalid_request' using errcode = '22023';
    end if;
  end if;
  if v_kind is null or v_kind not in ('smart', 'topic', 'coach') or (v_kind = 'topic' and v_unit is null) then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('learning_session:' || p_session_id::text, 0));
  if exists (select 1 from public.learning_sessions where id = p_session_id) then
    raise exception 'session_closed' using errcode = '22023';
  end if;
  if exists (select 1 from public.exercise_presentations where session_id = p_session_id and user_id <> p_user)
     or exists (select 1 from public.srs_session_plans where session_id = p_session_id and user_id <> p_user) then
    raise exception 'session_conflict' using errcode = '23505';
  end if;
  select source into v_source from public.srs_session_plans where session_id = p_session_id;
  if found then
    if v_source <> 'focus_review' then
      raise exception 'session_conflict' using errcode = '23505';
    end if;
    return jsonb_build_object('session_id', p_session_id, 'duplicate', true,
      'plan', (select items from public.srs_session_plans where session_id = p_session_id),
      'presentations', public.learning_presentations_public(p_user, p_session_id));
  end if;
  -- El beneficio lo decide el servidor, nunca la app (mismas reglas comerciales de siempre).
  -- coach: Plus o una sesión de prueba; se descuenta acá y se revierte si la sesión no llega a crearse.
  if v_kind = 'coach' then
    perform public.coach_claim_session(p_user, p_session_id, p_lang, v_units);
  elsif not public.has_plus(p_user) then
    raise exception 'plus_required' using errcode = '42501';
  end if;
  v_n := jsonb_array_length(p_plan -> 'items');
  if v_n = 0 then
    raise exception 'nothing_to_review' using errcode = 'P0002';
  end if;
  if v_n > 15 or (v_kind = 'coach' and v_n > (public.coach_config() ->> 'session_size')::integer) then
    raise exception 'invalid_plan' using errcode = '22023';
  end if;
  select coalesce(jsonb_agg(to_jsonb(r)), '[]') into v_cand
  from public.review_item_candidates(p_lang) r
  where r.dimension = 'vocabulary'
    and r.item_id in (select x ->> 'item_id' from jsonb_array_elements(p_plan -> 'items') x)
    and public.review_item_known(p_user, r.item_id, 'v1');
  select count(*) into v_bad
  from jsonb_array_elements(p_plan -> 'items') with ordinality as t(x, ord)
  where (x ->> 'position')::integer is distinct from ord::integer
     or not exists (select 1 from jsonb_array_elements(v_cand) r
                    where r ->> 'item_id' = x ->> 'item_id' and r ->> 'concept_id' = x ->> 'concept_id'
                      and r ->> 'dimension' = x ->> 'dimension' and r ->> 'rung' = x ->> 'rung')
     or not exists (select 1 from public.concepts c
                    join public.user_word_progress p on p.word_id = c.word_id and p.user_id = p_user and p.seen_count > 0
                    join public.words w on w.id = c.word_id and w.language_code = p_lang
                    where c.id = x ->> 'concept_id'
                      and (v_kind = 'smart' or (v_kind = 'topic' and w.unit_id = v_unit)
                           or (v_kind = 'coach' and w.unit_id = any (v_units))))
     or (v_kind = 'smart' and coalesce(x ->> 'reason', '') not in ('due', 'frequent_mistakes', 'difficult', 'due_soon'))
     or (v_kind = 'topic' and x ->> 'reason' is distinct from 'topic')
     or (v_kind = 'coach' and x ->> 'reason' is distinct from 'coach');
  if v_bad > 0
     or (select count(distinct x ->> 'concept_id') from jsonb_array_elements(p_plan -> 'items') x) <> v_n
     or (select count(distinct x ->> 'item_id') from jsonb_array_elements(p_plan -> 'items') x) <> v_n
     or (select count(*) from (select distinct x ->> 'item_id' as item_id, ic.concept_id
                               from jsonb_array_elements(p_plan -> 'items') x
                               join public.item_concepts ic on ic.item_id = x ->> 'item_id' and ic.role = 'target') t)
        <> (select count(distinct ic.concept_id) from jsonb_array_elements(p_plan -> 'items') x
            join public.item_concepts ic on ic.item_id = x ->> 'item_id' and ic.role = 'target') then
    raise exception 'invalid_plan' using errcode = '22023';
  end if;
  if (select coalesce(array_agg(x ->> 'item_id' order by x ->> 'item_id'), '{}')
      from jsonb_array_elements(p_plan -> 'items') x
      where exists (select 1 from jsonb_array_elements(v_cand) r where r ->> 'item_id' = x ->> 'item_id' and r ->> 'option_set_id' is not null))
     <> (select coalesce(array_agg(k order by k), '{}') from jsonb_object_keys(p_orders) k) then
    raise exception 'invalid_orders' using errcode = '22023';
  end if;

  insert into public.srs_session_plans (session_id, user_id, language_code, source, planner_version, algorithm_version,
    weights_version, budget, items, time_zone, local_date, focus)
  values (p_session_id, p_user, p_lang, 'focus_review', coalesce(p_plan ->> 'planner_version', 'focus-1.0.0'),
    'srs-2.0.0', (select weights_version from public.srs_weights where status = 'active' limit 1),
    coalesce((p_plan ->> 'capacity')::integer, v_n), p_plan -> 'items', v_tz, (now() at time zone v_tz)::date,
    case when v_kind = 'topic' then jsonb_build_object('kind', 'topic', 'unit_id', v_unit)
         when v_kind = 'coach' then jsonb_build_object('kind', 'coach', 'unit_ids', to_jsonb(v_units))
         else jsonb_build_object('kind', 'smart') end);

  insert into public.exercise_presentations (user_id, session_id, position, item_id, item_version_id,
    exercise_id, option_set_id, option_order, shuffle_algorithm, shuffle_seed)
  select p_user, p_session_id, ord::smallint, r.item_id, r.item_version_id, null, r.option_set_id,
         case when r.option_set_id is not null then
           (select array_agg(v::smallint order by n) from jsonb_array_elements_text(p_orders -> r.item_id) with ordinality as o(v, n)) end,
         case when r.option_set_id is not null then 'polygo.shuffle.v1' end,
         case when r.option_set_id is not null then p_session_id::text || ':' || r.item_id end
  from jsonb_array_elements(p_plan -> 'items') with ordinality as t(x, ord)
  join jsonb_to_recordset(v_cand) as r(item_id text, concept_id text, dimension text, item_version_id bigint, option_set_id bigint)
    on r.item_id = x ->> 'item_id' and r.concept_id = x ->> 'concept_id' and r.dimension = x ->> 'dimension'
  order by ord;

  return jsonb_build_object('session_id', p_session_id, 'duplicate', false, 'plan', p_plan -> 'items',
    'presentations', public.learning_presentations_public(p_user, p_session_id));
end;
$$;

create or replace function public.coach_recent_classifications(p_user uuid, p_limit integer)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with course as (
    select coalesce(c.target_language, p.target_language, 'en') as target_language,
           coalesce(c.source_language, 'es') as source_language
      from public.profiles p
      left join public.courses c on c.code = p.active_course_code
     where p.id = p_user
  )
  select jsonb_build_object(
    'target_language', (select target_language from course),
    'source_language', (select source_language from course),
    'rows', coalesce((
      select jsonb_agg(row_to_json(x) order by x.graded_at desc)
        from (
          select ec.attempt_id, ec.item_id, ec.ignored, ec.tags, ec.given_text, ec.expected_text,
                 ec.classifier_version, ec.graded_at,
                 v.payload ->> 'type' as exercise_type,
                 coalesce(v.payload ->> 'sentence', v.payload ->> 'source', v.payload ->> 'word',
                          v.payload ->> 'masked', v.payload ->> 'question', v.payload ->> 'audioText',
                          v.payload ->> 'translation') as stimulus,
                 to_jsonb(array_remove(array[v.answer] || coalesce(v.accepted_answers, '{}'), '')) as accepted
            from public.error_classifications ec
            cross join course
            join public.exercise_attempt_gradings g on g.attempt_id = ec.attempt_id
            join public.exercise_item_versions v on v.id = g.item_version_id
           where ec.user_id = p_user
             and ec.target_language = course.target_language
             and ec.source_language = course.source_language
           order by ec.graded_at desc
           limit greatest(1, least(coalesce(p_limit, 200), 500))
        ) x), '[]'::jsonb)
  );
$$;

create or replace function public.coach_ranked_mistakes(p_session_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_lang text;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  select s.language_code into v_lang from public.coach_sessions s
  where s.session_id = p_session_id and s.user_id = uid
    and s.created_at > now() - interval '3 hours';
  if v_lang is null then
    return '[]'::jsonb;
  end if;

  return coalesce((
    select jsonb_agg(jsonb_build_object('id', m.id, 'kind', m.kind, 'prompt', m.prompt,
                                        'expected', m.expected, 'given', m.given,
                                        'opponent', m.opponent_name)
                     order by m.created_at desc, m.id)
    from (select * from public.battle_mistakes
          where user_id = uid and language_code = v_lang and trained_at is null
            and created_at > now() - interval '30 days'
          order by created_at desc, id
          limit 12) m
  ), '[]'::jsonb);
end;
$$;

create or replace function public.ranked_training_mistakes(p_session_id uuid, p_language_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  if not exists (select 1 from public.coach_sessions s
                 where s.session_id = p_session_id and s.user_id = uid
                   and s.created_at > now() - interval '3 hours') then
    return '[]'::jsonb;
  end if;

  return coalesce((
    select jsonb_agg(jsonb_build_object('id', m.id, 'kind', m.kind, 'prompt', m.prompt,
                                        'expected', m.expected, 'given', m.given,
                                        'opponent', m.opponent_name)
                     order by m.times desc, m.created_at desc, m.id)
    from (select b.*, count(*) over (partition by b.kind, b.item_id) as times
          from public.battle_mistakes b
          where b.user_id = uid and b.language_code = p_language_code and b.trained_at is null
            and b.created_at > now() - interval '30 days'
          order by times desc, b.created_at desc, b.id
          limit 12) m
  ), '[]'::jsonb);
end;
$$;

drop function if exists public.coach_finish_session(uuid, jsonb, timestamptz, text);
drop function if exists public.coach_start_session(uuid, uuid, text, text, text, integer, jsonb);
drop function if exists public.coach_start_context(uuid, uuid, text);
drop function if exists public.coach_register_short(uuid, uuid, text, text[]);
drop function if exists public.coach_ranked_candidates(uuid, text, text);
drop function if exists public.coach_save_ranked_topics(uuid, text, text, jsonb);
drop function if exists public.coach_pending_ranked(uuid, text, text, text, integer);
drop table if exists public.battle_mistake_topics;
drop table if exists public.coach_item_results;
drop table if exists public.coach_topic_results;
drop index if exists public.coach_sessions_open_idx;
alter table public.coach_sessions
  drop column if exists payload,
  drop column if exists delivered_at,
  drop column if exists diagnostic_count,
  drop column if exists short_free,
  drop column if exists source_language,
  drop column if exists kind;
