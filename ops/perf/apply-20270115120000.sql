-- Aplicación en producción de 20270115120000_safe_time_zone_fast_invalid (envoltorio + guardias + historial).
-- PREPARADO 2026-11-28, NO EJECUTADO. Guardias según el estado leído en prod: md5 safe_time_zone 219eb4e1…, tabla 598 = pg_timezone_names, historial 171.
begin;
do $guard$ begin
  if md5(pg_get_functiondef('public.safe_time_zone(text)'::regprocedure)) <> '219eb4e11b9d1936e427c313acdd9552' then raise exception 'guardia: safe_time_zone no es la de 20270114120000'; end if;
  if to_regclass('public.time_zone_names') is null then raise exception 'guardia: falta time_zone_names (20270114120000 no aplicada)'; end if;
  if to_regprocedure('public.refresh_time_zone_names()') is not null then raise exception 'guardia: refresh_time_zone_names ya existe'; end if;
  if exists (select 1 from supabase_migrations.schema_migrations where version = '20270115120000') then raise exception 'guardia: versión ya registrada'; end if;
end $guard$;
-- safe_time_zone sin camino lento: un nombre que no está en public.time_zone_names devuelve 'UTC'
-- directamente, en vez de volver a recorrer pg_timezone_names (≈257 ms medidos en producción: una entrada
-- inválida repetida era una amplificación de CPU barata para quien quisiera saturar la base).
--
-- Contrato (igual que la función original de 20261029021909): devuelve p_time_zone si es EXACTAMENTE el
-- nombre de una zona de pg_timezone_names; si no (null, '', mayúsculas distintas, 'UTC+3', basura), 'UTC'.
-- Es equivalente mientras time_zone_names == pg_timezone_names. Esta migración lo garantiza al aplicarse y
-- deja refresh_time_zone_names() para resincronizar después de actualizar Postgres (tzdata):
--   select public.refresh_time_zone_names();   -- service_role / SQL Editor; idempotente
-- La resincronización es en los DOS sentidos: agrega zonas nuevas y quita las que tzdata eliminó (si no,
-- safe_time_zone devolvería un nombre que AT TIME ZONE rechaza).
-- Rollback: supabase/rollback/20270115120000_safe_time_zone_fast_invalid.down.sql

create or replace function public.refresh_time_zone_names()
returns table (added integer, removed integer)
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_added integer;
  v_removed integer;
begin
  insert into public.time_zone_names (name)
  select z.name from pg_catalog.pg_timezone_names z
  on conflict do nothing;
  get diagnostics v_added = row_count;

  delete from public.time_zone_names t
  where not exists (select 1 from pg_catalog.pg_timezone_names z where z.name = t.name);
  get diagnostics v_removed = row_count;

  return query select v_added, v_removed;
end;
$$;

revoke all on function public.refresh_time_zone_names() from public, anon, authenticated;
grant execute on function public.refresh_time_zone_names() to service_role;

-- Copia exacta antes de cambiar el contrato de la búsqueda.
select * from public.refresh_time_zone_names();

do $$
begin
  if exists (
    select name from pg_catalog.pg_timezone_names
    except select name from public.time_zone_names
  ) or exists (
    select name from public.time_zone_names
    except select name from pg_catalog.pg_timezone_names
  ) then
    raise exception 'time_zone_names no coincide con pg_timezone_names';
  end if;
end;
$$;

create or replace function public.safe_time_zone(p_time_zone text)
returns text
language sql
stable
set search_path = ''
as $$
  select coalesce(
    (select t.name from public.time_zone_names t where t.name = p_time_zone),
    'UTC'
  );
$$;
insert into supabase_migrations.schema_migrations (version, name) values ('20270115120000', 'safe_time_zone_fast_invalid');
commit;
