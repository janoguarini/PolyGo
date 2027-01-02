-- Vuelta atrás de 20270521120000_collector_first_chest: con star_chests prendido, Coleccionista no paga a
-- nadie, haya abierto cofres o no. Lo ya cobrado se conserva y no se vuelve a pagar.
do $rollback$
declare
  v_def text := pg_get_functiondef('public.poly_earnings(uuid, text)'::regprocedure);
  v_old constant text := '(select public.feature_on(''star_chests'', p_user)));';
  v_new constant text := '(select public.feature_on(''star_chests'', p_user))
    and exists (select 1 from public.poly_transactions c where c.user_id = p_user and c.reason = ''star_chest''));';
begin
  if strpos(v_def, v_new) = 0 then
    raise exception 'poly_earnings no tiene el cambio: revisar antes de volver atrás';
  end if;
  execute replace(v_def, v_new, v_old);
end;
$rollback$;
