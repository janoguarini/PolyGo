-- =====================================================================
-- «Temporada Beta» pasa a llamarse «Temporada 1» y termina el 1 de junio de 2027 (23:59:59, Buenos Aires).
--
-- ESTADO: APLICADA en producción el 2026-12-31 (historial 345).
--
-- Es la misma temporada (mismo id): no cambian rangos, historial ni premios. La app nueva traduce el
-- nombre; la 1.0.0 y la 1.0.1 lo muestran tal cual está acá. No se cierra sola: después de esa fecha,
-- public.close_season(id) entrega los premios.
-- Rollback: supabase/rollback/20270502120000_season_1.down.sql
-- =====================================================================
do $$
begin
  update public.seasons
     set name = 'Temporada 1', ends_at = '2027-06-01T23:59:59-03:00'
   where status = 'active' and name in ('Temporada Beta', 'Temporada 1');
  if not found then
    raise exception 'season_1: no hay una temporada activa llamada «Temporada Beta»';
  end if;
end $$;
