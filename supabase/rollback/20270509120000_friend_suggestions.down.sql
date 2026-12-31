-- Vuelta atrás de 20270509120000_friend_suggestions: búsqueda sólo por el comienzo y sin sugerencias (la app no las muestra).

drop function if exists public.get_friend_suggestions();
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
              else left(public.player_search_key(p.username), length(q)) = q end)
    and not public.is_blocked_between(uid, p.id)
  order by public.player_search_key(p.username) = q desc, length(p.username), p.username
  limit 20;
end;
$function$;
