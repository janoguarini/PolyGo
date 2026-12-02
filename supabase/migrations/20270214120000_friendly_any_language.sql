-- Amistosos en cualquier idioma: quien desafía elige el idioma (cualquiera con Ranked), aunque ninguno
-- de los dos lo estudie. Antes el desafío era siempre en el idioma del anfitrión y el amigo tenía que
-- estudiar ese mismo idioma (language_mismatch, que la app mostraba como «no pudimos conectar»).
--
-- * invite_friend_to_battle(p_user_id, p_language) y create_friend_challenge(p_language), nuevas (sin
--   DROP: las de antes quedan y llaman a estas con el idioma que estudia el anfitrión, así las builds
--   de antes siguen igual). Ya no hace falta tener rating en ese idioma: el amistoso no mueve el ELO.
-- * battle_server_challenge_join: sin language_mismatch (el servidor juega en el idioma del desafío
--   y, para quien no tiene rating ahí, con el inicial; ver server/src/supabaseStore.ts getPlayer).
-- * accept_friend_challenge (ruta vieja sin servidor de partidas) no cambia.
--
-- Rollback: volver a crear invite_friend_to_battle(uuid), create_friend_challenge() y
-- battle_server_challenge_join como estaban (20261231150000_friendly_battles_on_server y anteriores);
-- las versiones con idioma pueden quedar (nadie las llama sin la build nueva).

create or replace function public.friendly_language_or_default(p_language text, p_default text)
returns text
language plpgsql
stable
set search_path = ''
as $$
declare
  v text := coalesce(nullif(lower(trim(p_language)), ''), p_default);
begin
  if v is null or not exists (select 1 from public.languages l
                              where l.code = v and l.ranked_available
                                and l.content_status = 'available') then
    raise exception 'language_unavailable' using errcode = '22023';
  end if;
  return v;
end;
$$;

revoke all on function public.friendly_language_or_default(text, text) from public, anon, authenticated;

create function public.create_friend_challenge(p_language text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  prof public.profiles;
  v_language text;
  c public.friend_challenges;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into prof from public.profiles where id = uid;
  if prof.username is null or prof.onboarding_completed_at is null then
    raise exception 'onboarding_required' using errcode = '22023';
  end if;
  v_language := public.friendly_language_or_default(p_language, prof.target_language);
  if (select count(*) from public.friend_challenges
      where host_id = uid and created_at > now() - interval '1 hour') >= 30 then
    raise exception 'match_rate_limited' using errcode = '22023';
  end if;

  update public.friend_challenges set cancelled = true
  where host_id = uid and battle_id is null and not cancelled;

  insert into public.friend_challenges (code, host_id, language_code)
  values (public.new_challenge_code(), uid, v_language)
  returning * into c;
  return jsonb_build_object('code', c.code,
    'expires_at', floor(extract(epoch from c.expires_at) * 1000)::bigint);
end;
$$;

create function public.invite_friend_to_battle(p_user_id uuid, p_language text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  prof public.profiles;
  v_language text;
  c public.friend_challenges;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into prof from public.profiles where id = uid;
  if prof.username is null or prof.onboarding_completed_at is null then
    raise exception 'onboarding_required' using errcode = '22023';
  end if;
  v_language := public.friendly_language_or_default(p_language, prof.target_language);
  if not public.are_friends(uid, p_user_id) or public.is_blocked_between(uid, p_user_id) then
    raise exception 'not_friends' using errcode = '22023';
  end if;
  if (select count(*) from public.friend_challenges
      where host_id = uid and created_at > now() - interval '1 hour') >= 30 then
    raise exception 'match_rate_limited' using errcode = '22023';
  end if;

  -- Un desafío abierto por vez: el anterior (con código o dirigido) se anula.
  update public.friend_challenges set cancelled = true
  where host_id = uid and battle_id is null and not cancelled;

  insert into public.friend_challenges (code, host_id, language_code, invitee_id)
  values (public.new_challenge_code(), uid, v_language, p_user_id)
  returning * into c;
  return jsonb_build_object('code', c.code,
    'expires_at', floor(extract(epoch from c.expires_at) * 1000)::bigint);
end;
$$;

-- Las de antes (builds instaladas): mismo comportamiento con el idioma que estudia el anfitrión.
create or replace function public.create_friend_challenge()
returns jsonb
language sql
security definer
set search_path = ''
as $$ select public.create_friend_challenge(null::text) $$;

create or replace function public.invite_friend_to_battle(p_user_id uuid)
returns jsonb
language sql
security definer
set search_path = ''
as $$ select public.invite_friend_to_battle(p_user_id, null::text) $$;

revoke all on function public.create_friend_challenge(text) from public, anon;
revoke all on function public.invite_friend_to_battle(uuid, text) from public, anon;
grant execute on function public.create_friend_challenge(text) to authenticated, service_role;
grant execute on function public.invite_friend_to_battle(uuid, text) to authenticated, service_role;

create or replace function public.battle_server_challenge_join(p_code text, p_guest uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  prof public.profiles;
  c public.friend_challenges;
begin
  select * into prof from public.profiles where id = p_guest;
  if prof.username is null or prof.onboarding_completed_at is null then
    raise exception 'onboarding_required' using errcode = '22023';
  end if;
  select * into c from public.friend_challenges where code = upper(trim(p_code));
  if c.code is null then
    raise exception 'challenge_not_found' using errcode = 'P0002';
  end if;
  if c.battle_id is not null then
    raise exception 'challenge_taken' using errcode = '22023';
  end if;
  if c.host_id = p_guest then
    raise exception 'own_challenge' using errcode = '22023';
  end if;
  if public.is_blocked_between(p_guest, c.host_id) or (c.invitee_id is not null and c.invitee_id <> p_guest) then
    raise exception 'challenge_not_found' using errcode = 'P0002';
  end if;
  if c.cancelled or c.declined or c.expires_at < now() then
    raise exception 'challenge_expired' using errcode = '22023';
  end if;
  -- Sin language_mismatch: se juega en el idioma del desafío aunque el amigo estudie otro.
  return jsonb_build_object('host_id', c.host_id, 'language_code', c.language_code);
end;
$$;
