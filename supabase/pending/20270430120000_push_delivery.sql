-- Entrega de los avisos del servidor y solicitud de amistad.
--
-- Un 200 de Expo no prueba que un aviso llegó: cada teléfono tiene su respuesta y, 15 minutos después, su
-- recibo. Todo lo que manda el servidor pasa por el mismo módulo (shared/pushSend.ts) y queda acá.
--
-- Partes (en orden):
--   1. push_sends y push_problems: cada envío con su resultado, y los errores de configuración (p. ej. que
--      a Expo le falte la clave de Google) bien a la vista en el panel del superadmin.
--   2. push_record_sends / push_claim_receipts / push_record_receipts: lo que usan las funciones.
--   3. push_tokens.time_zone y register_push_device: la hora de cada teléfono, para no sonar de noche.
--   4. Solicitud de amistad: un aviso por solicitud, nunca de 23 a 8; lo que cae de noche sale a las 9.
--      Con el mismo interruptor ('friend_pushes'), los desafíos tampoco suenan de noche.
--   5. push_worker y push_tick(): despierta a la función push-worker sólo si hay algo pendiente. La tarea
--      cada 15 minutos (pg_cron) y pg_net van aparte: supabase/pending/20270430120100_push_schedule.sql.
--
-- Compatibilidad: las apps 1.0.x siguen con register_push_token y las funciones ya publicadas con
-- claim_*_push, que responden igual con el interruptor apagado.
--
-- Vuelta atrás: supabase/rollback/20270430120000_push_delivery.down.sql

insert into public.feature_switches (key) values ('friend_pushes') on conflict do nothing;

-- ---------- 1. cada envío ----------
create table if not exists public.push_sends (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  -- Qué aviso fue: battle_invite, party_invite, friend_request, sale.
  kind text not null check (kind ~ '^[a-z_]{1,40}$'),
  token text not null,
  platform text,
  -- sent: Expo lo aceptó · delivered: Apple o Google lo aceptó · failed: no salió · unknown: sin recibo
  status text not null check (status in ('sent', 'delivered', 'failed', 'unknown')),
  ticket text,
  error text check (char_length(error) <= 80),
  checked_at timestamptz
);
create index if not exists push_sends_waiting_idx on public.push_sends (created_at) where status = 'sent';
create index if not exists push_sends_created_idx on public.push_sends (created_at);

create table if not exists public.push_problems (
  code text not null check (char_length(code) <= 80),
  platform text not null,
  message text,
  times integer not null default 1,
  first_at timestamptz not null default now(),
  last_at timestamptz not null default now(),
  primary key (code, platform)
);
alter table public.push_sends enable row level security;
alter table public.push_problems enable row level security;
revoke all on public.push_sends, public.push_problems from public, anon, authenticated;

/** Un aviso que no salió: da de baja el teléfono muerto o anota el problema de configuración. */
create or replace function public.push_note_error(
  p_token text, p_platform text, p_code text, p_message text, p_sent_at timestamptz)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_code = 'DeviceNotRegistered' then
    -- Si ese teléfono se volvió a registrar después del envío, está vivo.
    update public.push_tokens set active = false, updated_at = now()
     where token = p_token and active and updated_at <= p_sent_at;
  elsif p_code not in ('MessageTooBig', 'MessageRateExceeded') then
    insert into public.push_problems as p (code, platform, message)
    values (left(p_code, 80), coalesce(p_platform, '-'), left(p_message, 300))
    on conflict (code, platform) do update
      set times = p.times + 1, last_at = now(), message = coalesce(excluded.message, p.message);
  end if;
end;
$$;

