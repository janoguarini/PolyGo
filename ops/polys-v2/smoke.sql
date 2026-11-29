-- Prueba de humo en producción con la cuenta interna janotester. TODO dentro de una transacción que
-- termina en ROLLBACK: no queda nada escrito (ni Polys, ni el interruptor encendido).
-- Correr de una sola vez. Cada «ok» tiene que dar true.
begin;

-- Como la app: rol authenticated con el JWT de janotester.
set local role authenticated;
select set_config('request.jwt.claim.sub', '41ee39d6-cce1-404b-aef7-adbf93cb6cd9', true);

-- 1. Con la v2 apagada todo responde como antes.
select 'apagada: sync_polys sin daily' as check_name, (public.sync_polys('America/Argentina/Buenos_Aires') -> 'daily') is null as ok
union all
select 'apagada: get_poly_daily inactivo', (public.get_poly_daily('America/Argentina/Buenos_Aires') ->> 'active')::boolean = false
union all
select 'apagada: misiones versión 1', (public.get_daily_missions('America/Argentina/Buenos_Aires') ->> 'version') = '1';

-- 2. Encendida sólo dentro de esta transacción (nadie más la ve: no se confirma).
reset role;
update public.poly_economy_settings set v2_from = now() - interval '1 second';
set local role authenticated;
select set_config('request.jwt.claim.sub', '41ee39d6-cce1-404b-aef7-adbf93cb6cd9', true);

select 'encendida: sync_polys trae daily con tope 150' as check_name,
  (public.sync_polys('America/Argentina/Buenos_Aires') -> 'daily' -> 'total' ->> 'cap') = '150' as ok
union all
select 'encendida: get_poly_daily activo', (public.get_poly_daily('America/Argentina/Buenos_Aires') ->> 'active')::boolean
union all
select 'encendida: misiones versión 2 con 3 ranuras',
  (select jsonb_agg(m ->> 'slot' order by m ->> 'slot')
   from jsonb_array_elements(public.get_daily_missions('America/Argentina/Buenos_Aires') -> 'missions') m)
  = '["combo", "compete", "learn"]'::jsonb
union all
select 'encendida: misiones de Amigos sin Polys',
  (select bool_and((c ->> 'reward')::int = 0)
   from jsonb_array_elements(public.get_friend_daily_missions('America/Argentina/Buenos_Aires') -> 'challenges') c);

rollback;

-- Comprobación final (fuera de la transacción): el interruptor sigue apagado.
select v2_from is null as still_off from public.poly_economy_settings;
