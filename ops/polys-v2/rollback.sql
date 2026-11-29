-- Rollback completo de la economía de Polys v2 (métricas + v2) en producción.
-- GENERADO por ops/polys-v2/build.mjs: no editar a mano. Ver ops/polys-v2/README.md.
--
-- ANTES, lo inmediato y sin DDL: ops/polys-v2/deactivate.sql (v2_from = null). Esto deshace además
-- las funciones, tablas y columnas. Saldos e historial de Polys quedan intactos.
begin;
do $guard$ begin
  if to_regclass('public.poly_economy_settings') is null then
    raise exception 'guardia: la v2 no está aplicada';
  end if;
  if (select v2_from from public.poly_economy_settings where id) is not null then
    raise exception 'guardia: primero apagar la v2 (deactivate.sql)';
  end if;
end $guard$;

drop function if exists public.admin_economy(date, date, jsonb);

-- Rollback de supabase/pending/20270119120000_polys_economy_v2.sql.
--
-- Primero, lo inmediato y sin DDL (deja todo como v1 al instante):
--   update public.poly_economy_settings set v2_from = null, updated_at = now();
--
-- Este archivo, además, devuelve las funciones a su forma anterior y quita lo agregado.
-- Saldos e historial quedan intactos: las filas de poly_transactions con los motivos nuevos
-- ('lesson', 'review', 'ranked_match') se conservan como historial y por eso el check de motivos
-- no se achica. Se pierden las columnas bucket/day/requested (detalle de los topes) y el contador
-- poly_daily_earnings.
-- Generado desde las migraciones originales (cuerpos textuales).


-- ---------- poly_credit ----------
create or replace function public.poly_credit(p_user uuid, p_amount integer, p_reason text, p_ref text)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.poly_transactions (user_id, amount, reason, ref)
  values (p_user, p_amount, p_reason, p_ref)
  on conflict (user_id, reason, ref) do nothing;
  if not found then
    return 0;
  end if;
  insert into public.poly_wallets as w (user_id, balance) values (p_user, p_amount)
  on conflict (user_id) do update set balance = w.balance + excluded.balance, updated_at = now();
  return p_amount;
end;
$$;

