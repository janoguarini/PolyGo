-- Estado de producción ANTES de 20270114120000_perf_safe_time_zone (leído 2026-11-28, proyecto wtymosvsymzoosxscnxi).
-- md5(pg_get_functiondef) = 734fd2e5e4d4b22d3932f3bc80b9676d · sin public.time_zone_names · historial 170 (máx 20270113120000)
-- Backup físico previo: 2404511232 COMPLETED 2026-11-28T13:12:39Z.
CREATE OR REPLACE FUNCTION public.safe_time_zone(p_time_zone text)
 RETURNS text
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  select coalesce(
    (select name from pg_catalog.pg_timezone_names where name = p_time_zone limit 1),
    'UTC'
  );
$function$
