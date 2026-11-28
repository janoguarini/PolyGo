-- Aplicación en producción de 20270114120000_perf_safe_time_zone (envoltorio + guardia + historial).
begin;
do $guard$ begin
  if md5(pg_get_functiondef('public.safe_time_zone(text)'::regprocedure)) <> '734fd2e5e4d4b22d3932f3bc80b9676d' then raise exception 'guardia: safe_time_zone cambió desde la auditoría'; end if;
  if to_regclass('public.time_zone_names') is not null then raise exception 'guardia: time_zone_names ya existe'; end if;
  if exists (select 1 from supabase_migrations.schema_migrations where version = '20270114120000') then raise exception 'guardia: versión ya registrada'; end if;
end $guard$;
-- Rendimiento: public.safe_time_zone() validaba la zona leyendo pg_catalog.pg_timezone_names, una vista que
-- Postgres arma en cada llamada recorriendo los ~600 archivos de zonas: medido en producción (2026-11-28,
-- EXPLAIN ANALYZE) = 257 ms por llamada. La usan 21 funciones (misiones, resumen, repaso, rachas, envío
-- de lecciones...), algunas dos veces, y local_day_start() la llama dos veces más. Las 5 RPC que carga el
-- inicio sumaban 765 ms de CPU de base para un solo usuario.
--
-- Arreglo: copia de los nombres válidos en una tabla con clave primaria (búsqueda por índice, <0,1 ms).
-- Semántica idéntica: si el nombre no está en la copia (p. ej. una zona agregada por una actualización
-- de tzdata posterior a esta migración), se consulta pg_timezone_names como antes; el resultado es el
-- mismo en todos los casos, sólo cambia el costo del camino feliz.
--
-- Mantenimiento tras actualizar Postgres (opcional, sólo acelera zonas nuevas):
--   insert into public.time_zone_names(name) select name from pg_catalog.pg_timezone_names on conflict do nothing;
-- Rollback: supabase/rollback/20270114120000_perf_safe_time_zone.down.sql

create table if not exists public.time_zone_names (
  name text primary key
);

comment on table public.time_zone_names is
  'Copia de pg_timezone_names para validar zonas horarias por índice (ver safe_time_zone). Sólo lectura.';

insert into public.time_zone_names (name)
select name from pg_catalog.pg_timezone_names
on conflict do nothing;

-- Sólo lectura para la API: las funciones que llaman a safe_time_zone son SECURITY INVOKER en algunos casos.
alter table public.time_zone_names enable row level security;
drop policy if exists "time zone names are public" on public.time_zone_names;
create policy "time zone names are public" on public.time_zone_names
  for select to anon, authenticated using (true);
revoke insert, update, delete, truncate, references, trigger on public.time_zone_names from anon, authenticated;
grant select on public.time_zone_names to anon, authenticated;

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
insert into supabase_migrations.schema_migrations (version, name) values ('20270114120000', 'perf_safe_time_zone');
commit;
