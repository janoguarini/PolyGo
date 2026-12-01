-- =====================================================================
-- Endurecimiento de seguridad (auditoría 2026-12-01).
--
-- 1. Ranked legacy cerrado: el cliente ya no puede declarar su propio puntaje. Las builds publicadas
--    juegan Ranked por el Battle Server (protocol_version 3); en los 10 días previos no hubo ninguna
--    partida por la ruta vieja. Se apaga el interruptor y se quita EXECUTE a los clientes.
-- 2. Lecciones: la ruta vieja (veredicto de la app) queda cerrada para lecciones, como ya lo estaba
--    para repasos. Sólo se guardan por learning-session (corrección en el servidor). Además, una
--    lección no puede terminarse en menos de 1,5 s por ejercicio (lo más rápido real fue 3,8 s).
-- 3. profiles: cada usuario lee directo sólo su fila (antes todas, con la región aunque se ocultara).
--    Lo de los demás va por RPC (get_public_profile, get_leaderboard, get_profile_frames).
--    is_username_available pasa a SECURITY DEFINER para seguir viendo los nombres ocupados.
-- 4. get_leaderboard respeta show_region (igual que get_public_profile).
-- 5. Bucket avatars privado (no hay archivos; la app ya no sube fotos).
--
-- (exercise_words «readable» se queda: la política por ruta es RESTRICTIVE y necesita una permisiva.)
--
-- Rollback: supabase/rollback/20270206120000_security_hardening.down.sql
-- =====================================================================

-- 1. Ranked legacy --------------------------------------------------------------------------------
update public.ranked_legacy_switch
set client_scoring_open = false, changed_at = now(),
    note = 'Cerrado 2026-12-01 (auditoría): el cliente puntuaba sus partidas'
where client_scoring_open;

revoke execute on function public.start_bot_match() from public, anon, authenticated;
revoke execute on function public.finish_bot_match(uuid, integer, integer, integer, boolean) from public, anon, authenticated;
revoke execute on function public.join_human_queue() from public, anon, authenticated;
revoke execute on function public.leave_human_queue() from public, anon, authenticated;
revoke execute on function public.finish_human_match(uuid, integer, integer, integer, boolean) from public, anon, authenticated;

-- 2. Lecciones sólo con corrección del servidor ---------------------------------------------------
create or replace function public.submit_learning_session(p_session_id uuid, p_kind text, p_lesson_id text, p_started_at timestamp with time zone, p_attempts jsonb, p_time_zone text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  v_tz text := public.safe_time_zone(p_time_zone);
  v_client boolean := coalesce(current_setting('role', true), '') in ('authenticated', 'anon');
  v_n integer;
  v_first timestamptz;
begin
  -- Retirada de la ruta antigua de repasos: la app ya no puede guardar un repaso con su propio
  -- veredicto. Los flujos internos (rol service_role) siguen.
  if p_kind = 'review' and v_client then
    raise exception 'legacy_review_retired' using errcode = '42501',
      hint = 'Los repasos se envían por la Edge Function learning-session (submit_review).';
  end if;
  -- Lo mismo para lecciones (2026-12-01): sólo learning_submit_graded (learning-session 'submit'),
  -- que corrige cada respuesta contra la presentación registrada.
  if p_kind = 'lesson' and v_client then
    raise exception 'legacy_lesson_retired' using errcode = '42501',
      hint = 'Las lecciones se envían por la Edge Function learning-session (submit).';
  end if;
  -- Una lección no se termina en menos de 1,5 s por ejercicio desde que el servidor la presentó.
  if p_kind = 'lesson' and not exists (select 1 from public.learning_sessions where id = p_session_id) then
    select count(*), min(presented_at) into v_n, v_first
    from public.exercise_presentations where session_id = p_session_id;
    if v_n > 0 and now() - v_first < make_interval(secs => v_n * 1.5) then
      raise exception 'lesson_too_fast' using errcode = '22023';
    end if;
  end if;
  if auth.uid() is not null and public.srs_v2_enabled() then
    perform public.srs_user_lock(auth.uid(), v_tz);
    perform set_config('polygo.srs_time_zone', v_tz, true);
  end if;
  return public.submit_learning_session_v1(p_session_id, p_kind, p_lesson_id, p_started_at, p_attempts,
                                           p_time_zone);
end;
$function$;

-- 3. profiles: sólo la fila propia ----------------------------------------------------------------
drop policy if exists "profiles readable by signed-in users" on public.profiles;
drop policy if exists "profiles readable by owner" on public.profiles;
create policy "profiles readable by owner" on public.profiles
  for select to authenticated using (id = (select auth.uid()));

-- Marcos de otros jugadores (tabla de posiciones). Sólo el marco: nada privado.
create or replace function public.get_profile_frames(p_ids uuid[])
 returns table(id uuid, frame_id text)
 language sql
 stable
 security definer
 set search_path to ''
as $function$
  select p.id, p.frame_id
  from public.profiles p
  where (select auth.uid()) is not null
    and p.id = any(p_ids[1:200])
    and p.frame_id is not null;
$function$;
revoke execute on function public.get_profile_frames(uuid[]) from public, anon;
grant execute on function public.get_profile_frames(uuid[]) to authenticated;

create or replace function public.is_username_available(p_username text)
 returns boolean
 language sql
 stable
 security definer
 set search_path to ''
as $function$
  select lower(trim(p_username)) ~ '^[a-z0-9_]{3,20}$'
     and not exists (
       select 1 from public.profiles
       where username = lower(trim(p_username)) and id <> coalesce(auth.uid(), '00000000-0000-0000-0000-000000000000'::uuid)
     );
$function$;

-- 4. Tabla de posiciones: la región sólo si el jugador la muestra -------------------------------
create or replace function public.get_leaderboard(p_language_code text default null::text, p_limit integer default 100)
 returns table(user_id uuid, username text, avatar_id text, avatar_path text, region text, language_code text, rating integer, games_played integer, wins integer, "position" bigint)
 language sql
 stable security definer
 set search_path to ''
as $function$
  select l.user_id, p.username, p.avatar_id, p.avatar_path,
    case when p.id = (select auth.uid()) or coalesce(s.show_region, false) then p.region end,
    l.language_code, l.rating, l.games_played, l.wins, l."position"
  from public.leaderboard_ranked(p_language_code) l
  join public.profiles p on p.id = l.user_id
  left join public.user_settings s on s.user_id = l.user_id
  where (select auth.uid()) is not null
  order by l."position"
  limit least(greatest(coalesce(p_limit, 100), 1), 200);
$function$;

-- 5. Bucket de avatares privado -------------------------------------------------------------------
update storage.buckets set public = false where id = 'avatars';
