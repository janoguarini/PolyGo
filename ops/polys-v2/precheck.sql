-- Prechequeo de producción para la economía de Polys v2. SÓLO LECTURA: no escribe nada.
-- Correr completo y guardar el resultado. Comparar con ops/polys-v2/expected.json (README, paso 1).

-- 1. Versión de Postgres (las huellas se calcularon con PostgreSQL 17).
select version() as postgres;

-- 2. Huella de cada función que la v2 reemplaza (tiene que coincidir con expected.json).
select f.fn, md5(pg_get_functiondef(f.fn::regprocedure)) as md5
from (values
  ('public.poly_credit(uuid, integer, text, text)'),
  ('public.sync_polys(text)'),
  ('public.get_daily_missions(text)'),
  ('public.claim_mission_reward(text)'),
  ('public.get_friend_daily_missions(text)'),
  ('public.claim_friend_daily_mission(text, text)')
) as f (fn)
order by f.fn;

-- 3. Lo nuevo todavía no existe (todo null / false).
select
  to_regclass('public.poly_economy_settings') as settings,
  to_regclass('public.poly_daily_earnings') as daily_earnings,
  to_regprocedure('public.poly_award(uuid, text, integer, text, text, date)') as poly_award,
  to_regprocedure('public.get_poly_daily(text)') as get_poly_daily,
  to_regprocedure('public.admin_economy(date, date, jsonb)') as admin_economy,
  exists (select 1 from information_schema.columns
          where table_schema = 'public' and table_name = 'poly_transactions'
            and column_name in ('bucket', 'day', 'requested')) as v2_columns;

-- 4. Motivos permitidos de Polys (se esperan 19, incluido 'share').
select pg_get_constraintdef(oid) as reason_check
from pg_constraint where conname = 'poly_transactions_reason_check';

-- 5. Historial de migraciones.
select count(*) as migrations, max(version) as last_version,
  bool_or(version in ('20270119120000', '20270119120100')) as v2_registered
from supabase_migrations.schema_migrations;

-- 6. Dependencias que la v2 y las métricas usan.
select
  to_regprocedure('public.safe_time_zone(text)') is not null as safe_time_zone,
  to_regprocedure('public.local_day_start(text)') is not null as local_day_start,
  to_regprocedure('public.friend_challenge_progress(uuid, text, timestamptz)') is not null as friend_progress,
  to_regprocedure('public.friend_daily_config()') is not null as friend_config,
  to_regprocedure('admin.assert_superadmin(text, jsonb)') is not null as admin_guard,
  to_regprocedure('admin.filtered_users(jsonb, boolean)') is not null as admin_filtered_users;

-- 7. Foto de la economía (para comparar en el postchequeo: no tiene que cambiar).
select
  (select count(*) from public.poly_wallets) as wallets,
  (select coalesce(sum(balance), 0) from public.poly_wallets) as total_balance,
  (select count(*) from public.poly_transactions) as transactions,
  (select coalesce(sum(amount), 0) from public.poly_transactions) as ledger_sum;

-- 8. Línea de base (últimas 4 semanas, fecha de Buenos Aires, sin cuentas internas).
-- 8a. Polys por motivo.
select t.reason, count(*) as rows, sum(t.amount) as polys
from public.poly_transactions t
where t.created_at >= now() - interval '28 days'
  and not exists (select 1 from admin.internal_accounts i where i.user_id = t.user_id)
group by t.reason order by abs(sum(t.amount)) desc;

-- 8b. Polys ganadas por usuario y día (sólo ganancias).
select count(*) as user_days,
  round(avg(x.polys), 1) as avg_per_user_day,
  percentile_cont(0.5) within group (order by x.polys) as median_per_user_day,
  max(x.polys) as max_per_user_day
from (
  select t.user_id, (t.created_at at time zone 'America/Argentina/Buenos_Aires')::date as d, sum(t.amount) as polys
  from public.poly_transactions t
  where t.amount > 0 and t.created_at >= now() - interval '28 days'
    and not exists (select 1 from admin.internal_accounts i where i.user_id = t.user_id)
  group by 1, 2
) x;

-- 8c. Saldo y gastado / generado.
select
  percentile_cont(0.5) within group (order by w.balance) as median_balance,
  percentile_cont(0.9) within group (order by w.balance) as p90_balance,
  (select -sum(amount) from public.poly_transactions where amount < 0 and created_at >= now() - interval '28 days') as spent_28d,
  (select sum(amount) from public.poly_transactions where amount > 0 and created_at >= now() - interval '28 days') as generated_28d
from public.poly_wallets w
where not exists (select 1 from admin.internal_accounts i where i.user_id = w.user_id);
