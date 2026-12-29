-- Deshace 20270421120000_coach_plan. ANTES, volver a la versión anterior de la Edge Function coach-patterns
-- (la nueva llama a funciones que acá se borran). Para apagar el Coach nuevo NO hace falta esto: alcanza con
-- update public.coach_settings set mode = 'off'.
-- Se pierden: la semana, los errores guardados con su ejercicio y las presentaciones ya vistas.
-- Se conservan: las sesiones, las gratis gastadas, los resultados por tema y por ejercicio, y la racha.

-- Definiciones anteriores, tal cual.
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
  v_counts boolean;
  v_new boolean := false;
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

  v_at := case
    when p_finished_at is null or p_finished_at >= now() - interval '10 minutes' then now()
    else least(greatest(p_finished_at, s.created_at), s.delivered_at + interval '3 hours', now()) end;

  v_day := (v_at at time zone public.safe_time_zone(p_time_zone))::date;

  with answers as (
    select r ->> 'id' as id, bool_or(r -> 'first' = 'true'::jsonb) as first,
           bool_or(r -> 'solved' = 'true'::jsonb) as solved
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
           s.payload -> 'items' -> a.id ->> 'key', s.payload -> 'topicOf' ->> a.id,
           s.payload -> 'items' -> a.id ->> 'origin', a.first, v_at, v_day
      from answers a
     where s.payload -> 'items' -> a.id is not null and s.payload -> 'topicOf' ->> a.id is not null
    on conflict do nothing
  ), trained as (
    -- Con sus repeticiones: el mismo ítem fallado en otras partidas.
    update public.battle_mistakes m set trained_at = now()
     where m.user_id = uid and m.language_code = s.language_code and m.trained_at is null
       and exists (select 1 from answers a
                     join public.battle_mistakes o
                       on o.id = (s.payload -> 'rankedOf' ->> a.id)::bigint and o.user_id = uid
                    where a.solved and o.kind = m.kind and o.item_id = m.item_id)
  )
  select count(*) into v_answered from answers;

  update public.coach_sessions set completed_at = v_at, payload = null where session_id = s.session_id;

  v_counts := v_answered + s.diagnostic_count >= (public.coach_config() ->> 'streak_min')::integer;
  if v_counts then
    insert into public.user_daily_activity (user_id, activity_date) values (uid, v_day)
    on conflict (user_id, activity_date) do nothing;
    v_new := found;
  end if;
  return jsonb_build_object('saved', true, 'duplicate', false, 'activity_date', case when v_counts then v_day end, 'new_day', v_new);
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
      from (select * from public.coach_sessions where user_id = v_user order by created_at desc limit 20) c
      left join public.learning_sessions l on l.id = c.session_id and l.user_id = v_user), '[]'::jsonb));
end;
$$;

-- Las sesiones del plan quedan como sesiones por errores: siguen contando la gratis que gastaron.
update public.coach_sessions set kind = 'patterns' where kind in ('plan', 'fix');
alter table public.coach_sessions drop constraint if exists coach_sessions_kind_check;
alter table public.coach_sessions add constraint coach_sessions_kind_check
  check (kind in ('units', 'patterns', 'ranked'));

drop function if exists public.coach_topic_detail(text), public.coach_errors(), public.coach_intro_seen(uuid),
  public.coach_week_review(uuid, uuid),
  public.coach_start_plan_day(uuid, uuid, uuid, integer, text, integer, jsonb),
  public.coach_open_plan_session(uuid, uuid, text), public.coach_save_plan(uuid, integer, jsonb, jsonb),
  public.coach_plan_context(uuid, text, boolean), public.coach_pair_phrases(text, text, text[]), public.coach_bare_word(text), public.coach_save_items(uuid, text, bigint, jsonb, text),
  public.coach_valid_mistakes(uuid, text), public.coach_sentence_orders(text),
  public.coach_unsynced_errors(uuid, text, integer), public.coach_course(uuid),
  public.coach_item_json(public.coach_items, smallint, boolean),
  public.coach_item_visible(uuid, boolean, public.coach_items), public.coach_topic_states(uuid, text, text),
  public.coach_counts(uuid, text, text), public.coach_loose_words(uuid, text, text),
  public.coach_units(uuid, text, text), public.coach_plan_enabled(uuid), public.coach_time_zone(uuid, text);
alter table public.coach_sessions drop column if exists plan_id, drop column if exists plan_day,
  drop column if exists local_date;
drop table if exists public.coach_plan_days, public.coach_plans, public.coach_item_sync, public.coach_items,
  public.coach_testers, public.coach_settings;
