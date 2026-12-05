-- Salas (party, tipo Kahoot): quien tiene PolyGo Plus crea una sala con un código; se une cualquiera
-- (gratis) hasta 50 personas y el anfitrión la arranca. La partida es la misma de Ranked (Arcade, 60 s)
-- y la juega el servidor de partidas en memoria (server/src/partyBattle.ts): sin ELO ni bots, y el
-- resultado no se guarda en battles (ranking y podio al final, en la app). La base sólo guarda la sala
-- (para el código, el idioma y quién es el anfitrión) y controla Plus al crearla y al abrirla.
--
-- * create_party_room(p_language): la app del anfitrión (requiere Plus: plus_required).
-- * close_party_room(p_code): el anfitrión la cierra al salir.
-- * lookup_game_code(p_code): «Tengo un código» sabe si es una sala o un desafío a un amigo.
-- * battle_server_party_host(p_code, p_host): sólo el servidor de partidas (service_role).
--
-- Rollback: drop function public.battle_server_party_host(text, uuid), public.lookup_game_code(text),
-- public.close_party_room(text), public.create_party_room(text); drop table public.party_rooms.

create table public.party_rooms (
  code text primary key,
  host_id uuid not null references public.profiles (id) on delete cascade,
  language_code text not null references public.languages (code),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '2 hours',
  closed boolean not null default false
);
create index party_rooms_host_idx on public.party_rooms (host_id, created_at);
alter table public.party_rooms enable row level security;
revoke all on public.party_rooms from anon, authenticated;

/** Código de sala: el mismo alfabeto que los desafíos, sin chocar con ninguno de los dos. */
create function public.new_party_code()
returns text
language plpgsql
volatile
set search_path = ''
as $$
declare
  v_code text;
begin
  loop
    v_code := public.new_challenge_code();
    exit when not exists (select 1 from public.party_rooms r where r.code = v_code);
  end loop;
  return v_code;
end;
$$;

create function public.create_party_room(p_language text default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  prof public.profiles;
  v_language text;
  r public.party_rooms;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into prof from public.profiles where id = uid;
  if prof.username is null or prof.onboarding_completed_at is null then
    raise exception 'onboarding_required' using errcode = '22023';
  end if;
  if not public.has_plus(uid) then
    raise exception 'plus_required' using errcode = '42501';
  end if;
  v_language := public.friendly_language_or_default(p_language, prof.target_language);
  if (select count(*) from public.party_rooms
      where host_id = uid and created_at > now() - interval '1 hour') >= 30 then
    raise exception 'match_rate_limited' using errcode = '22023';
  end if;

  -- Una sala abierta por anfitrión: la anterior se cierra.
  update public.party_rooms set closed = true where host_id = uid and not closed;

  insert into public.party_rooms (code, host_id, language_code)
  values (public.new_party_code(), uid, v_language)
  returning * into r;
  return jsonb_build_object('code', r.code,
    'language_code', r.language_code,
    'expires_at', floor(extract(epoch from r.expires_at) * 1000)::bigint);
end;
$$;

create function public.close_party_room(p_code text)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.party_rooms set closed = true
  where code = upper(trim(p_code)) and host_id = auth.uid() and not closed;
$$;

/** 'party' (sala abierta), 'challenge' (desafío a un amigo) o null (no existe). */
create function public.lookup_game_code(p_code text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when exists (select 1 from public.party_rooms r
                 where r.code = upper(trim(p_code)) and not r.closed and r.expires_at > now())
      then 'party'
    when exists (select 1 from public.friend_challenges c where c.code = upper(trim(p_code)))
      then 'challenge'
    else null
  end;
$$;

/** El servidor de partidas confirma que la sala es del anfitrión, sigue abierta y que él tiene Plus. */
create function public.battle_server_party_host(p_code text, p_host uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  r public.party_rooms;
begin
  select * into r from public.party_rooms where code = p_code;
  if r.code is null or r.host_id <> p_host or r.closed or r.expires_at <= now() then
    raise exception 'party_not_found' using errcode = '22023';
  end if;
  if not public.has_plus(p_host) then
    raise exception 'plus_required' using errcode = '42501';
  end if;
  return jsonb_build_object('language_code', r.language_code,
    'expires_at', floor(extract(epoch from r.expires_at) * 1000)::bigint);
end;
$$;

revoke all on function public.new_party_code() from public, anon, authenticated;
revoke all on function public.create_party_room(text) from public, anon;
grant execute on function public.create_party_room(text) to authenticated;
revoke all on function public.close_party_room(text) from public, anon;
grant execute on function public.close_party_room(text) to authenticated;
revoke all on function public.lookup_game_code(text) from public, anon;
grant execute on function public.lookup_game_code(text) to authenticated;
revoke all on function public.battle_server_party_host(text, uuid) from public, anon, authenticated;
grant execute on function public.battle_server_party_host(text, uuid) to service_role;
