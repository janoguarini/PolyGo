-- APAGAR la economía de Polys v2 (rollback inmediato, sin DDL). Todo vuelve a funcionar como v1 desde
-- la siguiente llamada. Lo ya acreditado con la v2 queda en el registro (no se quitan Polys).
begin;
update public.poly_economy_settings set v2_from = null, updated_at = now() where id;
select v2_from from public.poly_economy_settings;
commit;
