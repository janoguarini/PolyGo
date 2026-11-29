-- Prueba de humo en UNA sola sentencia (para herramientas que sólo devuelven el último resultado,
-- como el MCP de Supabase). Mismas comprobaciones que smoke.sql, como janotester.
-- Termina SIEMPRE con un error a propósito («SMOKE_RESULT …») que trae los resultados: el error
-- deshace la transacción entera, así que no queda nada escrito (ni Polys ni el interruptor encendido).
do $smoke$
declare
  tester constant uuid := '41ee39d6-cce1-404b-aef7-adbf93cb6cd9';
  tz constant text := 'America/Argentina/Buenos_Aires';
  r jsonb := '{}'::jsonb;
begin
  if not exists (select 1 from public.profiles where id = tester) then
    raise exception 'SMOKE: no existe la cuenta janotester';
  end if;
  perform set_config('request.jwt.claim.sub', tester::text, true);

  -- 1. Apagada: todo como antes.
  execute 'set local role authenticated';
  r := r || jsonb_build_object(
    'apagada_sync_sin_daily', (public.sync_polys(tz) -> 'daily') is null,
    'apagada_get_poly_daily_inactivo', (public.get_poly_daily(tz) ->> 'active')::boolean = false,
    'apagada_misiones_v1', (public.get_daily_missions(tz) ->> 'version') = '1');
  execute 'reset role';

  -- 2. Encendida sólo dentro de esta transacción (se deshace con el error del final).
  update public.poly_economy_settings set v2_from = now() - interval '1 second';
  execute 'set local role authenticated';
  r := r || jsonb_build_object(
    'encendida_sync_tope_150', (public.sync_polys(tz) -> 'daily' -> 'total' ->> 'cap') = '150',
    'encendida_get_poly_daily_activo', (public.get_poly_daily(tz) ->> 'active')::boolean,
    'encendida_misiones_3_ranuras',
      (select jsonb_agg(m ->> 'slot' order by m ->> 'slot')
       from jsonb_array_elements(public.get_daily_missions(tz) -> 'missions') m)
      = '["combo", "compete", "learn"]'::jsonb,
    'encendida_amigos_sin_polys',
      (select bool_and((c ->> 'reward')::int = 0)
       from jsonb_array_elements(public.get_friend_daily_missions(tz) -> 'challenges') c));
  execute 'reset role';

  raise exception 'SMOKE_RESULT %', r;
end
$smoke$;
