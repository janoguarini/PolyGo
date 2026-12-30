-- Vuelta atrás de 20270430120000_push_delivery. Primero, la de 20270430120100_push_schedule. Los teléfonos
-- registrados se conservan (se pierde sólo su zona horaria) y el registro de envíos se borra.
drop trigger if exists friendships_push on public.friendships;

create or replace function public.claim_battle_invite_push(p_host uuid, p_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  c public.friend_challenges;
begin
  update public.friend_challenges set notified_at = now()
  where code = upper(trim(p_code)) and host_id = p_host and notified_at is null
    and invitee_id is not null and battle_id is null and not cancelled and expires_at > now()
  returning * into c;
  if c.code is null or public.is_blocked_between(c.host_id, c.invitee_id)
     or not coalesce((select s.notify_challenges from public.user_settings s
                      where s.user_id = c.invitee_id), true) then
    return jsonb_build_object('tokens', '[]'::jsonb);
  end if;
  return jsonb_build_object(
    'host_username', (select username from public.profiles where id = c.host_id),
    'code', c.code,
    'expires_at', floor(extract(epoch from c.expires_at) * 1000)::bigint,
    'language_code', c.language_code,
    'interface_language', (select p.interface_language from public.profiles p where p.id = c.invitee_id),
    -- Partidas terminadas entre los dos: cuántas ganó cada uno (los empates no cuentan).
    'h2h', (
      select jsonb_build_object(
        'host_wins', count(*) filter (where h.result = 'win'),
        'invitee_wins', count(*) filter (where i.result = 'win'))
      from public.battle_players h
      join public.battle_players i on i.battle_id = h.battle_id and i.user_id = c.invitee_id
      join public.battles b on b.id = h.battle_id and b.status = 'completed'
      where h.user_id = c.host_id),
    'tokens', coalesce((select jsonb_agg(t.token order by t.updated_at desc)
                        from public.push_tokens t where t.user_id = c.invitee_id and t.active),
                       '[]'::jsonb));
end;
$$;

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

drop function if exists public.push_tick();
drop function if exists public.push_work_pending();
drop function if exists public.push_worker_allowed(text);
drop function if exists public.push_retry_friend_request(uuid, uuid);
drop function if exists public.push_claim_friend_requests(integer);
drop function if exists public.queue_friend_request_push();
drop function if exists public.push_due_at(uuid, timestamptz);
drop function if exists public.push_targets(uuid);
drop function if exists public.push_is_night(uuid, timestamptz);
drop function if exists public.push_time_zone(uuid);
drop function if exists public.register_push_device(text, text, text);
drop function if exists public.admin_push_health();
drop function if exists public.push_record_receipts(jsonb);
drop function if exists public.push_claim_receipts(integer);
drop function if exists public.push_record_sends(jsonb);
drop function if exists public.push_note_error(text, text, text, text, timestamptz);
drop table if exists public.push_worker;
drop table if exists public.friend_request_pushes;
drop table if exists public.push_problems;
drop table if exists public.push_sends;
alter table public.push_tokens drop column if exists time_zone;
delete from public.feature_switches where key = 'friend_pushes';
