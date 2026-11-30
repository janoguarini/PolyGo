-- Energía por video (AdMob recompensado). Decisiones del dueño (docs/ADMOB_TECHNICAL_AUDIT.md):
-- 3 por día UTC, sólo si la energía está por debajo del máximo, y nunca para Plus ni «Sin
-- publicidad» (excluyen todo, también los recompensados).
--
-- La app NUNCA acredita energía. Cuando el video termina, Google llama a la Edge Function admob-ssv
-- (verificación del lado del servidor, firmada con ECDSA). La función comprueba la firma y llama a
-- grant_ad_energy con service_role. Una transacción de Google cuenta una sola vez
-- (ad_rewards.transaction_id es la clave): un reintento de Google no suma de nuevo.
--
-- - ad_energy_config(): espejo de shared/adRewards.ts (un test compara ambos).
-- - grant_ad_energy(): sólo service_role. Suma 1 unidad como consume_lesson_energy la resta
--   (fila bloqueada, energy_now con la hora del servidor, misma ancla de recarga).
-- - get_ad_energy_status(): para la app (cuántos videos quedan hoy). No da energía.
--
-- Rollback: drop function public.get_ad_energy_status(); drop function public.grant_ad_energy(uuid,
--   text, text, text); drop function public.ad_energy_config(); drop table public.ad_rewards;

create table if not exists public.ad_rewards (
  transaction_id text primary key check (length(transaction_id) between 1 and 200),
  user_id uuid not null references public.profiles (id) on delete cascade,
  placement text not null check (placement in ('energy', 'skin')),
  ad_unit text not null,
  -- true = sumó energía; false = válido pero sin premio (límite del día, llena, Plus…), ver reason.
  granted boolean not null,
  reason text not null check (reason in ('granted', 'daily_limit', 'full', 'plus', 'ad_free')),
  created_at timestamptz not null default now()
);

create index if not exists ad_rewards_user_day_idx on public.ad_rewards (user_id, created_at desc);

alter table public.ad_rewards enable row level security;
revoke all on public.ad_rewards from anon, authenticated;
grant select on public.ad_rewards to authenticated;
drop policy if exists "ad rewards readable by owner" on public.ad_rewards;
create policy "ad rewards readable by owner" on public.ad_rewards
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.ad_energy_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object('daily_limit', 3, 'units', 1)
$$;
grant execute on function public.ad_energy_config() to authenticated;

/**
 * Acredita (o no) la energía de un video verificado por Google. Idempotente por transacción.
 * Devuelve {status: 'granted' | 'duplicate' | 'daily_limit' | 'full' | 'plus' | 'ad_free', energy}.
 */
create or replace function public.grant_ad_energy(
  p_user uuid, p_transaction text, p_ad_unit text, p_placement text default 'energy'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  cfg jsonb := public.ad_energy_config();
  max_units int := (public.energy_config() ->> 'max')::int;
  used int;
  cur record;
  v_reason text;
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
$$;
revoke all on function public.grant_ad_energy(uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.grant_ad_energy(uuid, text, text, text) to service_role;

/** Videos de energía que le quedan hoy (día UTC) al usuario de la sesión. */
create or replace function public.get_ad_energy_status()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'limit', (public.ad_energy_config() ->> 'daily_limit')::int,
    'used', count(*)::int,
    'remaining', greatest(0, (public.ad_energy_config() ->> 'daily_limit')::int - count(*)::int)
  )
  from public.ad_rewards
  where user_id = (select auth.uid()) and granted
    and created_at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc'
$$;
revoke all on function public.get_ad_energy_status() from public, anon;
grant execute on function public.get_ad_energy_status() to authenticated;