-- ---------- sync_polys (sin el regalo, como quedó tras 20261231130000) ----------
-- prechequeo 2026-11-29: igual al repo salvo el comentario «El bloqueo serializa…»
CREATE OR REPLACE FUNCTION public.sync_polys(p_time_zone text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  uid uuid := auth.uid();
  tz text := public.safe_time_zone(p_time_zone);
  ready boolean;
  e record;
  got integer;
  granted jsonb := '[]'::jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  insert into public.poly_wallets (user_id) values (uid) on conflict do nothing;
  select initialized into ready from public.poly_wallets where user_id = uid for update;

  if not ready then
    insert into public.poly_transactions (user_id, amount, reason, ref)
    select uid, 0, x.reason, x.ref from public.poly_earnings(uid, tz) x
    on conflict do nothing;
    update public.poly_wallets set initialized = true where user_id = uid;
  else
    for e in select * from public.poly_earnings(uid, tz) loop
      got := public.poly_credit(uid, e.amount, e.reason, e.ref);
      if got > 0 then
        granted := granted || jsonb_build_object('reason', e.reason, 'ref', e.ref, 'amount', got);
      end if;
    end loop;
  end if;

  return jsonb_build_object(
    'balance', (select balance from public.poly_wallets where user_id = uid),
    'granted', granted);
end;
$function$;

-- ---------- get_daily_missions ----------
create or replace function public.get_daily_missions(p_time_zone text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  tz text := public.safe_time_zone(p_time_zone);
  today date := (now() at time zone public.safe_time_zone(p_time_zone))::date;
  missions jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select jsonb_agg(m || jsonb_build_object(
           'progress', least(p.v, (m ->> 'target')::int),
           'done', p.v >= (m ->> 'target')::int) order by ord)
  into missions
  from jsonb_array_elements(public.daily_missions_for(uid, today)) with ordinality as e (m, ord)
  cross join lateral (select public.mission_progress(uid, m ->> 'id', today, tz) as v) p;

  return jsonb_build_object(
    'date', today,
    'missions', missions,
    'all_done', not exists (select 1 from jsonb_array_elements(missions) x where not (x ->> 'done')::boolean),
    'claimed', exists (select 1 from public.user_mission_rewards where user_id = uid and mission_date = today),
    'freezes', coalesce((select available from public.user_streak_freezes where user_id = uid), 0),
    'max_freezes', 2);
end;
$$;

-- ---------- claim_mission_reward ----------
create or replace function public.claim_mission_reward(p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  state jsonb;
  today date;
  cfg jsonb := public.poly_config();
  roll double precision := random();
  prize integer;
  weekly integer := 0;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  state := public.get_daily_missions(p_time_zone);
  if not (state ->> 'all_done')::boolean then
    raise exception 'missions_incomplete' using errcode = '22023';
  end if;
  today := (state ->> 'date')::date;
  insert into public.user_mission_rewards (user_id, mission_date)
  values (uid, today)
  on conflict do nothing;
  if not found then
    raise exception 'already_claimed' using errcode = '22023';
  end if;

  prize := case
    when roll < (cfg -> 'chest' ->> 'jackpotChance')::float then (cfg -> 'chest' ->> 'jackpot')::int
    else (cfg -> 'chest' ->> 'min')::int
      + floor(random() * ((cfg -> 'chest' ->> 'max')::int - (cfg -> 'chest' ->> 'min')::int + 1))::int
  end;
  perform public.poly_credit(uid, prize, 'chest', today::text);

  if (select count(*) from public.user_mission_rewards
      where user_id = uid and date_trunc('week', mission_date) = date_trunc('week', today))
     >= (cfg -> 'weekly' ->> 'days')::int then
    weekly := public.poly_credit(uid, (cfg -> 'weekly' ->> 'bonus')::int, 'weekly',
      to_char(today, 'IYYY-IW'));
  end if;

  return jsonb_build_object(
    'polys', prize,
    'jackpot', prize = (cfg -> 'chest' ->> 'jackpot')::int,
    'weekly_bonus', weekly,
    'balance', (select balance from public.poly_wallets where user_id = uid),
    'freezes', coalesce((select available from public.user_streak_freezes where user_id = uid), 0));
end;
$$;

-- ---------- get_friend_daily_missions ----------
create or replace function public.get_friend_daily_missions(p_time_zone text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  day_start timestamptz := public.local_day_start(p_time_zone);
  day_ref text := to_char(now() at time zone public.safe_time_zone(p_time_zone), 'YYYY-MM-DD');
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  return jsonb_build_object(
    'date', day_ref,
    'ends_at', floor(extract(epoch from day_start + interval '1 day') * 1000)::bigint,
    'challenges', (
      select jsonb_agg(jsonb_build_object(
          'id', cfg ->> 'id',
          'target', (cfg ->> 'target')::int,
          'reward', (cfg ->> 'reward')::int,
          'progress', least(public.friend_challenge_progress(uid, cfg ->> 'id', day_start),
                            (cfg ->> 'target')::int),
          'claimed', exists (select 1 from public.poly_transactions t
                             where t.user_id = uid and t.reason = 'friend_challenge'
                               and t.ref = (cfg ->> 'id') || ':' || day_ref),
          'friends_done', done.total,
          'friends', done.sample) order by ord)
      from jsonb_array_elements(public.friend_daily_config()) with ordinality as x (cfg, ord)
      cross join lateral (
        select count(*)::int as total,
          coalesce(jsonb_path_query_array(
            jsonb_agg(jsonb_build_object('user_id', p.id, 'username', p.username,
              'avatar_id', p.avatar_id, 'avatar_path', p.avatar_path) order by p.username),
            '$[0 to 4]'), '[]'::jsonb) as sample
        from public.friend_ids(uid) fr
        join public.profiles p on p.id = fr.friend_id
        where fr.open_stats
          and public.friend_challenge_progress(fr.friend_id, cfg ->> 'id', day_start)
              >= (cfg ->> 'target')::int
      ) done));
end;
$$;

-- ---------- claim_friend_daily_mission ----------
create or replace function public.claim_friend_daily_mission(p_id text, p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  cfg jsonb;
  credited integer;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select c into cfg from jsonb_array_elements(public.friend_daily_config()) c where c ->> 'id' = p_id;
  if cfg is null then
    raise exception 'challenge_not_found' using errcode = 'P0002';
  end if;
  if public.friend_challenge_progress(uid, p_id, public.local_day_start(p_time_zone))
     < (cfg ->> 'target')::int then
    raise exception 'challenge_incomplete' using errcode = '22023';
  end if;
  credited := public.poly_credit(uid, (cfg ->> 'reward')::int, 'friend_challenge',
    p_id || ':' || to_char(now() at time zone public.safe_time_zone(p_time_zone), 'YYYY-MM-DD'));
  if credited = 0 then
    raise exception 'already_claimed' using errcode = '22023';
  end if;
  return jsonb_build_object('polys', credited,
    'balance', (select balance from public.poly_wallets where user_id = uid));
end;
$$;

drop function if exists public.get_poly_daily(text);
drop function if exists public.poly_daily_view(uuid, date, text);
drop function if exists public.poly_earnings_v2(uuid, text);
drop function if exists public.poly_missions_state(uuid, date, text);
drop function if exists public.poly_mission_metric(uuid, text, date, text);
drop function if exists public.poly_daily_missions_for(uuid, date);
drop function if exists public.poly_combo_dominates(jsonb, jsonb);
drop function if exists public.poly_ranked_valid(uuid, timestamptz, text);
drop function if exists public.poly_award(uuid, text, integer, text, text, date);
drop function if exists public.poly_daily_config();
drop function if exists public.poly_v2_active();
drop function if exists public.poly_v2_from();
drop table if exists public.poly_daily_earnings;
drop table if exists public.poly_economy_settings;
drop index if exists public.poly_transactions_user_day_idx;
alter table public.poly_transactions
  drop constraint if exists poly_transactions_requested_check,
  drop constraint if exists poly_transactions_bucket_day_check,
  drop constraint if exists poly_transactions_bucket_check,
  drop column if exists requested,
  drop column if exists day,
  drop column if exists bucket;

revoke all on function public.poly_credit(uuid, integer, text, text) from public, anon, authenticated;
revoke all on function public.sync_polys(text) from public, anon;
grant execute on function public.sync_polys(text) to authenticated;
revoke all on function public.get_daily_missions(text) from public, anon;
grant execute on function public.get_daily_missions(text) to authenticated;
revoke all on function public.claim_mission_reward(text) from public, anon;
grant execute on function public.claim_mission_reward(text) to authenticated;
revoke all on function public.get_friend_daily_missions(text) from public, anon;
grant execute on function public.get_friend_daily_missions(text) to authenticated;
revoke all on function public.claim_friend_daily_mission(text, text) from public, anon;
grant execute on function public.claim_friend_daily_mission(text, text) to authenticated;

delete from supabase_migrations.schema_migrations where version in ('20270119120000', '20270119120100');
commit;
