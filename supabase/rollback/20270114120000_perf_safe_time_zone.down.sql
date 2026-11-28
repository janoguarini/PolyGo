-- Rollback de 20270114120000_perf_safe_time_zone: vuelve a la validación original y borra la copia.
begin;

create or replace function public.safe_time_zone(p_time_zone text)
returns text
language sql
stable
set search_path = ''
as $$
  select coalesce(
    (select name from pg_catalog.pg_timezone_names where name = p_time_zone limit 1),
    'UTC'
  );
$$;

drop table if exists public.time_zone_names;

commit;
