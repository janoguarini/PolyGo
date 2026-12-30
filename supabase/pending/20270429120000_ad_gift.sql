-- Energía de regalo cuando Google no da ningún video, e interruptores del servidor.
--
-- Partes (en orden):
--   1. feature_switches / feature_on(): off, testers u on, todo en una tabla. Los probadores son los de
--      siempre (coach_testers). Salen apagados. Los avisos nuevos del servidor usan la misma tabla.
--   2. add_energy_units(): la parte de grant_ad_energy que suma energía, sacada aparte. La usan el video
--      (sin cambiar nada de lo que hace) y el regalo.
--   3. ad_gifts, start_ad_gift() y claim_ad_gift(): el regalo, con ticket propio.
--
-- El regalo no pasa por grant_ad_energy (que lo tomaría por un aviso de Google) ni por ad_watch_tickets
-- (un canje sin confirmar frena los videos de la cuenta), y no queda en ad_rewards: no es un video visto.
--
-- Compatibilidad: las apps 1.0.x no llaman a nada de esto. Con el interruptor apagado, start_ad_gift
-- responde 'off' y la app nueva muestra el mensaje de siempre.
--
-- Vuelta atrás: supabase/rollback/20270429120000_ad_gift.down.sql

-- ---------- 1. interruptores del servidor ----------
create table if not exists public.feature_switches (
  key text primary key check (key ~ '^[a-z_]{1,40}$'),
  -- off: como si no existiera · testers: sólo coach_testers · on: todos
  mode text not null default 'off' check (mode in ('off', 'testers', 'on')),
  updated_at timestamptz not null default now()
);
alter table public.feature_switches enable row level security;
revoke all on public.feature_switches from public, anon, authenticated;
insert into public.feature_switches (key) values ('ad_gift') on conflict do nothing;

create or replace function public.feature_on(p_key text, p_user uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select s.mode = 'on' or (s.mode = 'testers'
           and exists (select 1 from public.coach_testers t where t.user_id = p_user))
      from public.feature_switches s where s.key = p_key), false)
$$;
revoke all on function public.feature_on(text, uuid) from public, anon, authenticated;
grant execute on function public.feature_on(text, uuid) to service_role;

-- ---------- 2. sumar energía ----------
/** Suma p_units sin pasar del máximo. false = ya estaba llena. Quien llama decide si corresponde. */
create or replace function public.add_energy_units(p_user uuid, p_units integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  max_units int := (public.energy_config() ->> 'max')::int;
  cur record;
begin
  insert into public.user_energy (user_id, units, anchor_at)
  values (p_user, max_units, now())
  on conflict (user_id) do nothing;
  perform 1 from public.user_energy where user_id = p_user for update;
  select * into cur from public.energy_now(p_user, now());
  if cur.out_units >= max_units then
    return false;
  end if;
  update public.user_energy
     set units = least(max_units, cur.out_units + p_units),
         -- Llena después del premio: el reloj de recarga se detiene (como en energy_now).
         anchor_at = case when cur.out_units + p_units >= max_units then now() else cur.out_anchor end,
         updated_at = now()
   where user_id = p_user;
  return true;
end;
$$;
revoke all on function public.add_energy_units(uuid, integer) from public, anon, authenticated;

-- Igual que en 20270210120000: sólo cambia que la suma la hace add_energy_units.
create or replace function public.grant_ad_energy(p_user uuid, p_transaction text, p_ad_unit text, p_placement text default 'energy'::text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  cfg jsonb := public.ad_energy_config();
  used int;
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
  elsif public.add_energy_units(p_user, (cfg ->> 'units')::int) then
    v_reason := 'granted';
  else
    v_reason := 'full';
  end if;

  insert into public.ad_rewards (transaction_id, user_id, placement, ad_unit, granted, reason)
  values (p_transaction, p_user, 'energy', p_ad_unit, v_reason = 'granted', v_reason);

  return jsonb_build_object(
    'status', v_reason,
    'energy', (select out_units from public.energy_now(p_user, now()))
  );
end;
$function$;

-- ---------- 3. el regalo ----------
create table if not exists public.ad_gifts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  -- Día de esa persona en que se entregó; nulo mientras es sólo un ticket.
  gift_day date,
  granted_at timestamptz,
  -- El código de Google que lo causó (o 'timeout'), para saber qué falla.
  cause text check (char_length(cause) <= 80)
);
-- Uno por día y por cuenta, aunque lleguen dos pedidos a la vez.
create unique index if not exists ad_gifts_one_per_day on public.ad_gifts (user_id, gift_day)
  where gift_day is not null;
alter table public.ad_gifts enable row level security;
revoke all on public.ad_gifts from public, anon, authenticated;

/** Por qué NO le toca un regalo ahora ('off', 'plus', 'ad_free', 'used', 'full'), o null si le toca. */
create or replace function public.ad_gift_blocked(p_user uuid, p_day date)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when not public.feature_on('ad_gift', p_user) then 'off'
    when public.has_plus(p_user) then 'plus'
    when public.has_ad_free(p_user) then 'ad_free'
    -- «>=»: cambiar la zona horaria hacia atrás no da otro.
    when exists (select 1 from public.ad_gifts g where g.user_id = p_user and g.gift_day >= p_day) then 'used'
    when (select out_units from public.energy_now(p_user, now())) >= (public.energy_config() ->> 'max')::int
      then 'full'
  end
$$;

/** Primer intento sin video: pide el ticket. {status: 'ready', ticket} o {status: por qué no}. */
create or replace function public.start_ad_gift(p_time_zone text default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  why text;
  v_id uuid;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  why := public.ad_gift_blocked(uid, (now() at time zone public.coach_time_zone(uid, p_time_zone))::date);
  if why is not null then
    return jsonb_build_object('status', why);
  end if;
  -- Un ticket abierto por persona.
  delete from public.ad_gifts where user_id = uid and gift_day is null;
  insert into public.ad_gifts (user_id) values (uid) returning id into v_id;
  return jsonb_build_object('status', 'ready', 'ticket', v_id);
end;
$$;

/** Segundo intento sin video: entrega el regalo. {status: 'granted' | por qué no | 'invalid', energy}. */
create or replace function public.claim_ad_gift(p_ticket uuid, p_cause text default null, p_time_zone text default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  today date;
  g public.ad_gifts;
  why text;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  -- El mismo candado que los videos: un regalo y un video a la vez no se pisan.
  perform pg_advisory_xact_lock(hashtextextended('ad_energy:' || uid::text, 0));
  today := (now() at time zone public.coach_time_zone(uid, p_time_zone))::date;
  why := public.ad_gift_blocked(uid, today);
  if why is null then
    select * into g from public.ad_gifts
     where id = p_ticket and user_id = uid and gift_day is null and created_at > now() - interval '1 hour'
     for update;
    if not found then
      why := 'invalid';
    elsif public.add_energy_units(uid, (public.ad_energy_config() ->> 'units')::int) then
      update public.ad_gifts set gift_day = today, granted_at = now(), cause = left(p_cause, 80)
       where id = g.id;
      why := 'granted';
    else
      why := 'full';
    end if;
  end if;
  return jsonb_build_object(
    'status', why,
    'energy', (select out_units from public.energy_now(uid, now()))
  );
end;
$$;

revoke all on function public.ad_gift_blocked(uuid, date) from public, anon, authenticated;
revoke all on function public.start_ad_gift(text) from public, anon;
revoke all on function public.claim_ad_gift(uuid, text, text) from public, anon;
grant execute on function public.start_ad_gift(text) to authenticated;
grant execute on function public.claim_ad_gift(uuid, text, text) to authenticated;
