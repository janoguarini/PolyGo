-- Sala 1 vs 1 con código: el amigo entra, esperan juntos, el anfitrión elige idioma y dificultad y la
-- arranca; al terminar vuelven a la sala y juegan otra con el MISMO código. Hasta ahora un código
-- servía para una sola partida (battle_id) y vencía a los 15 minutos fijos.
--
-- * friend_challenge_busy(battle_id): el código está «tomado» sólo mientras su última partida sigue en
--   curso (no terminada ni cancelada; una partida colgada de hace más de 10 minutos no cuenta).
-- * battle_server_challenge_host / _join, start_friendly_battle y set_friend_challenge_language: usan
--   eso en vez de «battle_id is not null». start_friendly_battle apunta battle_id a la partida nueva
--   (cada partida sigue siendo un amistoso propio: historial y misiones de amigos por partida).
-- * Vencimiento deslizante: mientras el anfitrión sigue en la sala (el servidor de partidas lo anuncia
--   y la app consulta friend_challenge_status), expires_at se corre a 15 minutos desde ahora.
-- * cancel_friend_challenge: también anula un código que ya jugó (sala cerrada).
--
-- Builds viejas: siguen igual (su código juega una partida; el servidor sólo arma la sala si la app
-- la pide con challenge:host lobby).
--
-- Rollback: supabase/rollback/20270305120000_friend_challenge_rooms.down.sql (las 6 funciones como
-- estaban y DROP de friend_challenge_busy).

create function public.friend_challenge_busy(p_battle_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select p_battle_id is not null and exists (
    select 1 from public.battles b
    where b.id = p_battle_id
      and b.status not in ('completed', 'forfeited', 'cancelled')
      and coalesce(b.started_at, b.created_at) > now() - interval '10 minutes');
$$;
revoke all on function public.friend_challenge_busy(uuid) from public, anon, authenticated;

create or replace function public.battle_server_challenge_host(p_code text, p_host uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  c public.friend_challenges;
begin
  -- Sigue vigente mientras el anfitrión está: se corre el vencimiento (sólo si no venció ni se anuló).
  update public.friend_challenges
  set seen_at = now(),
      expires_at = case when not cancelled and not declined and expires_at >= now()
                        then greatest(expires_at, now() + interval '15 minutes')
                        else expires_at end
  where code = upper(trim(p_code)) and host_id = p_host
  returning * into c;
  if c.code is null then
    raise exception 'challenge_not_found' using errcode = 'P0002';
  end if;
  if public.friend_challenge_busy(c.battle_id) then
    raise exception 'challenge_taken' using errcode = '22023';
  end if;
  if c.declined then
    raise exception 'challenge_declined' using errcode = '22023';
  end if;
  if c.cancelled or c.expires_at < now() then
    raise exception 'challenge_expired' using errcode = '22023';
  end if;
  return jsonb_build_object(
    'language_code', c.language_code,
    'invitee_id', c.invitee_id,
    'expires_at', floor(extract(epoch from c.expires_at) * 1000)::bigint);
end;
$$;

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
  if public.friend_challenge_busy(c.battle_id) then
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
  return jsonb_build_object('host_id', c.host_id, 'language_code', c.language_code);
end;
$$;

create or replace function public.start_friendly_battle(
  p_battle_id uuid,
  p_code text,
  p_host uuid,
  p_guest uuid,
  p_protocol_version smallint
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  c public.friend_challenges;
begin
  if p_host is null or p_guest is null or p_host = p_guest then
    raise exception 'invalid_players' using errcode = '22023';
  end if;
  select * into c from public.friend_challenges where code = upper(trim(p_code)) for update;
  if c.code is null or c.host_id <> p_host
     or (c.invitee_id is not null and c.invitee_id <> p_guest) then
    raise exception 'challenge_not_found' using errcode = 'P0002';
  end if;
  -- Reintento del mismo guardado: nada que hacer.
  if c.battle_id = p_battle_id then
    return;
  end if;
  -- Otra partida de la sala mientras la anterior sigue en curso: no.
  if public.friend_challenge_busy(c.battle_id) then
    raise exception 'challenge_taken' using errcode = '22023';
  end if;

  insert into public.battles (id, language_code, season_id, mode, is_ranked, status, protocol_version, started_at)
  select p_battle_id, c.language_code, s.id, 'word_rush', false, 'in_progress', p_protocol_version, now()
  from (select 1) as one
  left join public.seasons s on s.status = 'active'
  on conflict (id) do nothing;

  insert into public.battle_players (battle_id, slot, user_id, rating_before)
  select p_battle_id, v.slot, v.user_id, r.rating
  from (values (1::smallint, p_host), (2::smallint, p_guest)) as v (slot, user_id)
  left join public.player_ratings r on r.user_id = v.user_id and r.language_code = c.language_code
  on conflict do nothing;

  update public.friend_challenges
  set battle_id = p_battle_id, guest_id = p_guest,
      expires_at = greatest(expires_at, now() + interval '15 minutes')
  where code = c.code;
end;
$$;

create or replace function public.friend_challenge_status(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  c public.friend_challenges;
begin
  if auth.uid() is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  -- La app del anfitrión consulta mientras está en la sala: se corre el vencimiento.
  update public.friend_challenges
  set seen_at = now(),
      expires_at = case when not cancelled and not declined and expires_at >= now()
                        then greatest(expires_at, now() + interval '15 minutes')
                        else expires_at end
  where code = upper(trim(p_code)) and host_id = auth.uid()
  returning * into c;
  if c.code is null then
    raise exception 'challenge_not_found' using errcode = 'P0002';
  end if;
  return jsonb_build_object(
    'status', case when c.battle_id is not null then 'matched'
                   when c.declined then 'declined'
                   when c.cancelled or c.expires_at < now() then 'expired'
                   else 'waiting' end,
    'battle_id', c.battle_id);
end;
$$;

create or replace function public.cancel_friend_challenge(p_code text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  update public.friend_challenges set cancelled = true
  where code = upper(trim(p_code)) and host_id = auth.uid()
    and not public.friend_challenge_busy(battle_id);
end;
$$;

create or replace function public.set_friend_challenge_language(p_code text, p_language text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  c public.friend_challenges;
  v_language text;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into c from public.friend_challenges
  where code = upper(trim(p_code)) and host_id = uid
  for update;
  if c.code is null or c.invitee_id is not null then
    raise exception 'challenge_not_found' using errcode = 'P0002';
  end if;
  if public.friend_challenge_busy(c.battle_id) then
    raise exception 'challenge_taken' using errcode = '22023';
  end if;
  if c.cancelled or c.declined or c.expires_at < now() then
    raise exception 'challenge_expired' using errcode = '22023';
  end if;
  v_language := public.friendly_language_or_default(p_language, null);
  update public.friend_challenges set language_code = v_language where code = c.code;
  return jsonb_build_object('code', c.code, 'language_code', v_language);
end;
$$;
