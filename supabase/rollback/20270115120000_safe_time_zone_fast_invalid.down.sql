-- Rollback de 20270115120000_safe_time_zone_fast_invalid: vuelve al fallback lento de 20270114120000
-- (tabla primero; si no está, pg_timezone_names) y quita la función de refresco. La tabla se conserva.
-- LOCAL: no aplicado.
begin;

create or replace function public.safe_time_zone(p_time_zone text)
returns text
language sql
stable
set search_path = ''
as $$
  select coalesce(
    (select t.name from public.time_zone_names t where t.name = p_time_zone),
    (select name from pg_catalog.pg_timezone_names where name = p_time_zone limit 1),
    'UTC'
  );
$$;

drop function if exists public.refresh_time_zone_names();

commit;
