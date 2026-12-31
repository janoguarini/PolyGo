-- =====================================================================
-- Agregar amigos: sugerencias por amigos en común y búsqueda por cualquier parte del nombre.
--
-- ESTADO: APLICADA en producción el 2026-12-31 (historial 353). Rollback: supabase/rollback/20270509120000_friend_suggestions.down.sql.
--
--   * get_friend_suggestions(): amigos de mis amigos, con CUÁNTOS amigos tenemos en común. Nunca dice
--     quiénes son: así no se revela la lista de amigos de nadie.
--   * No sugiere a quien ya tuvo una solicitud conmigo (pendiente, aceptada, rechazada o sacada) ni a
--     bloqueados.
--   * search_players(): misma firma; encuentra el texto en cualquier parte del nombre, no sólo al principio.
--   * Compatible con las apps 1.0.x. La app nueva sin esta migración no muestra sugerencias.
-- =====================================================================

CREATE OR REPLACE FUNCTION public.search_players(p_query text)
 RETURNS TABLE(user_id uuid, username text, avatar_id text, avatar_path text, frame_id text, rating integer, placed boolean, state text)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  uid uuid := auth.uid();
  raw text := upper(regexp_replace(coalesce(p_query, ''), '\s', '', 'g'));
  code text;
  q text := public.player_search_key(ltrim(btrim(coalesce(p_query, '')), '@'));
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if raw ~ '^PG-?[A-Z0-9]{6}$' then
    code := 'PG-' || right(raw, 6);
  elsif length(q) < 2 then
    return;
  end if;

  return query
  select p.id, p.username, p.avatar_id, p.avatar_path, p.frame_id,
    r.rating, coalesce(r.wins, 0) > 0, public.friendship_state(uid, p.id)
  from public.profiles p
  left join public.player_ratings r on r.user_id = p.id and r.language_code = p.target_language
  where p.id <> uid
    and p.username is not null
    and p.onboarding_completed_at is not null
    and (case when code is not null then p.public_code = code
              else position(q in public.player_search_key(p.username)) > 0 end)
    and not public.is_blocked_between(uid, p.id)
  -- Primero el nombre exacto, después los que empiezan así y al final los que lo tienen en el medio.
  order by public.player_search_key(p.username) = q desc,
    left(public.player_search_key(p.username), length(q)) = q desc, length(p.username), p.username
  limit 20;
end;
$function$;

create or replace function public.get_friend_suggestions()
returns table (user_id uuid, username text, avatar_id text, avatar_path text, frame_id text,
  rating integer, placed boolean, mutual integer)
language plpgsql
stable security definer
set search_path to ''
as $function$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  return query
  with common as (
    select theirs.friend_id as other, count(*)::integer as n
    from public.friend_ids(uid) mine
    cross join lateral public.friend_ids(mine.friend_id) theirs
    where theirs.friend_id <> uid
    group by theirs.friend_id
  )
  select p.id, p.username, p.avatar_id, p.avatar_path, p.frame_id,
    r.rating, coalesce(r.wins, 0) > 0, c.n
  from common c
  join public.profiles p on p.id = c.other
  left join public.player_ratings r on r.user_id = p.id and r.language_code = p.target_language
  where p.username is not null
    and p.onboarding_completed_at is not null
    and not exists (
      select 1 from public.friendships f
      where (f.requester_id = uid and f.addressee_id = p.id)
         or (f.requester_id = p.id and f.addressee_id = uid))
    and not public.is_blocked_between(uid, p.id)
  order by c.n desc, p.username
  limit 10;
end;
$function$;
revoke all on function public.get_friend_suggestions() from public, anon;
grant execute on function public.get_friend_suggestions() to authenticated, service_role;
