-- Postchequeo de producción después de aplicar las dos migraciones de la economía de Polys v2.
-- SÓLO LECTURA. Cada fila «ok» tiene que dar true; la foto de la economía tiene que ser idéntica a la
-- del prechequeo (punto 7).

select check_name, ok from (values
  ('v2 registrada en el historial',
    exists (select 1 from supabase_migrations.schema_migrations where version = '20270119120000')),
  ('métricas registradas en el historial',
    exists (select 1 from supabase_migrations.schema_migrations where version = '20270119120100')),
  ('interruptor existe y está APAGADO',
    (select count(*) = 1 and bool_and(v2_from is null) from public.poly_economy_settings)),
  ('poly_v2_active() = false', not public.poly_v2_active()),
  ('poly_daily_earnings vacía', not exists (select 1 from public.poly_daily_earnings)),
  ('ninguna fila con presupuesto todavía', not exists (select 1 from public.poly_transactions where bucket is not null)),
  ('motivos nuevos en el check',
    (select pg_get_constraintdef(oid) ~ 'ranked_match' and pg_get_constraintdef(oid) ~ 'share'
     from pg_constraint where conname = 'poly_transactions_reason_check')),
  ('RLS en las tablas nuevas',
    (select bool_and(relrowsecurity) from pg_class
     where oid in ('public.poly_economy_settings'::regclass, 'public.poly_daily_earnings'::regclass))),
  ('anon no lee el interruptor', not has_table_privilege('anon', 'public.poly_economy_settings', 'select')),
  ('authenticated no lee el interruptor', not has_table_privilege('authenticated', 'public.poly_economy_settings', 'select')),
  ('authenticated no escribe el contador', not has_table_privilege('authenticated', 'public.poly_daily_earnings', 'insert')
    and not has_table_privilege('authenticated', 'public.poly_daily_earnings', 'update')),
  ('authenticated no ejecuta poly_award',
    not has_function_privilege('authenticated', 'public.poly_award(uuid, text, integer, text, text, date)', 'execute')),
  ('authenticated no ejecuta poly_credit',
    not has_function_privilege('authenticated', 'public.poly_credit(uuid, integer, text, text)', 'execute')),
  ('anon no ejecuta sync_polys', not has_function_privilege('anon', 'public.sync_polys(text)', 'execute')),
  ('authenticated ejecuta sync_polys', has_function_privilege('authenticated', 'public.sync_polys(text)', 'execute')),
  ('authenticated ejecuta get_poly_daily', has_function_privilege('authenticated', 'public.get_poly_daily(text)', 'execute')),
  ('anon no ejecuta admin_economy', not has_function_privilege('anon', 'public.admin_economy(date, date, jsonb)', 'execute')),
  ('admin_economy es security definer',
    (select prosecdef from pg_proc where oid = 'public.admin_economy(date, date, jsonb)'::regprocedure))
) as c (check_name, ok);

-- Foto de la economía: tiene que ser IGUAL a la del prechequeo (aplicar no mueve saldos).
select
  (select count(*) from public.poly_wallets) as wallets,
  (select coalesce(sum(balance), 0) from public.poly_wallets) as total_balance,
  (select count(*) from public.poly_transactions) as transactions,
  (select coalesce(sum(amount), 0) from public.poly_transactions) as ledger_sum;
