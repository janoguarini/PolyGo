-- Definición EXACTA de public.sync_polys en producción (pg_get_functiondef), leída en el prechequeo
-- del 2026-11-29. md5 = 4ed2dee19dd5202d2519d8187860ad1d. Igual a la del repo salvo un comentario
-- ("El bloqueo serializa…"). La usa rollback.sql para dejarla tal cual estaba.
CREATE OR REPLACE FUNCTION public.sync_polys(p_time_zone text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  uid uuid := auth.uid();
  tz text := public.safe_time_zone(p_time_zone);
  ready boolean;
  e record;
  got integer;
  granted jsonb := '[]'::jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  insert into public.poly_wallets (user_id) values (uid) on conflict do nothing;
  select initialized into ready from public.poly_wallets where user_id = uid for update;

  if not ready then
    insert into public.poly_transactions (user_id, amount, reason, ref)
    select uid, 0, x.reason, x.ref from public.poly_earnings(uid, tz) x
    on conflict do nothing;
    update public.poly_wallets set initialized = true where user_id = uid;
  else
    for e in select * from public.poly_earnings(uid, tz) loop
      got := public.poly_credit(uid, e.amount, e.reason, e.ref);
      if got > 0 then
        granted := granted || jsonb_build_object('reason', e.reason, 'ref', e.ref, 'amount', got);
      end if;
    end loop;
  end if;

  return jsonb_build_object(
    'balance', (select balance from public.poly_wallets where user_id = uid),
    'granted', granted);
end;
$function$;
