-- Coach, etapa 1 del plan semanal: resultados por tema, de dónde sale cada error, sesiones gratis que
-- sólo se gastan con 8 ejercicios o más, y racha.
--
-- Qué cambia:
--   1. coach_config(): suma charge_min (8) y streak_min (5). Espejo de shared/plus.ts.
--   2. coach_sessions: tipo, curso, contenido entregado y si fue corta y gratis (`short_free`). El
--      contenido se guarda para que reintentar devuelva la MISMA sesión sin gastar otra; al terminar
--      se borra.
--   3. coach_topic_results: aciertos al primer intento por tema y sesión. El tema va por su clave (la
--      de summarizePatterns) y sus datos, nunca como texto traducido.
--      coach_item_results: lo mismo por ejercicio, con una clave que no cambia entre sesiones, para saber
--      cuándo una frase salió bien en dos días distintos.
--   4. battle_mistake_topics: los errores de Ranked pasados por el clasificador de temas.
--   5. coach_start_context / coach_start_session (service_role, coach-patterns action 'start') y
--      coach_finish_session (la app): empezar y terminar, idempotentes.
--   6. learning_start_focus_review: una sesión del Coach por unidades de menos de 8 no descuenta.
--      Resto IDÉNTICO a 20261230120000.
--   7. coach_recent_classifications: suma la lección de cada error. Resto IDÉNTICO a 20270218120000.
--   8. coach_ranked_mistakes / ranked_training_mistakes (apps 1.0.x): una sesión corta y gratis no
--      abre los textos de Ranked. Resto IDÉNTICO.
--
-- Compatibilidad: coach_claim_session, coach_complete_session, get_coach_status y
-- mark_ranked_mistakes_trained no se tocan. Las versiones 1.0.0 y 1.0.1 siguen descontando al empezar.
--
-- Rollback: supabase/rollback/20270420120000_coach_results.down.sql (antes, volver a la versión
-- anterior de la Edge Function coach-patterns).
-- ESTADO: PENDIENTE, sin aplicar.

-- ---------- 1. configuración ----------
create or replace function public.coach_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object('free_trial_sessions', 2, 'session_size', 12, 'max_areas', 3,
                            'charge_min', 8, 'streak_min', 5)
$$;

-- ---------- 2. sesiones ----------
alter table public.coach_sessions
  -- units = por unidades (learning-session) o empezada por una app 1.0.x; patterns / ranked = las que
  -- arma coach-patterns.
  add column if not exists kind text not null default 'units'
    check (kind in ('units', 'patterns', 'ranked')),
  add column if not exists source_language text,
  -- Menos de charge_min ejercicios sin Plus: no gastó ninguna prueba y no abre textos bloqueados.
  add column if not exists short_free boolean not null default false,
  -- Preguntas del diagnóstico exprés respondidas antes de esta sesión.
  add column if not exists diagnostic_count smallint not null default 0
    check (diagnostic_count between 0 and 20),
  -- Última vez que se entregó el contenido (al empezar o al reintentar).
  add column if not exists delivered_at timestamptz not null default now(),
  -- Lo entregado (ejercicios, tema de cada uno…). Nulo en las viejas y al terminar.
  add column if not exists payload jsonb
    check (payload is null or octet_length(payload::text) <= 131072);

-- Volver a encontrar la prueba ya descontada que quedó sin terminar.
create index if not exists coach_sessions_open_idx
  on public.coach_sessions (user_id, kind) where payload is not null and completed_at is null;

