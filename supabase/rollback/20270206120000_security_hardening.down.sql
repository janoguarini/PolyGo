-- Rollback de 20270206120000_security_hardening: deja todo como estaba antes (2026-12-01).
-- OJO: reabre los agujeros de la auditoría. Usar sólo si algo se rompió y mientras se corrige.

update public.ranked_legacy_switch
set client_scoring_open = true, changed_at = now(), note = 'Rollback de security_hardening'
where not client_scoring_open;
grant execute on function public.start_bot_match() to authenticated;
grant execute on function public.finish_bot_match(uuid, integer, integer, integer, boolean) to authenticated;
grant execute on function public.join_human_queue() to authenticated;
grant execute on function public.leave_human_queue() to authenticated;
grant execute on function public.finish_human_match(uuid, integer, integer, integer, boolean) to authenticated;

create or replace function public.submit_learning_session(p_session_id uuid, p_kind text, p_lesson_id text, p_started_at timestamp with time zone, p_attempts jsonb, p_time_zone text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  v_tz text := public.safe_time_zone(p_time_zone);
begin
  -- Retirada de la ruta antigua de repasos: la app ya no puede guardar un repaso con su propio
  -- veredicto. Los flujos internos (rol service_role) siguen.
  if p_kind = 'review' and coalesce(current_setting('role', true), '') in ('authenticated', 'anon') then
    raise exception 'legacy_review_retired' using errcode = '42501',
      hint = 'Los repasos se envían por la Edge Function learning-session (submit_review).';
  end if;
  if auth.uid() is not null and public.srs_v2_enabled() then
    perform public.srs_user_lock(auth.uid(), v_tz);
    perform set_config('polygo.srs_time_zone', v_tz, true);
  end if;
  return public.submit_learning_session_v1(p_session_id, p_kind, p_lesson_id, p_started_at, p_attempts,
                                           p_time_zone);
end;
$function$;

drop policy if exists "profiles readable by owner" on public.profiles;
drop policy if exists "profiles readable by signed-in users" on public.profiles;
create policy "profiles readable by signed-in users" on public.profiles
  for select to authenticated using (true);
-- get_profile_frames se deja (la app nueva la usa; no expone nada privado).

create or replace function public.is_username_available(p_username text)
 returns boolean
 language sql
 stable
 security invoker
 set search_path to ''
as $function$
  select lower(trim(p_username)) ~ '^[a-z0-9_]{3,20}$'
     and not exists (
       select 1 from public.profiles
       where username = lower(trim(p_username)) and id <> coalesce(auth.uid(), '00000000-0000-0000-0000-000000000000'::uuid)
     );
$function$;

create or replace function public.get_leaderboard(p_language_code text default null::text, p_limit integer default 100)
 returns table(user_id uuid, username text, avatar_id text, avatar_path text, region text, language_code text, rating integer, games_played integer, wins integer, "position" bigint)
 language sql
 stable security definer
 set search_path to ''
as $function$
  select l.user_id, p.username, p.avatar_id, p.avatar_path, p.region,
    l.language_code, l.rating, l.games_played, l.wins, l."position"
  from public.leaderboard_ranked(p_language_code) l
  join public.profiles p on p.id = l.user_id
  where (select auth.uid()) is not null
  order by l."position"
  limit least(greatest(coalesce(p_limit, 100), 1), 200);
$function$;

update storage.buckets set public = true where id = 'avatars';

delete from supabase_migrations.schema_migrations where version = '20270206120000';
