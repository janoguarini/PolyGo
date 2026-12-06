-- =====================================================================
-- Ajuste de rendimiento 2026-12-05 (auditoría de índices sobre producción).
--
-- Resultado de la auditoría: casi todas las búsquedas por usuario ya tienen índice (ninguna tabla con
-- user_id/host_id/… sin índice al frente, salvo season_reward_grants). Lo que sigue es lo único que
-- encontró trabajo de más:
--
-- 1) srs_v2_rung_for_mode y srs_v2_target_rung: funciones puras (un CASE, sin tablas). Tenían
--    `set search_path`, y una función SQL con SET no se puede "inlinear": Postgres la llama como
--    función aparte una vez por fila (≈60.000 llamadas por repaso). review_item_candidates('en'):
--    1.099 ms → 298 ms con el CASE en línea (mismas 23.077 filas, medido en prod en solo lectura).
--    Seguridad: el cuerpo no nombra tablas ni funciones de usuario; los operadores de text se
--    resuelven en pg_catalog, que siempre se busca primero. El asesor marcará
--    function_search_path_mutable en estas dos: es a propósito.
--
-- 2) Índices nuevos (tablas chicas hoy; quedan listos para cuando crezcan):
--    · curriculum_units (language_code, level, position) publicado: la consulta del camino de
--      Aprender filtra por idioma y ordena por nivel y posición; sólo había índice por course_code.
--    · season_reward_grants (user_id): al borrar una cuenta, la cascada recorría la tabla entera.
--    · curriculum_route_units (unit_id) y user_cosmetics (item_id): claves foráneas sin índice.
--
-- No se borra ningún índice "sin usar" (ver perf-migration-pending: sin tráfico real la estadística
-- no vale). Rollback: supabase/rollback/20270303120000_index_and_inline_tuning.down.sql.
-- =====================================================================

alter function public.srs_v2_rung_for_mode(text, text) reset search_path;
alter function public.srs_v2_target_rung(text, text) reset search_path;

create index if not exists curriculum_units_language_path_idx
  on public.curriculum_units (language_code, level, position)
  where is_published;

create index if not exists season_reward_grants_user_idx
  on public.season_reward_grants (user_id);

create index if not exists curriculum_route_units_unit_idx
  on public.curriculum_route_units (unit_id);

create index if not exists user_cosmetics_item_idx
  on public.user_cosmetics (item_id);
