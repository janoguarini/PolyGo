-- Vuelta atrás de 20270428120000_coach_extra: las funciones vuelven a 20270421120000 y 20270425120000.
-- El XP ya entregado se conserva (nadie baja de nivel). 20270425120000 no conoce 'coach_extra', y con esas filas no
-- se podría volver a aplicar: quedan como 'daily_challenge', que no tiene tope, con la clave 'coach_extra:…'.
-- La migración las reconoce si se aplica otra vez.
-- Las sesiones extra quedan como 'fix': no aparecen en el Coach de 1.0.x y sus resultados siguen contando.
update public.coach_sessions set kind = 'fix' where kind = 'extra';
alter table public.coach_sessions drop constraint if exists coach_sessions_kind_check;
alter table public.coach_sessions add constraint coach_sessions_kind_check
  check (kind in ('units', 'patterns', 'ranked', 'plan', 'fix'));

drop function if exists public.coach_start_extra(uuid, uuid, text, jsonb),
  public.coach_extra_context(uuid, text, text),
  public.coach_open_extra(uuid, uuid, text);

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

create or replace function public.xp_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'amounts', jsonb_build_object(
      'lesson_first', 20, 'lesson_repeat', 5, 'review', 10,
      'ranked_win', 30, 'ranked_loss', 10, 'daily_challenge', 40, 'coach_day', 20),
    'dailyCaps', jsonb_build_object('lesson_repeat', 10, 'review', 5, 'ranked', 10, 'coach_day', 2),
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
      else public.xp_grant(uid, e.source, e.session_ref, e.day,
        (amounts ->> e.source)::int, (caps ->> 'ranked')::int, ranked_group)
    end;
    if got > 0 then
      granted_total := granted_total + got;
      -- La respuesta lleva el detalle sólo de lo reciente (la primera vez puede ser mucho).
      if e.source = 'coach_day' then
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

update public.xp_events set source = 'daily_challenge', ref = 'coach_extra:' || ref where source = 'coach_extra';
alter table public.xp_events drop constraint xp_events_source_check;
alter table public.xp_events add constraint xp_events_source_check check (source in
  ('lesson_first', 'lesson_repeat', 'review', 'ranked_win', 'ranked_loss', 'daily_challenge', 'coach_day'));