-- ---------- 2. lo que usan las funciones ----------
/** Guarda la respuesta de Expo por teléfono: [{kind, token, ticket} | {kind, token, error, message}]. */
create or replace function public.push_record_sends(p_rows jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  r record;
  v_platform text;
begin
  for r in select * from jsonb_to_recordset(p_rows)
             as x (kind text, token text, ticket text, error text, message text)
  loop
    select t.platform into v_platform from public.push_tokens t where t.token = r.token;
    insert into public.push_sends (kind, token, platform, status, ticket, error)
    values (r.kind, r.token, v_platform, case when r.ticket is null then 'failed' else 'sent' end,
            r.ticket, left(r.error, 80));
    if r.error is not null then
      perform public.push_note_error(r.token, v_platform, r.error, r.message, now());
    end if;
  end loop;
end;
$$;

/** Envíos de hace 15 minutos o más que esperan su recibo. Expo los guarda un día: después, 'unknown'. */
create or replace function public.push_claim_receipts(p_limit integer default 300)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  rows jsonb;
begin
  update public.push_sends set status = 'unknown', checked_at = now()
   where status = 'sent' and created_at < now() - interval '23 hours';
  with due as (
    select id from public.push_sends
     where status = 'sent' and created_at <= now() - interval '15 minutes'
       and (checked_at is null or checked_at <= now() - interval '10 minutes')
     order by created_at limit least(p_limit, 1000)
     for update skip locked)
  , claimed as (
    update public.push_sends s set checked_at = now() from due where s.id = due.id
    returning s.id, s.ticket)
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'ticket', ticket)), '[]') into rows from claimed;
  -- El registro es para ver qué falla ahora, no un historial.
  delete from public.push_sends where created_at < now() - interval '30 days';
  return rows;
end;
$$;

/** Recibos leídos: [{id, error, message}] (error nulo = Apple o Google lo aceptó). */
create or replace function public.push_record_receipts(p_rows jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  r record;
  s public.push_sends;
begin
  for r in select * from jsonb_to_recordset(p_rows) as x (id bigint, error text, message text)
  loop
    update public.push_sends set
      status = case when r.error is null then 'delivered' else 'failed' end,
      error = left(r.error, 80), checked_at = now()
    where id = r.id and status = 'sent'
    returning * into s;
    if s.id is not null and r.error is not null then
      perform public.push_note_error(s.token, s.platform, r.error, r.message, s.created_at);
    end if;
  end loop;
end;
$$;

/** Panel del superadmin: problemas de la última semana y qué pasó con cada tipo de aviso. */
create or replace function public.admin_push_health()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform admin.assert_superadmin('push_health');
  return jsonb_build_object(
    'problems', (select coalesce(jsonb_agg(jsonb_build_object('code', p.code, 'platform', p.platform,
                   'message', p.message, 'times', p.times, 'last_at', p.last_at) order by p.last_at desc), '[]')
                 from public.push_problems p where p.last_at > now() - interval '7 days'),
    'sends', (select coalesce(jsonb_agg(jsonb_build_object('kind', x.kind, 'platform', x.platform,
                'status', x.status, 'count', x.n) order by x.kind, x.platform, x.status), '[]')
              from (select s.kind, coalesce(s.platform, '-') platform, s.status, count(*) n
                      from public.push_sends s where s.created_at > now() - interval '7 days'
                     group by 1, 2, 3) x));
end;
$$;

-- ---------- 3. la hora de cada teléfono ----------
alter table public.push_tokens add column if not exists time_zone text;

create or replace function public.register_push_device(p_token text, p_platform text, p_time_zone text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.register_push_token(p_token, p_platform);
  update public.push_tokens set
    time_zone = case when public.safe_time_zone(p_time_zone) = p_time_zone then p_time_zone else time_zone end
  where token = p_token and user_id = auth.uid();
end;
$$;

/** Zona horaria: la de su teléfono; si no, la de su última lección. Nula si no se sabe. */
create or replace function public.push_time_zone(p_user uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select t.time_zone from public.push_tokens t
      where t.user_id = p_user and t.active and t.time_zone is not null
      order by t.updated_at desc limit 1),
    (select h.time_zone from public.srs_user_head h
      where h.user_id = p_user and public.safe_time_zone(h.time_zone) = h.time_zone))
$$;

/** ¿Son entre las 23 y las 8 donde está? Sin saber su zona, false. */
create or replace function public.push_is_night(p_user uuid, p_at timestamptz)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(extract(hour from p_at at time zone public.push_time_zone(p_user)) not between 8 and 22, false)
$$;

/** Teléfonos a los que mandarle ahora un aviso de otra persona. Con el interruptor, de noche ninguno. */
create or replace function public.push_targets(p_user uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when public.feature_on('friend_pushes', p_user) and public.push_is_night(p_user, now()) then '[]'::jsonb
    else coalesce((select jsonb_agg(t.token order by t.updated_at desc)
                     from public.push_tokens t where t.user_id = p_user and t.active), '[]'::jsonb)
  end
$$;

-- Iguales que antes: sólo cambia que los teléfonos los da push_targets.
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
    'tokens', public.push_targets(c.invitee_id));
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
    'tokens', public.push_targets(i.invitee_id));
