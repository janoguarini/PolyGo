-- Coach, etapa 3: arreglar un error al terminar una Ranked, la palabra de cada día y el aviso con su frase.
--
-- Qué hace:
--   1. coach_settings.item_push: interruptor propio del aviso «¿Todavía te sale?». Sale APAGADO.
--   2. coach_sessions.battle_id y una sola sesión 'fix' por partida. Es gratis, no gasta el análisis del día,
--      no marca día del plan ni suma racha.
--   3. coach_word_days: la palabra de cada día, fija. coach_word_week devuelve 7 días para la app, el widget
--      y el aviso.
--
-- Compatibilidad: las apps 1.0.x no llaman a nada de esto. word_of_the_day y get_battle_analysis no se tocan.
-- Necesita: 20270421120000_coach_plan. Con el Coach apagado, coach_word_week devuelve null.
--
-- Rollback: supabase/rollback/20270422120000_coach_moments.down.sql
-- ESTADO: PENDIENTE (sólo desarrollo).

-- ---------- 1. aviso ----------
alter table public.coach_settings add column if not exists item_push boolean not null default false;

-- Lo que la app necesita para el aviso: la última frase que le salió hoy o ayer. Apagado: null.
create or replace function public.coach_push_item(p_user uuid, p_tz text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object('text', i.expected, 'on', u.last_ok_on)
    from public.coach_course(p_user) c
    cross join lateral public.coach_units(p_user, c.target, c.source) u
    join public.coach_items i on i.user_id = p_user and i.target_language = c.target
     and i.source_language = c.source and i.item_key = u.item_key
   where (select s.item_push from public.coach_settings s)
     and u.state = 1 and u.practiced
     and u.last_ok_on >= (now() at time zone public.coach_time_zone(p_user, p_tz))::date - 1
     -- Una frase entera y corta: una palabra suelta no se entiende en un aviso.
     and i.expected like '% %' and length(i.expected) between 6 and 80
   order by u.last_ok_on desc, u.last_at desc limit 1
$$;

-- ---------- 2. arreglar al terminar una Ranked ----------
alter table public.coach_sessions add column if not exists battle_id uuid;
create unique index if not exists coach_sessions_fix_idx
  on public.coach_sessions (user_id, battle_id) where kind = 'fix';

-- Los errores de esa partida que se le pueden dar: sin Plus, sólo el primero (el que ya se ve gratis).
-- No abre el análisis de la partida.
create or replace function public.coach_battle_fix(p_user uuid, p_battle uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  c record;
  s public.coach_sessions;
  v_plus boolean := public.has_plus(p_user);
begin
  select * into s from public.coach_sessions where user_id = p_user and battle_id = p_battle and kind = 'fix';
  if found then
    return jsonb_build_object('session_id', s.session_id, 'payload', s.payload);
  end if;
  select * into c from public.coach_course(p_user);
  return jsonb_build_object(
    'mistakes', coalesce((
      select jsonb_agg(to_jsonb(x) - 'n' order by x.n) from (
        select m.id, m.kind, m.item_id, m.prompt, m.expected, m.given, m.opponent_name as opponent, m.battle_id,
               m.created_at as failed_at, row_number() over (order by m.id) as n,
               i.unit_key as unit, i.item_key as key, i.topic_key, i.topic, i.word_ids, i.fails,
               case when m.kind = 'sentence' then public.coach_sentence_orders(m.item_id) end as accepted
          from public.battle_mistakes m
          left join public.coach_items i on i.user_id = p_user and i.target_language = c.target
           and i.source_language = c.source and i.item_key = m.kind || ':' || m.item_id
         where m.user_id = p_user and m.battle_id = p_battle and m.language_code = c.target
           and not m.id in (select public.coach_valid_mistakes(p_user, c.target))) x
       where v_plus or x.n = 1), '[]'::jsonb),
    -- Palabras del curso, sólo para completar opciones.
    'fill', coalesce((
      select jsonb_agg(jsonb_build_object('text', w.text, 'translation', w.translation_es))
        from (select k.text, k.translation_es from public.words k
               left join public.courses q on q.code = k.course_code
               where k.is_published and k.language_code = c.target and coalesce(q.source_language, 'es') = c.source
               order by k.difficulty, md5(k.id || p_battle::text) limit 12) w), '[]'::jsonb));
end;
$$;

-- Una sola por partida: dos toques o dos teléfonos reciben la misma.
create or replace function public.coach_start_fix(p_user uuid, p_session_id uuid, p_battle uuid, p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  c record;
  s public.coach_sessions;
begin
  if p_session_id is null or jsonb_typeof(p_payload -> 'exercises') is distinct from 'array'
     or jsonb_array_length(p_payload -> 'exercises') <> 1
     or not exists (select 1 from public.battle_mistakes m where m.user_id = p_user and m.battle_id = p_battle) then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  select * into c from public.coach_course(p_user);
  insert into public.coach_sessions (session_id, user_id, language_code, source_language, unit_ids, trial, kind,
    payload, battle_id)
  values (p_session_id, p_user, c.target, c.source, '{coach-patterns}', false, 'fix', p_payload, p_battle)
  on conflict do nothing;
  select * into s from public.coach_sessions where user_id = p_user and battle_id = p_battle and kind = 'fix';
  if not found then
    raise exception 'session_conflict' using errcode = '23505';
  end if;
  return jsonb_build_object('session_id', s.session_id, 'payload', s.payload);
end;
$$;

-- ---------- 3. la palabra de cada día ----------
create table if not exists public.coach_word_days (
  user_id uuid not null references public.profiles (id) on delete cascade,
  target_language text not null,
  source_language text not null,
  day date not null,
  word_id text not null references public.words (id) on delete cascade,
  -- De dónde salió: {origin, opponent, lesson, given}. Nulo: una palabra del curso.
  reason jsonb,
  primary key (user_id, target_language, source_language, day)
);
alter table public.coach_word_days enable row level security;
revoke all on public.coach_word_days from public, anon, authenticated;

-- Hoy y los 6 días que siguen. La de hoy no cambia más: es la que ya tiene el widget. Las otras se vuelven a
-- elegir en cada apertura, primero con lo que falló y no superó; sin repetir en la semana.
create or replace function public.coach_word_week(p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_tz text := public.coach_time_zone(uid, p_time_zone);
  v_today date := (now() at time zone v_tz)::date;
  v_plus boolean;
  c record;
  v_used text[];
  v_pick record;
  v_day date;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if not public.coach_plan_enabled(uid) then
    return null;
  end if;
  select * into c from public.coach_course(uid);
  v_plus := public.has_plus(uid);
  perform pg_advisory_xact_lock(hashtextextended('coach_word:' || uid::text, 0));
  delete from public.coach_word_days where user_id = uid and day < v_today - 30;
  delete from public.coach_word_days d
   where d.user_id = uid and d.target_language = c.target and d.source_language = c.source and d.day > v_today;
  select coalesce(array_agg(d.word_id), '{}') into v_used from public.coach_word_days d
   where d.user_id = uid and d.target_language = c.target and d.source_language = c.source
     and d.day between v_today - 6 and v_today;

  for v_day in select v_today + n from generate_series(0, 6) n loop
    continue when v_day = v_today and exists (
      select 1 from public.coach_word_days d where d.user_id = uid and d.target_language = c.target
         and d.source_language = c.source and d.day = v_today);
    with missed as (
      select i.word_ids[1] as word_id, u.state, i.fails, u.last_fail_at as failed_at,
             jsonb_build_object('origin', i.origin, 'opponent', i.opponent, 'lesson', i.lesson_title,
               -- Lo que eligió, sólo si era una respuesta de esa palabra.
               'given', case when i.kind not in ('fill_blank', 'order_words', 'match_pairs', 'context_choice')
                             then i.given end) as reason
        from public.coach_units(uid, c.target, c.source) u
        join public.coach_items i on i.user_id = uid and i.target_language = c.target
         and i.source_language = c.source and i.item_key = u.item_key
       where u.state < 2 and i.origin <> 'coach'
         and (select count(distinct w) from unnest(i.word_ids) w) = 1
         and public.coach_item_visible(uid, v_plus, i)
      union all
      select w.word_id, w.state, w.fails, w.last_at,
             jsonb_build_object('origin', 'lesson', 'opponent', null, 'lesson', null, 'given', null)
        from public.coach_loose_words(uid, c.target, c.source) w where w.state < 2
    )
    select m.word_id, m.reason into v_pick
      from missed m join public.words w on w.id = m.word_id and w.is_published and w.example_en is not null
     where not m.word_id = any (v_used)
       -- Sólo errores de días anteriores: lo que falle hoy no cambia la palabra de hoy.
       and (m.failed_at at time zone v_tz)::date < v_day
     order by m.state, m.fails desc, m.failed_at desc, m.word_id limit 1;
    if v_pick.word_id is null then
      -- La de siempre (word_of_the_day), sin repetir en la semana.
      select w.id as word_id, null::jsonb as reason into v_pick
        from public.words w
        left join public.courses q on q.code = w.course_code
       where w.is_published and w.language_code = c.target and coalesce(q.source_language, 'es') = c.source
         and w.unit_id in (select public.curriculum_visible_unit_ids())
         and not w.id = any (v_used)
       order by md5(v_day::text || uid::text || w.id) limit 1;
    end if;
    exit when v_pick.word_id is null;
    insert into public.coach_word_days (user_id, target_language, source_language, day, word_id, reason)
    values (uid, c.target, c.source, v_day, v_pick.word_id, v_pick.reason);
    v_used := v_used || v_pick.word_id;
  end loop;

  return coalesce((
    select jsonb_agg(jsonb_build_object('day', d.day, 'word', to_jsonb(w), 'reason', d.reason,
             'seen', exists (select 1 from public.user_word_progress p
                              where p.user_id = uid and p.word_id = w.id and p.seen_count > 0)) order by d.day)
      from public.coach_word_days d join public.words w on w.id = d.word_id
     where d.user_id = uid and d.target_language = c.target and d.source_language = c.source
       and d.day between v_today and v_today + 6), '[]'::jsonb);
end;
$$;

-- ---------- 4. permisos ----------
do $$
declare
  f regprocedure;
begin
  foreach f in array array['public.coach_push_item(uuid, text)', 'public.coach_battle_fix(uuid, uuid)',
    'public.coach_start_fix(uuid, uuid, uuid, jsonb)']::regprocedure[]
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end loop;
end $$;
revoke all on function public.coach_word_week(text) from public, anon;
grant execute on function public.coach_word_week(text) to authenticated;
