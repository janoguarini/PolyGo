-- Energía por video AL INSTANTE (sin esperar el aviso de Google), sin perder la verificación.
--
-- Antes: la energía sólo llegaba con el callback SSV de Google (admob-ssv → grant_ad_energy), que
-- puede tardar minutos (y en desarrollo, con videos de prueba, nunca llega).
--
-- Ahora:
--   1. start_ad_watch(): al tocar «Ver video» la app pide un ticket (uno abierto por usuario).
--   2. claim_ad_energy(ticket): cuando el SDK avisa que el video se vio COMPLETO (si se cierra o se
--      sale antes, el SDK no avisa y no hay canje), la app canjea el ticket y la energía se suma ya.
--      Reglas: el ticket es del usuario, vale 10 min, se canjea una sola vez y no antes de 10 s de
--      pedido (un video recompensado no dura menos). Lo decide grant_ad_energy (Plus, llena, límite).
--   3. Cuando después llega el SSV de Google por ese video, grant_ad_energy lo empareja con el canje
--      (no suma otra vez). Si la app no pudo canjear (sin red), el SSV acredita como siempre.
--   4. Anti-abuso: si una cuenta acumula 3 canjes que Google nunca confirmó (más de 30 min), los
--      canjes instantáneos se pausan y esa cuenta vuelve a esperar el SSV.

create table if not exists public.ad_watch_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  claimed_at timestamptz,
  -- transaction_id del SSV de Google que confirmó este canje.
  ssv_transaction text
);
create index if not exists ad_watch_tickets_user_idx on public.ad_watch_tickets (user_id, created_at desc);
alter table public.ad_watch_tickets enable row level security;
-- Sin políticas: sólo se usa desde las funciones de abajo (security definer).
revoke all on public.ad_watch_tickets from anon, authenticated;

create or replace function public.start_ad_watch()
returns uuid
language plpgsql
security definer
set search_path to ''
as $function$
declare
  uid uuid := auth.uid();
  v_id uuid;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  -- Un ticket abierto por usuario: los anteriores sin canjear se descartan.
  delete from public.ad_watch_tickets where user_id = uid and claimed_at is null;
  insert into public.ad_watch_tickets (user_id) values (uid) returning id into v_id;
  return v_id;
end;
$function$;

create or replace function public.claim_ad_energy(p_ticket uuid)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  uid uuid := auth.uid();
  t public.ad_watch_tickets;
  unconfirmed int;
  res jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into t from public.ad_watch_tickets
   where id = p_ticket and user_id = uid for update;
  if not found or t.claimed_at is not null or t.created_at < now() - interval '10 minutes' then
    return jsonb_build_object('status', 'invalid');
  end if;
  if t.created_at > now() - interval '10 seconds' then
    return jsonb_build_object('status', 'too_soon');
  end if;
  -- Canjes viejos que Google nunca confirmó: algo raro, se espera el SSV.
  select count(*) into unconfirmed from public.ad_watch_tickets
   where user_id = uid and claimed_at is not null and ssv_transaction is null
     and claimed_at between now() - interval '24 hours' and now() - interval '30 minutes';
  if unconfirmed >= 3 then
    return jsonb_build_object('status', 'verify');
  end if;
  update public.ad_watch_tickets set claimed_at = now() where id = t.id;
  res := public.grant_ad_energy(uid, 'client:' || t.id::text, 'client', 'energy');
  return res;
end;
$function$;

revoke all on function public.start_ad_watch() from public, anon;
revoke all on function public.claim_ad_energy(uuid) from public, anon;
grant execute on function public.start_ad_watch() to authenticated;
grant execute on function public.claim_ad_energy(uuid) to authenticated;

-- grant_ad_energy: igual que antes, más el emparejamiento del SSV con un canje instantáneo.
create or replace function public.grant_ad_energy(p_user uuid, p_transaction text, p_ad_unit text, p_placement text default 'energy'::text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  cfg jsonb := public.ad_energy_config();
  max_units int := (public.energy_config() ->> 'max')::int;
  used int;
  cur record;
  v_reason text;
  v_ticket uuid;
begin
  if p_placement is distinct from 'energy' then
    raise exception 'invalid_placement' using errcode = '22023';
  end if;
  if not exists (select 1 from public.profiles where id = p_user) then
    raise exception 'unknown_user' using errcode = 'P0002';
  end if;
  -- Un usuario a la vez: dos videos que terminan juntos no se pasan del límite.
  perform pg_advisory_xact_lock(hashtextextended('ad_energy:' || p_user::text, 0));
  if exists (select 1 from public.ad_rewards where transaction_id = p_transaction) then
    return jsonb_build_object('status', 'duplicate');
  end if;

  -- SSV de Google (no un canje de la app): si ya se canjeó ese video al instante, sólo se confirma.
  if p_transaction not like 'client:%' then
    select id into v_ticket from public.ad_watch_tickets
     where user_id = p_user and claimed_at is not null and ssv_transaction is null
       and claimed_at > now() - interval '2 hours'
     order by claimed_at
     limit 1
     for update;
    if v_ticket is not null then
      update public.ad_watch_tickets set ssv_transaction = p_transaction where id = v_ticket;
      insert into public.ad_rewards (transaction_id, user_id, placement, ad_unit, granted, reason)
      values (p_transaction, p_user, 'energy', p_ad_unit, false, 'claimed_instantly');
      return jsonb_build_object(
        'status', 'claimed_instantly',
        'energy', (select out_units from public.energy_now(p_user, now()))
      );
    end if;
  end if;

  select count(*) into used from public.ad_rewards
   where user_id = p_user and granted
     and created_at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc';

  if public.has_plus(p_user) then
    v_reason := 'plus';
  elsif public.has_ad_free(p_user) then
    v_reason := 'ad_free';
  elsif used >= (cfg ->> 'daily_limit')::int then
    v_reason := 'daily_limit';
  else
    insert into public.user_energy (user_id, units, anchor_at)
    values (p_user, max_units, now())
    on conflict (user_id) do nothing;
    perform 1 from public.user_energy where user_id = p_user for update;
    select * into cur from public.energy_now(p_user, now());
    if cur.out_units >= max_units then
      v_reason := 'full';
    else
      update public.user_energy
         set units = least(max_units, cur.out_units + (cfg ->> 'units')::int),
             -- Llena después del premio: el reloj de recarga se detiene (como en energy_now).
             anchor_at = case when cur.out_units + (cfg ->> 'units')::int >= max_units
                              then now() else cur.out_anchor end,
             updated_at = now()
       where user_id = p_user;
      v_reason := 'granted';
    end if;
  end if;

  insert into public.ad_rewards (transaction_id, user_id, placement, ad_unit, granted, reason)
  values (p_transaction, p_user, 'energy', p_ad_unit, v_reason = 'granted', v_reason);

  return jsonb_build_object(
    'status', v_reason,
    'energy', (select out_units from public.energy_now(p_user, now()))
  );
end;
$function$;
