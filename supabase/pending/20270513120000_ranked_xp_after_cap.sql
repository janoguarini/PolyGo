-- =====================================================================
-- XP de Ranked después de las 10 partidas del día: ganar o perder suma 10 (antes, 0).
--
-- ESTADO: APLICADA en producción el 2027-01-01 (historial 357). Va después de 20270428120000_coach_extra.
-- Rollback: supabase/rollback/20270513120000_ranked_xp_after_cap.down.sql.
--
--   * Las primeras 10 partidas del día siguen igual: 30 al ganar, 10 al perder o empatar.
--   * Abandonar sigue sin sumar. Cada partida se acredita una sola vez (clave única de xp_events).
--   * sync_xp vuelve a mirar los últimos 7 días: las partidas de esos días que dieron 0 por el tope
--     reciben sus 10 la próxima vez que la persona sincronice.
--   * El valor está en xp_config(), copia de shared/xp.ts (xp.test.mjs los compara).
--
-- Compatibilidad: las 1.0.x muestran la XP que contesta el servidor. La app nueva sin esta migración
-- espera la respuesta del servidor en las partidas que pasan el tope, como antes.
-- =====================================================================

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
    'rankedAfterCap', 10,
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
    -- Pasadas las partidas del día con XP completa, ganar o perder suma rankedAfterCap. Si el 0 era
    -- porque ya estaba acreditada, la clave única vuelve a dar 0.
    if got = 0 and e.source = any (ranked_group) then
      got := public.xp_grant(uid, e.source, e.session_ref, e.day, (cfg ->> 'rankedAfterCap')::int, null, null);
    end if;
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
    'granted_total', granted_total,
    -- La app lo usa para mostrar la ganancia al instante; las 1.0.x lo ignoran.
    'ranked_after_cap', (cfg ->> 'rankedAfterCap')::int)
    -- Aparte de 'granted': las versiones 1.0.x no conocen esta fuente y la anunciarían sin nombre.
    || case when state.initialized and jsonb_array_length(coach) > 0
      then jsonb_build_object('coach_days', coach) else '{}'::jsonb end;
end;
$$;
