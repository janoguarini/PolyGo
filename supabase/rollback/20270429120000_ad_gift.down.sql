-- Vuelta atrás de 20270429120000_ad_gift. La energía ya regalada se conserva; se pierde el registro de quién
-- la recibió. Las apps nuevas siguen con el mensaje de siempre cuando no hay video.
drop function if exists public.claim_ad_gift(uuid, text, text);
drop function if exists public.start_ad_gift(text);
drop function if exists public.ad_gift_blocked(uuid, date);
drop table if exists public.ad_gifts;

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

drop function if exists public.add_energy_units(uuid, integer);
drop function if exists public.feature_on(text, uuid);
drop table if exists public.feature_switches;