end;
$$;

-- ---------- 4. solicitud de amistad ----------
create table if not exists public.friend_request_pushes (
  requester_id uuid not null references public.profiles (id) on delete cascade,
  addressee_id uuid not null references public.profiles (id) on delete cascade,
  due_at timestamptz not null,
  notified_at timestamptz,
  tries integer not null default 0,
  primary key (requester_id, addressee_id)
);
create index if not exists friend_request_pushes_due_idx on public.friend_request_pushes (due_at)
  where notified_at is null;
alter table public.friend_request_pushes enable row level security;
revoke all on public.friend_request_pushes from public, anon, authenticated;

/**
 * Cuándo puede sonar: ahora, o a las 9 de su mañana si es de noche. Sin saber su zona se manda sólo de
 * 14 a 21 UTC, cuando es de día en América y en Europa.
 */
create or replace function public.push_due_at(p_user uuid, p_at timestamptz)
returns timestamptz
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  tz text := public.push_time_zone(p_user);
  l timestamp := p_at at time zone coalesce(tz, 'UTC');
  opens integer := case when tz is null then 14 else 9 end;
begin
  if (tz is not null and extract(hour from l) between 8 and 22)
     or (tz is null and extract(hour from l) between 14 and 20) then
    return p_at;
  end if;
  return (date_trunc('day', l) + make_interval(hours => opens,
            days => case when extract(hour from l) >= opens then 1 else 0 end)) at time zone coalesce(tz, 'UTC');
end;
$$;

create or replace function public.queue_friend_request_push()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  due timestamptz;
begin
  if new.status <> 'pending' or not public.feature_on('friend_pushes', new.addressee_id) then
    return null;
  end if;
  if tg_op = 'UPDATE' and old.status = 'pending' and old.requester_id = new.requester_id then
    return null;
  end if;
  due := public.push_due_at(new.addressee_id, now());
  -- Cancelar y volver a mandar la solicitud no vuelve a sonar por una semana.
  insert into public.friend_request_pushes as q (requester_id, addressee_id, due_at)
  values (new.requester_id, new.addressee_id, due)
  on conflict (requester_id, addressee_id) do update set due_at = excluded.due_at, notified_at = null, tries = 0
    where q.notified_at is null or q.notified_at < now() - interval '7 days';
  if due <= now() then
    -- Aparte: si no se pudo despertar a la función, la solicitud queda anotada y sale con la tarea de los 15
    -- minutos.
    begin
      perform public.push_tick();
    exception when others then
      raise warning 'queue_friend_request_push (push_tick): %', sqlerrm;
    end;
  end if;
  return null;
exception when others then
  -- Un aviso nunca impide mandar la solicitud.
  raise warning 'queue_friend_request_push: %', sqlerrm;
  return null;
end;
$$;

/** Solicitudes que ya pueden sonar. Quedan marcadas: cada una se avisa una sola vez. */
create or replace function public.push_claim_friend_requests(p_limit integer default 100)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  r record;
  due timestamptz;
  rows jsonb := '[]'::jsonb;
  targets jsonb;
