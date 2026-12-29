-- =====================================================================
-- Sin Plus, un día del plan del Coach por fecha. Con Plus, dos, como hasta ahora.
--
-- ESTADO: PREPARADA, NO APLICADA. Va después de 20270421120000_coach_plan. Rollback:
-- supabase/rollback/20270426120000_coach_one_day.down.sql.
--
--   * La misma función de 20270421120000 con un solo cambio: cuántos días por fecha. La cuenta es por
--     curso, como antes. Empezar Plus ese día deja seguir al momento.
-- =====================================================================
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
  -- Sin Plus, un día por fecha; con Plus, dos. Espejo de daysPerDate() (shared/coachPlan.ts).
  if v_done >= (case when v_plus then 2 else 1 end) or v_base >= v_today then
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
