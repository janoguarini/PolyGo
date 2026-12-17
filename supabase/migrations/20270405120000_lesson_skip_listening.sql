-- «Ahora no puedo escuchar» (2026-12-17): durante los 15 minutos de la pausa la app SALTEA los ejercicios
-- de escuchar (listen_choice y comprensión auditiva, skill = 'listening') en vez de mostrarlos con el
-- texto (que dejaba la respuesta a la vista). Una lección puede llegar entonces sin primer intento en
-- algunos ejercicios: se aceptan sólo si todos los que faltan son de escuchar.
--
-- Único cambio respecto de la versión en producción: el control «incomplete_lesson». Todo lo demás es
-- idéntico (copiado de pg_get_functiondef). CREATE OR REPLACE conserva los permisos (EXECUTE revocado a
-- los clientes por security_hardening): sólo la llama learning_submit_graded.
--
-- Rollback: volver a exigir que la cantidad de primeros intentos sea igual a la de ejercicios publicados
-- (bloque comentado al final).

CREATE OR REPLACE FUNCTION public.submit_learning_session_v1(p_session_id uuid, p_kind text, p_lesson_id text, p_started_at timestamp with time zone, p_attempts jsonb, p_time_zone text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  uid uuid := auth.uid();
  now_at timestamptz := now();
  tz text := public.safe_time_zone(p_time_zone);
  local_day date := (now() at time zone public.safe_time_zone(p_time_zone))::date;
  n int;
  inserted_id uuid;
  first_total int;
  first_correct int;
  total int;
  correct_total int;
  duration int;
  accuracy numeric;
  word_row record;
  existing public.learning_sessions;
  new_achievements text[];
  energy_left integer;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  -- Idempotencia: el mismo id devuelve el resultado ya procesado.
  select * into existing from public.learning_sessions where id = p_session_id;
  if found then
    if existing.user_id <> uid then
      raise exception 'session_conflict' using errcode = '23505';
    end if;
    return jsonb_build_object(
      'session_id', existing.id, 'duplicate', true,
      'first_try_correct', existing.first_try_correct, 'first_try_total', existing.first_try_total,
      'accuracy', round(existing.first_try_correct::numeric / existing.first_try_total, 3),
      'achievements_unlocked', '[]'::jsonb);
  end if;

  if p_kind not in ('lesson','review') then
    raise exception 'invalid_kind' using errcode = '22023';
  end if;
  if jsonb_typeof(p_attempts) <> 'array' then
    raise exception 'invalid_attempts' using errcode = '22023';
  end if;
  n := jsonb_array_length(p_attempts);
  if n = 0 or n > 200 then
    raise exception 'invalid_attempts' using errcode = '22023';
  end if;
  if p_started_at > now_at + interval '1 minute' or p_started_at < now_at - interval '3 hours' then
    raise exception 'invalid_started_at' using errcode = '22023';
  end if;

  if p_kind = 'lesson' then
    if not exists (
      select 1 from public.lessons l join public.curriculum_units u on u.id = l.unit_id
      where l.id = p_lesson_id and l.is_published and u.is_published
    ) then
      raise exception 'lesson_not_found' using errcode = 'P0002';
    end if;
    if not public.is_lesson_unlocked(uid, p_lesson_id) then
      raise exception 'lesson_locked' using errcode = '42501';
    end if;
    -- Cada intento debe pertenecer a un ejercicio publicado de esta lección.
    if exists (
      select 1 from public.parse_learning_attempts(p_attempts) i
      left join public.exercises e on e.id = i.exercise_id and e.lesson_id = p_lesson_id and e.is_published
      where e.id is null
    ) then
      raise exception 'invalid_exercise' using errcode = '22023';
    end if;
    -- A lo sumo un primer intento por ejercicio, y todo ejercicio sin primer intento es de escuchar
    -- (salteado por «Ahora no puedo escuchar»).
    if (select count(distinct exercise_id) from public.parse_learning_attempts(p_attempts) where is_first_try)
         <> (select count(*) from public.parse_learning_attempts(p_attempts) where is_first_try)
       or not exists (select 1 from public.parse_learning_attempts(p_attempts) where is_first_try)
       or exists (
         select 1 from public.exercises e
         where e.lesson_id = p_lesson_id and e.is_published and e.skill is distinct from 'listening'
           and not exists (
             select 1 from public.parse_learning_attempts(p_attempts) i
             where i.is_first_try and i.exercise_id = e.id)
       ) then
      raise exception 'incomplete_lesson' using errcode = '22023';
    end if;
  else
    if exists (
      select 1 from public.parse_learning_attempts(p_attempts) i
      left join public.words w on w.id = i.word_id and w.is_published
      where w.id is null or not i.is_first_try
    ) or (select count(distinct word_id) from public.parse_learning_attempts(p_attempts)) <> n then
      raise exception 'invalid_review' using errcode = '22023';
    end if;
  end if;

  select count(*) filter (where is_first_try),
         count(*) filter (where is_first_try and is_correct),
         count(*),
         count(*) filter (where is_correct)
    into first_total, first_correct, total, correct_total
  from public.parse_learning_attempts(p_attempts);

  duration := least(greatest(extract(epoch from (now_at - p_started_at))::int, 0), 3 * 3600);

  insert into public.learning_sessions (
    id, user_id, kind, lesson_id, started_at, completed_at, duration_seconds,
    total_answers, first_try_total, first_try_correct, local_date)
  values (
    p_session_id, uid, p_kind, case when p_kind = 'lesson' then p_lesson_id end, p_started_at, now_at,
    duration, total, first_total, first_correct, local_day)
  on conflict (id) do nothing
  returning id into inserted_id;

  if inserted_id is null then
    -- Envío concurrente con el mismo id: ya lo procesó la otra transacción.
    return jsonb_build_object('session_id', p_session_id, 'duplicate', true,
                              'achievements_unlocked', '[]'::jsonb);
  end if;

  -- Completar una lección guiada gasta energía (con Plus es ilimitada). Si no alcanza, la excepción
  -- revierte toda la sesión: nada queda guardado a medias. Repasos y reintentos no gastan.
  if p_kind = 'lesson' then
    energy_left := public.consume_lesson_energy(uid);
  end if;

  insert into public.exercise_attempts (
    session_id, user_id, exercise_id, word_id, skill, answer, is_correct, is_first_try, response_ms)
  select p_session_id, uid, i.exercise_id, i.word_id,
         coalesce(e.skill, 'vocabulary'), i.answer, i.is_correct, i.is_first_try, i.response_ms
  from public.parse_learning_attempts(p_attempts) i
  left join public.exercises e on e.id = i.exercise_id
  order by i.ord;

  -- Un único resultado SRS por palabra y sesión: correcta sólo si todos sus primeros intentos lo fueron.
  for word_row in
    select w.word_id, bool_and(i.is_correct) as ok
    from public.parse_learning_attempts(p_attempts) i
    join lateral (
      select ew.word_id from public.exercise_words ew where ew.exercise_id = i.exercise_id
      union all
      select i.word_id where i.word_id is not null
    ) w on true
    where i.is_first_try
    group by w.word_id
  loop
    perform public.apply_word_result(uid, word_row.word_id, word_row.ok, now_at);
  end loop;

  accuracy := round(first_correct::numeric / first_total, 3);

  if p_kind = 'lesson' then
    insert into public.user_lesson_progress as p (
      user_id, lesson_id, times_completed, best_accuracy, last_accuracy, first_completed_at, last_completed_at)
    values (uid, p_lesson_id, 1, accuracy, accuracy, now_at, now_at)
    on conflict (user_id, lesson_id) do update set
      times_completed = p.times_completed + 1,
      best_accuracy = greatest(p.best_accuracy, excluded.best_accuracy),
      last_accuracy = excluded.last_accuracy,
      last_completed_at = excluded.last_completed_at;
  end if;

  insert into public.user_daily_activity as d (
    user_id, activity_date, sessions_completed, answers, correct_answers, seconds_spent)
  values (uid, local_day, 1, total, correct_total, duration)
  on conflict (user_id, activity_date) do update set
    sessions_completed = d.sessions_completed + 1,
    answers = d.answers + excluded.answers,
    correct_answers = d.correct_answers + excluded.correct_answers,
    seconds_spent = d.seconds_spent + excluded.seconds_spent;

  new_achievements := public.evaluate_achievements(uid);

  return jsonb_build_object(
    'session_id', p_session_id, 'duplicate', false,
    'first_try_correct', first_correct, 'first_try_total', first_total, 'accuracy', accuracy,
    'duration_seconds', duration, 'time_zone', tz,
    'energy_left', energy_left,
    'achievements_unlocked', (
      select coalesce(jsonb_agg(jsonb_build_object('id', a.id, 'title', a.title_es, 'icon', a.icon)
                                order by a.position), '[]'::jsonb)
      from public.achievements a where a.id = any(new_achievements)));
end;
$function$;

-- Rollback (control anterior):
--    if (select count(*) from public.parse_learning_attempts(p_attempts) where is_first_try)
--         <> (select count(*) from public.exercises where lesson_id = p_lesson_id and is_published)
--       or (select count(distinct exercise_id) from public.parse_learning_attempts(p_attempts) where is_first_try)
--         <> (select count(*) from public.parse_learning_attempts(p_attempts) where is_first_try) then
--      raise exception 'incomplete_lesson' using errcode = '22023';
--    end if;