begin
  for r in
    select q.requester_id, q.addressee_id from public.friend_request_pushes q
     where q.notified_at is null and q.due_at <= now()
     order by q.due_at limit least(p_limit, 500)
     for update skip locked
  loop
    due := public.push_due_at(r.addressee_id, now());
    if due > now() then
      -- Se hizo de noche mientras esperaba (o cambió de zona): a la mañana.
      update public.friend_request_pushes q set due_at = due
       where q.requester_id = r.requester_id and q.addressee_id = r.addressee_id;
      continue;
    end if;
    update public.friend_request_pushes q set notified_at = now(), tries = q.tries + 1
     where q.requester_id = r.requester_id and q.addressee_id = r.addressee_id;
    -- Ya la aceptó o la rechazó, se bloquearon o apagó los avisos: no suena.
    if not public.feature_on('friend_pushes', r.addressee_id)
       or not exists (select 1 from public.friendships f where f.requester_id = r.requester_id
                        and f.addressee_id = r.addressee_id and f.status = 'pending')
       or public.is_blocked_between(r.requester_id, r.addressee_id)
       or not coalesce((select s.notify_challenges from public.user_settings s
                         where s.user_id = r.addressee_id), true) then
      continue;
    end if;
    targets := public.push_targets(r.addressee_id);
    if jsonb_array_length(targets) = 0 then
      continue;
    end if;
    rows := rows || jsonb_build_object(
      'requester', r.requester_id, 'addressee', r.addressee_id,
      'name', (select p.username from public.profiles p where p.id = r.requester_id),
      'interface_language', (select p.interface_language from public.profiles p where p.id = r.addressee_id),
      'language_code', (select p.target_language from public.profiles p where p.id = r.addressee_id),
      -- Con el teléfono apagado no espera hasta la madrugada: vence a las 23 (sin zona, en dos horas).
      'ttl', coalesce(
        (select greatest(60, extract(epoch from date_trunc('day', l.t) + interval '23 hours' - l.t))::integer
           from (select now() at time zone public.push_time_zone(r.addressee_id) as t) l
          where l.t is not null), 7200),
      'tokens', targets);
  end loop;
  return rows;
end;
$$;

/** Expo no respondió: se vuelve a intentar a los 15 minutos, tres veces como mucho. */
create or replace function public.push_retry_friend_request(p_requester uuid, p_addressee uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.friend_request_pushes set notified_at = null, due_at = now() + interval '15 minutes'
   where requester_id = p_requester and addressee_id = p_addressee and tries < 3
$$;

-- ---------- 5. despertar a la función ----------
create table if not exists public.push_worker (
  id boolean primary key default true check (id),
  -- Dirección de la función push-worker. Nula: no se llama a nadie.
  url text,
  -- Con esto la función sabe que la llamó la base. Se genera sola y no sale de acá.
  key text not null default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '')
);
insert into public.push_worker (id) values (true) on conflict do nothing;
alter table public.push_worker enable row level security;
revoke all on public.push_worker from public, anon, authenticated;

create or replace function public.push_worker_allowed(p_key text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$ select exists (select 1 from public.push_worker w where w.key = p_key) $$;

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
$$;

/** Llama a push-worker si hay algo pendiente. Dice qué hizo (para comprobarlo a mano). */
create or replace function public.push_tick()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  w public.push_worker;
begin
  if not public.push_work_pending() then
    return 'nothing';
  end if;
  select * into w from public.push_worker;
  if w.url is null or to_regnamespace('net') is null then
    return 'not_configured';
  end if;
  execute 'select net.http_post(url := $1, body := $2, headers := $3, timeout_milliseconds := 20000)'
    using w.url, '{}'::jsonb,
          jsonb_build_object('Content-Type', 'application/json', 'x-push-key', w.key);
  return 'called';
end;
$$;

drop trigger if exists friendships_push on public.friendships;
create trigger friendships_push after insert or update of status, requester_id on public.friendships
  for each row execute function public.queue_friend_request_push();

-- ---------- permisos ----------
do $do$
declare
  f regprocedure;
begin
  foreach f in array array[
    'public.push_note_error(text, text, text, text, timestamptz)', 'public.push_time_zone(uuid)',
    'public.push_is_night(uuid, timestamptz)', 'public.push_targets(uuid)',
    'public.push_due_at(uuid, timestamptz)', 'public.queue_friend_request_push()',
    'public.push_work_pending()', 'public.push_tick()']::regprocedure[]
  loop
    execute format('revoke all on function %s from public, anon, authenticated, service_role', f);
  end loop;
  foreach f in array array[
    'public.push_record_sends(jsonb)', 'public.push_claim_receipts(integer)',
    'public.push_record_receipts(jsonb)', 'public.push_claim_friend_requests(integer)',
    'public.push_retry_friend_request(uuid, uuid)', 'public.push_worker_allowed(text)']::regprocedure[]
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end loop;
end;
$do$;
revoke all on function public.admin_push_health() from public, anon;
grant execute on function public.admin_push_health() to authenticated;
revoke all on function public.register_push_device(text, text, text) from public, anon;
grant execute on function public.register_push_device(text, text, text) to authenticated;
