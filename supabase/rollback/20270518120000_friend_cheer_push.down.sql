-- Vuelta atrás de 20270518120000_friend_cheer_push. No borra felicitaciones.
-- Casi siempre alcanza con apagar: update public.feature_switches set mode = 'off' where key = 'friend_cheer_push';
-- push-worker sin estas funciones sigue con sus otros pasos.

drop trigger if exists friend_cheers_push on public.friend_cheers;

-- Como las dejaron 20270516120000_friend_cheers y 20270510120000_streak_lock_alert.
create or replace function public.get_received_cheers()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with me as (
    select u.id from (select (select auth.uid()) as id) u
    where u.id is not null and public.feature_on('friend_cheers', u.id)
  ),
  mine as (
    select c.id, c.from_user, c.kind
    from me
    join public.friend_cheers c on c.to_user = me.id and c.thanked_at is null
      and c.created_at > now() - interval '7 days'
    join public.friend_ids(me.id) f on f.friend_id = c.from_user
    join public.profiles p on p.id = c.from_user and p.username is not null
  ),
  people as (select m.from_user, max(m.id) as last_id from mine m group by m.from_user)
  select case when (select count(*) from people) > 0 then jsonb_build_object(
    'last_id', (select max(last_id) from people),
    'people', (select count(*) from people),
    'kind', (select m.kind from mine m order by m.id desc limit 1),
    'faces', (select jsonb_agg(jsonb_build_object('user_id', p.id, 'username', p.username,
                'avatar_id', p.avatar_id, 'avatar_path', p.avatar_path, 'frame_id', p.frame_id)
                order by x.last_id desc)
              from (select * from people order by last_id desc limit 2) x
              join public.profiles p on p.id = x.from_user)) end
$$;

create or replace function public.push_work_pending()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.push_sends
                  where status = 'sent' and created_at <= now() - interval '15 minutes')
      or exists (select 1 from public.friend_request_pushes where notified_at is null and due_at <= now())
      or exists (select 1 from public.streak_alerts_due(now()))
      or exists (select 1 from public.streak_alerts_ending(now()))
$$;

drop function if exists public.push_retry_friend_cheer(uuid);
drop function if exists public.push_claim_friend_cheers(integer, timestamptz);
drop function if exists public.queue_friend_cheer_push();
drop function if exists public.friend_cheers_to_push(uuid, bigint, timestamptz);
drop function if exists public.friend_cheer_push_due(uuid, timestamptz);
drop table if exists public.friend_cheer_pushes;
delete from public.feature_switches where key = 'friend_cheer_push';