-- ---------- 3. resultados por tema ----------
create table if not exists public.coach_topic_results (
  session_id uuid not null references public.coach_sessions (session_id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  target_language text not null,
  source_language text not null,
  topic_key text not null check (char_length(topic_key) between 1 and 400),
  -- {pattern, pair, example} o {battle_id, opponent}: para mostrarlo en cualquier idioma.
  topic jsonb not null check (jsonb_typeof(topic) = 'object' and octet_length(topic::text) <= 4096),
  -- Aciertos al primer intento, sobre los ejercicios de ese tema que respondió.
  correct smallint not null check (correct >= 0),
  total smallint not null check (total > 0),
  practiced_at timestamptz not null,
  -- El día en la zona horaria de la persona.
  practiced_on date not null,
  primary key (session_id, topic_key),
  check (correct <= total)
);
create index if not exists coach_topic_results_user_idx
  on public.coach_topic_results (user_id, target_language, source_language, practiced_at desc);

create table if not exists public.coach_item_results (
  session_id uuid not null references public.coach_sessions (session_id) on delete cascade,
  exercise_id text not null check (char_length(exercise_id) between 1 and 100),
  user_id uuid not null references public.profiles (id) on delete cascade,
  target_language text not null,
  source_language text not null,
  -- La misma en cualquier sesión: «tipo:frase», o «formato:ítem» si es de Ranked.
  item_key text not null check (char_length(item_key) between 1 and 400),
  topic_key text not null check (char_length(topic_key) between 1 and 400),
  -- lesson = un error suyo de una lección o repaso; ranked = de una partida; coach = una frase del Coach
  -- para practicar el mismo tema.
  origin text not null check (origin in ('lesson', 'ranked', 'coach')),
  first_try_correct boolean not null,
  practiced_at timestamptz not null,
  practiced_on date not null,
  primary key (session_id, exercise_id)
);
create index if not exists coach_item_results_user_idx
  on public.coach_item_results (user_id, target_language, source_language, item_key, practiced_on);

alter table public.coach_item_results enable row level security;
revoke all on public.coach_item_results from public, anon, authenticated;
grant select on public.coach_item_results to authenticated;
drop policy if exists "coach item results readable by owner" on public.coach_item_results;
create policy "coach item results readable by owner" on public.coach_item_results
  for select to authenticated using (user_id = (select auth.uid()));

alter table public.coach_topic_results enable row level security;
revoke all on public.coach_topic_results from public, anon, authenticated;
grant select on public.coach_topic_results to authenticated;
drop policy if exists "coach topic results readable by owner" on public.coach_topic_results;
create policy "coach topic results readable by owner" on public.coach_topic_results
  for select to authenticated using (user_id = (select auth.uid()));

-- ---------- 4. errores de Ranked por tema ----------
create table if not exists public.battle_mistake_topics (
  mistake_id bigint primary key references public.battle_mistakes (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  source_language text not null,
  -- Mismas etiquetas que error_classifications.tags. Vacío = no se pudo unir a un tema.
  tags jsonb not null default '[]'::jsonb
    check (jsonb_typeof(tags) = 'array' and octet_length(tags::text) <= 8192),
  classifier_version text not null check (classifier_version ~ '^[A-Za-z0-9_.+-]{1,40}$'),
  classified_at timestamptz not null default now()
);
create index if not exists battle_mistake_topics_user_idx on public.battle_mistake_topics (user_id);
alter table public.battle_mistake_topics enable row level security;
revoke all on public.battle_mistake_topics from public, anon, authenticated;

-- Errores de Ranked de los últimos 30 días sin clasificar con esta versión. Swipe, audio y parejas
-- guardan traducciones: `given_word` es la palabra del curso que tiene la traducción elegida, sólo si es
-- UNA («chau» → «bye»). Con más de una, o ninguna, queda nulo y no se adivina.
create or replace function public.coach_pending_ranked(
  p_user uuid, p_lang text, p_source text, p_version text, p_limit integer)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(jsonb_agg(row_to_json(x) order by x.id desc), '[]'::jsonb)
  from (
    select m.id, m.kind, m.prompt, m.expected, m.given,
           case when m.kind in ('swipe', 'audio', 'connect') and m.given is not null then (
             select case when count(distinct lower(btrim(w.text))) = 1 then min(w.text) end
               from public.words w
               left join public.courses c on c.code = w.course_code
              where w.language_code = p_lang and w.is_published
                and coalesce(c.source_language, 'es') = p_source
                and lower(btrim(w.translation_es)) = lower(btrim(m.given)))
           end as given_word
      from public.battle_mistakes m
      left join public.battle_mistake_topics t on t.mistake_id = m.id
     where m.user_id = p_user and m.language_code = p_lang
       and m.created_at > now() - interval '30 days'
       and (t.mistake_id is null or t.classifier_version <> p_version or t.source_language <> p_source)
     order by m.id desc
     limit greatest(1, least(coalesce(p_limit, 100), 200))
  ) x;
$$;

create or replace function public.coach_save_ranked_topics(
  p_user uuid, p_source text, p_version text, p_rows jsonb)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  written integer;
begin
  if jsonb_typeof(p_rows) is distinct from 'array' or jsonb_array_length(p_rows) > 200 then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  insert into public.battle_mistake_topics as t (mistake_id, user_id, source_language, tags, classifier_version)
  select m.id, m.user_id, p_source, coalesce(r -> 'tags', '[]'::jsonb), p_version
    from jsonb_array_elements(p_rows) r
    join public.battle_mistakes m on m.id = (r ->> 'id')::bigint and m.user_id = p_user
  on conflict (mistake_id) do update set
    source_language = excluded.source_language, tags = excluded.tags,
    classifier_version = excluded.classifier_version, classified_at = now();
  get diagnostics written = row_count;
  return written;
end;
$$;

-- Errores de Ranked pendientes, con contra quién y cuándo, sus etiquetas y si esa persona ya podía ver
-- el texto sin pagar (`visible`: misma regla que ranked_mistakes_trace). Sólo service_role: decide
-- coach-patterns qué entrega. `fill`: palabras del curso para completar opciones cuando hay un solo error.
create or replace function public.coach_ranked_candidates(p_user uuid, p_lang text, p_source text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'rows', coalesce((
      select jsonb_agg(row_to_json(x) order by x.created_at desc, x.id)
      from (
        select m.id, m.battle_id, m.kind, m.item_id, m.prompt, m.expected, m.given,
               m.opponent_name as opponent, m.created_at,
               count(*) over (partition by m.kind, m.item_id) as times,
               coalesce(a.access in ('plus', 'free')
                        or (a.access = 'partial' and m.id = (
                              select min(f.id) from public.battle_mistakes f
                              where f.user_id = p_user and f.battle_id = m.battle_id)), false) as visible,
               coalesce(t.tags, '[]'::jsonb) as tags
          from public.battle_mistakes m
          left join public.battle_analyses a on a.user_id = p_user and a.battle_id = m.battle_id
          left join public.battle_mistake_topics t
            on t.mistake_id = m.id and t.source_language = p_source
         where m.user_id = p_user and m.language_code = p_lang and m.trained_at is null
           and m.created_at > now() - interval '30 days'
         order by m.created_at desc, m.id
         limit 200
      ) x), '[]'::jsonb),
    'fill', coalesce((
      select jsonb_agg(jsonb_build_object('text', w.text, 'translation', w.translation_es))
      from (select w.text, w.translation_es
              from public.words w
              left join public.courses c on c.code = w.course_code
             where w.language_code = p_lang and w.is_published
               and coalesce(c.source_language, 'es') = p_source
             order by md5(w.id || p_user::text)
             limit 6) w), '[]'::jsonb));
$$;

-- ---------- 5. empezar y terminar ----------
-- Curso activo (el mismo criterio que coach_recent_classifications), qué puede gastar y la sesión ya
-- entregada, si la hay: la de este mismo id, o la prueba descontada que quedó sin terminar.
create or replace function public.coach_start_context(p_user uuid, p_session_id uuid, p_kind text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_target text;
  v_source text;
  v_plus boolean := public.has_plus(p_user);
  v_used integer;
  v_row public.coach_sessions;
begin
  select coalesce(c.target_language, p.target_language, 'en'), coalesce(c.source_language, 'es')
    into v_target, v_source
    from public.profiles p left join public.courses c on c.code = p.active_course_code
   where p.id = p_user;
  if v_target is null then
    raise exception 'user_not_found' using errcode = 'P0002';
  end if;

  select * into v_row from public.coach_sessions where session_id = p_session_id;
  if found then
    if v_row.user_id <> p_user then
      raise exception 'session_conflict' using errcode = '23505';
    end if;
    if v_row.payload is null then
      raise exception 'session_closed' using errcode = '22023';
    end if;
  elsif not v_plus then
    select * into v_row from public.coach_sessions s
     where s.user_id = p_user and s.kind = p_kind and s.trial and s.payload is not null
       and s.completed_at is null and s.language_code = v_target and s.source_language = v_source
     order by s.created_at desc limit 1;
  end if;

  if v_row.session_id is not null then
    update public.coach_sessions set delivered_at = now() where session_id = v_row.session_id;
  end if;
  select count(*) into v_used from public.coach_sessions where user_id = p_user and trial;
  return jsonb_build_object(
    'target_language', v_target, 'source_language', v_source, 'plus', v_plus,
    'trial_remaining',
      greatest(0, (public.coach_config() ->> 'free_trial_sessions')::integer - v_used),
    'open', case when v_row.session_id is not null then jsonb_build_object(
      'session_id', v_row.session_id, 'free', v_row.short_free, 'payload', v_row.payload) end);
end;
$$;

-- Registra la sesión ya armada y, en la misma transacción, decide si gasta una prueba. La cantidad sale
-- del contenido (payload.exercises), no de lo que diga nadie: con charge_min o más, Plus o una prueba;
-- con menos, corta y gratis. Reintentar con el mismo id, o tener una prueba sin terminar del mismo tipo,
-- devuelve ESA sesión sin gastar otra.
create or replace function public.coach_start_session(
  p_user uuid, p_session_id uuid, p_kind text, p_lang text, p_source text, p_diagnostic integer,
  p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_plus boolean := public.has_plus(p_user);
  v_n integer;
  v_charge boolean;
  v_row public.coach_sessions;
begin
  if p_session_id is null or p_kind not in ('patterns', 'ranked')
     or jsonb_typeof(p_payload) is distinct from 'object'
     or jsonb_typeof(p_payload -> 'exercises') is distinct from 'array' then
    raise exception 'invalid_request' using errcode = '22023';
  end if;
  v_n := jsonb_array_length(p_payload -> 'exercises');
  if v_n > (public.coach_config() ->> 'session_size')::integer then
    raise exception 'invalid_request' using errcode = '22023';
  end if;

  -- El mismo candado que coach_claim_session: dos teléfonos no gastan la misma prueba.
  perform pg_advisory_xact_lock(hashtextextended('coach_trial:' || p_user::text, 0));
  select * into v_row from public.coach_sessions where session_id = p_session_id;
  if found then
    if v_row.user_id <> p_user then
      raise exception 'session_conflict' using errcode = '23505';
    end if;
    if v_row.payload is null then
      raise exception 'session_closed' using errcode = '22023';
    end if;
    return jsonb_build_object('session_id', v_row.session_id, 'free', v_row.short_free,
                              'reused', true, 'payload', v_row.payload);
  end if;

  v_charge := v_n >= (public.coach_config() ->> 'charge_min')::integer;
  if v_charge and not v_plus then
    select * into v_row from public.coach_sessions s
     where s.user_id = p_user and s.kind = p_kind and s.trial and s.payload is not null
       and s.completed_at is null and s.language_code = p_lang and s.source_language = p_source
     order by s.created_at desc limit 1;
    if found then
      return jsonb_build_object('session_id', v_row.session_id, 'free', false,
                                'reused', true, 'payload', v_row.payload);
    end if;
    if (select count(*) from public.coach_sessions where user_id = p_user and trial)
         >= (public.coach_config() ->> 'free_trial_sessions')::integer then
      raise exception 'coach_trial_exhausted' using errcode = '42501';
    end if;
  end if;

  insert into public.coach_sessions (session_id, user_id, language_code, source_language, unit_ids,
    trial, kind, short_free, diagnostic_count, payload)
  values (p_session_id, p_user, p_lang, p_source, '{coach-patterns}', v_charge and not v_plus, p_kind,
    not v_charge and not v_plus, greatest(0, least(coalesce(p_diagnostic, 0), 20)), p_payload);
  return jsonb_build_object('session_id', p_session_id, 'free', not v_charge and not v_plus,
                            'reused', false, 'payload', p_payload);
end;
$$;

-- Sesión del Coach por unidades de menos de charge_min: queda registrada, sin gastar prueba.
create or replace function public.coach_register_short(
  p_user uuid, p_session_id uuid, p_lang text, p_units text[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.coach_sessions (session_id, user_id, language_code, unit_ids, trial, short_free)
  values (p_session_id, p_user, p_lang, p_units, false, not public.has_plus(p_user))
  on conflict (session_id) do nothing;
  if not exists (select 1 from public.coach_sessions where session_id = p_session_id and user_id = p_user) then
    raise exception 'session_conflict' using errcode = '23505';
  end if;
end;
$$;

-- Termina una sesión: resultado por tema y por ejercicio, errores de Ranked entrenados y día de racha, todo junto y una
-- sola vez. p_results: [{id, first, solved}] = ejercicio, bien al primer intento, bien en algún intento.
-- Los temas y totales salen de lo que el servidor entregó: un id que no estaba no cuenta.
--
-- Racha: con streak_min ejercicios respondidos o más (diagnóstico incluido). La fila se crea en 0, como
-- con una partida (record_battle_streak): no mueve misiones, objetivo ni Polys. El día es el de la zona
-- horaria de la persona, como en las lecciones; si el aviso llega tarde (sin conexión), cuenta el día en
-- que terminó, nunca más de 3 h después de recibirla.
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

revoke all on function public.coach_pending_ranked(uuid, text, text, text, integer) from public, anon, authenticated;
revoke all on function public.coach_save_ranked_topics(uuid, text, text, jsonb) from public, anon, authenticated;
revoke all on function public.coach_ranked_candidates(uuid, text, text) from public, anon, authenticated;
revoke all on function public.coach_start_context(uuid, uuid, text) from public, anon, authenticated;
revoke all on function public.coach_start_session(uuid, uuid, text, text, text, integer, jsonb) from public, anon, authenticated;
revoke all on function public.coach_register_short(uuid, uuid, text, text[]) from public, anon, authenticated;
revoke all on function public.coach_finish_session(uuid, jsonb, timestamptz, text) from public, anon;
grant execute on function public.coach_pending_ranked(uuid, text, text, text, integer) to service_role;
grant execute on function public.coach_save_ranked_topics(uuid, text, text, jsonb) to service_role;
grant execute on function public.coach_ranked_candidates(uuid, text, text) to service_role;
grant execute on function public.coach_start_context(uuid, uuid, text) to service_role;
grant execute on function public.coach_start_session(uuid, uuid, text, text, text, integer, jsonb) to service_role;
grant execute on function public.coach_finish_session(uuid, jsonb, timestamptz, text) to authenticated;

-- ---------- 6. sesiones por unidades ----------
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
    -- Menos de charge_min ejercicios: corta y gratis, no gasta una prueba.
    if jsonb_array_length(p_plan -> 'items') between 1
         and (public.coach_config() ->> 'charge_min')::integer - 1 then
      perform public.coach_register_short(p_user, p_session_id, p_lang, v_units);
    else
      perform public.coach_claim_session(p_user, p_session_id, p_lang, v_units);
    end if;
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

-- ---------- 7. de qué lección sale cada error ----------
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
                 to_jsonb(array_remove(array[v.answer] || coalesce(v.accepted_answers, '{}'), '')) as accepted,
                 -- De dónde sale: la lección (nulo = un repaso). El día es graded_at.
                 ls.lesson_id, l.title_es as lesson_title
            from public.error_classifications ec
            cross join course
            join public.exercise_attempt_gradings g on g.attempt_id = ec.attempt_id
            join public.exercise_item_versions v on v.id = g.item_version_id
            left join public.learning_sessions ls on ls.id = g.session_id
            left join public.lessons l on l.id = ls.lesson_id
           where ec.user_id = p_user
             and ec.target_language = course.target_language
             and ec.source_language = course.source_language
           order by ec.graded_at desc
           limit greatest(1, least(coalesce(p_limit, 200), 500))
        ) x), '[]'::jsonb)
  );
$$;

-- ---------- 8. textos de Ranked en las apps 1.0.x ----------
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
    and s.created_at > now() - interval '3 hours'
    and not s.short_free;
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
                   and s.created_at > now() - interval '3 hours'
                   and not s.short_free) then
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
