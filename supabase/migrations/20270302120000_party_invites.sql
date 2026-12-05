-- Invitar amigos de la app a una sala (party). El anfitrión toca «Invitar» junto a un amigo: queda una
-- invitación que el amigo ve en el aviso de adentro (llega con el latido de presencia) y, una vez,
-- como notificación push (Edge Function notify-party-invite → claim_party_invite_push).
--
-- Una invitación vive 10 minutos mientras la sala siga abierta. Volver a invitar a la misma persona
-- la renueva (y la vuelve a notificar si pasó más de 1 minuto). Compartir el código por WhatsApp
-- sigue igual.
--
-- Rollback:
--   create or replace function public.ping_presence() ... (versión de 20261101041517_friends_social:
--     devuelve sólo 'invites');
--   drop function if exists public.invite_friend_to_party(text, uuid);
--   drop function if exists public.decline_party_invite(text);
--   drop function if exists public.claim_party_invite_push(uuid, text, uuid);
--   drop function if exists public.live_party_invites(uuid);
--   drop table if exists public.party_invites;

create table if not exists public.party_invites (
  code text not null references public.party_rooms (code) on delete cascade,
  invitee_id uuid not null references public.profiles (id) on delete cascade,
  host_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  notified_at timestamptz,
  declined boolean not null default false,
  primary key (code, invitee_id)
);
create index if not exists party_invites_invitee_idx on public.party_invites (invitee_id, created_at desc);
create index if not exists party_invites_host_idx on public.party_invites (host_id, created_at desc);
alter table public.party_invites enable row level security;
revoke all on public.party_invites from public, anon, authenticated;

-- El anfitrión invita a un amigo a su sala abierta.
create or replace function public.invite_friend_to_party(p_code text, p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  room public.party_rooms;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into room from public.party_rooms where code = upper(trim(p_code));
  if room.code is null or room.closed or room.expires_at <= now() then
    raise exception 'party_not_found' using errcode = 'P0001';
  end if;
  if room.host_id <> uid then
    raise exception 'not_party_host' using errcode = 'P0001';
  end if;
  if p_user_id = uid or not public.are_friends(uid, p_user_id)
     or public.is_blocked_between(uid, p_user_id) then
    raise exception 'not_friends' using errcode = 'P0001';
  end if;
  -- Freno contra el spam: hasta 100 invitaciones por hora.
  if (select count(*) from public.party_invites
      where host_id = uid and created_at > now() - interval '1 hour') >= 100 then
    raise exception 'party_invite_rate_limited' using errcode = 'P0001';
  end if;
  insert into public.party_invites as i (code, invitee_id, host_id)
  values (room.code, p_user_id, uid)
  on conflict (code, invitee_id) do update
    set created_at = now(),
        declined = false,
        notified_at = case when i.notified_at < now() - interval '1 minute' then null
                           else i.notified_at end;
end;
$$;

-- Invitaciones a salas vivas para un usuario (las trae el latido).
create or replace function public.live_party_invites(p_user uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'code', i.code, 'host_id', i.host_id, 'username', p.username, 'avatar_id', p.avatar_id,
      'avatar_path', p.avatar_path, 'frame_id', p.frame_id, 'language_code', r.language_code,
      'created_at', floor(extract(epoch from i.created_at) * 1000)::bigint)
    order by i.created_at desc), '[]'::jsonb)
  from public.party_invites i
  join public.party_rooms r on r.code = i.code
  join public.profiles p on p.id = i.host_id
  where i.invitee_id = p_user and not i.declined
    and i.created_at > now() - interval '10 minutes'
    and not r.closed and r.expires_at > now()
    and not public.is_blocked_between(p_user, i.host_id);
$$;

create or replace function public.decline_party_invite(p_code text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  update public.party_invites set declined = true
  where code = upper(trim(p_code)) and invitee_id = auth.uid();
end;
$$;

-- Para la Edge Function (service_role): marca la invitación como notificada una sola vez y devuelve
-- a quién avisar. Sin tokens si ya se avisó, si la sala cerró o si el invitado apagó los desafíos.
create or replace function public.claim_party_invite_push(p_host uuid, p_code text, p_invitee uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  i public.party_invites;
  room public.party_rooms;
begin
  update public.party_invites set notified_at = now()
  where code = upper(trim(p_code)) and host_id = p_host and invitee_id = p_invitee
    and notified_at is null and not declined and created_at > now() - interval '10 minutes'
  returning * into i;
  select * into room from public.party_rooms where code = i.code;
  if i.code is null or room.code is null or room.closed or room.expires_at <= now()
     or public.is_blocked_between(i.host_id, i.invitee_id)
     or not coalesce((select s.notify_challenges from public.user_settings s
                      where s.user_id = i.invitee_id), true) then
    return jsonb_build_object('tokens', '[]'::jsonb);
  end if;
  return jsonb_build_object(
    'host_username', (select username from public.profiles where id = i.host_id),
    'code', i.code,
    'expires_at', floor(extract(epoch from least(i.created_at + interval '10 minutes',
                                                 room.expires_at)) * 1000)::bigint,
    'language_code', room.language_code,
    'interface_language', (select p.interface_language from public.profiles p where p.id = i.invitee_id),
    'tokens', coalesce((select jsonb_agg(t.token order by t.updated_at desc)
                        from public.push_tokens t where t.user_id = i.invitee_id and t.active),
                       '[]'::jsonb));
end;
$$;

-- El latido trae también las invitaciones a salas (las apps viejas ignoran la clave nueva).
create or replace function public.ping_presence()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  insert into public.user_presence as pr (user_id, last_seen_at) values (uid, now())
  on conflict (user_id) do update set last_seen_at = now();
  return jsonb_build_object(
    'invites', public.live_battle_invites(uid),
    'party_invites', public.live_party_invites(uid));
end;
$$;

revoke all on function public.invite_friend_to_party(text, uuid) from public, anon;
grant execute on function public.invite_friend_to_party(text, uuid) to authenticated;
revoke all on function public.decline_party_invite(text) from public, anon;
grant execute on function public.decline_party_invite(text) to authenticated;
revoke all on function public.live_party_invites(uuid) from public, anon, authenticated;
revoke all on function public.claim_party_invite_push(uuid, text, uuid) from public, anon, authenticated;
grant execute on function public.claim_party_invite_push(uuid, text, uuid) to service_role;
revoke all on function public.ping_presence() from public, anon;
grant execute on function public.ping_presence() to authenticated;
