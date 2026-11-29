-- Aplicó supabase/migrations/20270120130000_poly_iap.sql en producción el 2026-11-29 (Comprar Polys).
-- Una sola transacción: guardia + migración + historial. Si algo no coincide, aborta sin dejar nada.
-- Rollback: ver el encabezado de la migración (drop de las 2 funciones y del índice).
begin;

do $guard$
begin
  if exists (select 1 from supabase_migrations.schema_migrations where version = '20270120130000') then
    raise exception 'guardia: 20270120130000 ya está en el historial';
  end if;
  if to_regclass('public.poly_transactions_iap_ref_uidx') is not null
     or exists (select 1 from pg_proc where pronamespace = 'public'::regnamespace
                and proname in ('poly_iap_packs', 'store_credit_poly_purchases')) then
    raise exception 'guardia: el índice o las funciones ya existen';
  end if;
  if not exists (select 1 from pg_proc where pronamespace = 'public'::regnamespace and proname = 'poly_credit'
                 and pg_get_function_identity_arguments(oid) = 'p_user uuid, p_amount integer, p_reason text, p_ref text') then
    raise exception 'guardia: poly_credit no tiene la firma esperada';
  end if;
end
$guard$;

-- =====================================================================
-- Compra de Polys con dinero real (consumibles de App Store / Google Play vía RevenueCat).
-- Diseño: docs/POLY_PURCHASES.md. Valores: shared/polyPacks.ts (poly_iap_packs() los replica; un
-- test compara ambos lados).
--
-- ESTADO: PREPARADA, NO APLICADA. Vive en supabase/pending/ para que nada la aplique sola.
--
-- Sin tablas nuevas: cada compra es UNA fila de poly_transactions con reason 'iap' (motivo reservado
-- desde 20261101025216) y ref = 'rc:' || id de la transacción en RevenueCat. Esa fila es el registro
-- auditable (cuenta, Polys, momento) y la clave de idempotencia.
--
-- Seguridad:
--   * Sólo la Edge Function plus-store (rol service_role) puede acreditar: lee las compras de la API
--     de RevenueCat con su clave secreta (que a su vez las validó con Apple / Google). La app nunca
--     manda cantidades, precios ni ids libres: no tiene EXECUTE.
--   * Una compra se acredita UNA vez en toda la base (índice único global por ref de 'iap'): un
--     reintento, un webhook duplicado o una compra transferida a otra cuenta al restaurar no vuelven a
--     pagar. Comprar dos veces el mismo pack son dos transacciones distintas: se acreditan las dos.
--   * Todo en una transacción de PostgreSQL (la función): o se registran y suman todas o ninguna.
--   * Fuera de la economía diaria (no cuenta en los topes 50 / 50 / 50): es dinero real.
--
-- No toca saldos existentes ni otras funciones. Sin DROP.
-- Rollback: drop function public.store_credit_poly_purchases(uuid, jsonb);
--           drop function public.poly_iap_packs();
--           drop index public.poly_transactions_iap_ref_uidx;
--   (las filas 'iap' quedan como historial)
-- =====================================================================

-- ---------- packs (espejo de shared/polyPacks.ts) ----------
create or replace function public.poly_iap_packs()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_array(
    jsonb_build_object('productId', 'polygo_polys_200', 'polys', 200, 'bonusPct', 0, 'usd', 0.99),
    jsonb_build_object('productId', 'polygo_polys_650', 'polys', 650, 'bonusPct', 8, 'usd', 2.99),
    jsonb_build_object('productId', 'polygo_polys_1150', 'polys', 1150, 'bonusPct', 15, 'usd', 4.99,
      'popular', true),
    jsonb_build_object('productId', 'polygo_polys_2400', 'polys', 2400, 'bonusPct', 20, 'usd', 9.99),
    jsonb_build_object('productId', 'polygo_polys_5000', 'polys', 5000, 'bonusPct', 25, 'usd', 19.99,
      'chest', true));
$$;

-- ---------- una compra, un crédito, en toda la base ----------
do $guard$
begin
  if exists (select ref from public.poly_transactions where reason = 'iap' group by ref having count(*) > 1) then
    raise exception 'poly_iap: hay refs de iap repetidos; revisar antes de crear el índice';
  end if;
end
$guard$;
create unique index poly_transactions_iap_ref_uidx
  on public.poly_transactions (ref) where reason = 'iap';

-- ---------- acreditar ----------
/**
 * Acredita las compras de Polys de una cuenta que RevenueCat confirmó. p_purchases =
 * [{id, product_id, source}] (polyPurchasesFromRevenueCat). Idempotente: lo ya acreditado se salta.
 * Devuelve {credited: [{ref, product_id, polys}], polys, balance}.
 */
create or replace function public.store_credit_poly_purchases(p_user uuid, p_purchases jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  p jsonb;
  pack jsonb;
  v_ref text;
  got integer;
  credited jsonb := '[]'::jsonb;
  total integer := 0;
begin
  if p_user is null or not exists (select 1 from public.profiles where id = p_user) then
    raise exception 'user_not_found' using errcode = 'P0002';
  end if;
  if jsonb_typeof(coalesce(p_purchases, '[]'::jsonb)) <> 'array' then
    raise exception 'invalid_purchases' using errcode = '22023';
  end if;
  -- Serializa con cualquier otra acreditación de esta cuenta (sync_polys, cofre, otra compra).
  insert into public.poly_wallets (user_id) values (p_user) on conflict do nothing;
  perform 1 from public.poly_wallets where user_id = p_user for update;

  for p in select * from jsonb_array_elements(coalesce(p_purchases, '[]'::jsonb)) loop
    -- Sólo tiendas reales y productos conocidos; la cantidad la decide la base.
    -- coalesce: sin tienda (null) también se descarta (NULL not in (...) no es true).
    if coalesce(p ->> 'source', '') not in ('app_store', 'play_store')
       or coalesce(p ->> 'id', '') !~ '^[A-Za-z0-9._:-]{1,200}$' then
      continue;
    end if;
    select x into pack from jsonb_array_elements(public.poly_iap_packs()) x
    where x ->> 'productId' = p ->> 'product_id';
    if pack is null then
      continue;
    end if;
    v_ref := 'rc:' || (p ->> 'id');
    -- Ya acreditada (en esta cuenta o en otra, p. ej. transferida al restaurar): no se paga otra vez.
    if exists (select 1 from public.poly_transactions where reason = 'iap' and ref = v_ref) then
      continue;
    end if;
    got := public.poly_credit(p_user, (pack ->> 'polys')::int, 'iap', v_ref);
    if got > 0 then
      total := total + got;
      credited := credited || jsonb_build_object('ref', v_ref, 'product_id', pack ->> 'productId',
        'polys', got);
    end if;
  end loop;

  return jsonb_build_object(
    'credited', credited,
    'polys', total,
    'balance', coalesce((select balance from public.poly_wallets where user_id = p_user), 0));
end;
$$;

revoke all on function public.poly_iap_packs() from public, anon;
grant execute on function public.poly_iap_packs() to authenticated;
-- Sólo el servidor (service_role) acredita compras.
revoke all on function public.store_credit_poly_purchases(uuid, jsonb) from public, anon, authenticated;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant execute on function public.store_credit_poly_purchases(uuid, jsonb) to service_role;
  end if;
end $$;

insert into supabase_migrations.schema_migrations (version, name) values ('20270120130000', 'poly_iap');

commit;
