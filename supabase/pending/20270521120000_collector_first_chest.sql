-- =====================================================================
-- Coleccionista deja de pagar recién cuando la persona abre su primer cofre de estrellas.
--
-- ESTADO: PENDIENTE (sin aplicar). Vuelta atrás: supabase/rollback/20270521120000_collector_first_chest.down.sql
--
-- Hasta acá alcanzaba con tener prendido star_chests: al pasarlo a «on», la 1.0.x dejaba de cobrar sus
-- niveles sin poder abrir cofres. Ahora también hace falta un movimiento 'star_chest' de esa persona.
--
--   * Sin cofres abiertos (toda la 1.0.x): cobra Coleccionista como siempre.
--   * Con el primero abierto: sus niveles nuevos no pagan. Lo ya cobrado no se toca.
--   * Quien pasa a la 1.1.0 puede haber cobrado los dos por las mismas estrellas: está aceptado. Cada nivel y
--     cada cofre se paga una sola vez por la clave única de poly_transactions (user_id, reason, ref).
--   * Con el interruptor apagado nadie abre cofres, así que Coleccionista vuelve a pagar a todos, como antes.
--
-- poly_earnings sólo la usa sync_polys. No cambia su firma ni ninguna otra rama. Requiere
-- 20270505120000_star_chests. Se puede aplicar dos veces.
-- =====================================================================
do $migration$
declare
  v_def text := pg_get_functiondef('public.poly_earnings(uuid, text)'::regprocedure);
  v_old constant text := '(select public.feature_on(''star_chests'', p_user)));';
  v_new constant text := '(select public.feature_on(''star_chests'', p_user))
    and exists (select 1 from public.poly_transactions c where c.user_id = p_user and c.reason = ''star_chest''));';
begin
  if strpos(v_def, v_new) > 0 then
    return; -- ya aplicada
  end if;
  if length(v_def) - length(replace(v_def, v_old, '')) <> length(v_old) then
    raise exception 'poly_earnings no tiene la forma esperada: revisar antes de aplicar';
  end if;
  execute replace(v_def, v_old, v_new);
end;
$migration$;
