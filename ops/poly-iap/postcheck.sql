-- Postchequeo (solo lectura) tras aplicar 20270120130000_poly_iap.
select * from (values
  ('historial', exists (select 1 from supabase_migrations.schema_migrations where version = '20270120130000')),
  ('índice único iap', to_regclass('public.poly_transactions_iap_ref_uidx') is not null),
  ('5 packs', jsonb_array_length(public.poly_iap_packs()) = 5),
  ('packs: authenticated sí, anon no', has_function_privilege('authenticated', 'public.poly_iap_packs()', 'execute')
     and not has_function_privilege('anon', 'public.poly_iap_packs()', 'execute')),
  ('acreditar: sólo service_role', has_function_privilege('service_role', 'public.store_credit_poly_purchases(uuid,jsonb)', 'execute')
     and not has_function_privilege('authenticated', 'public.store_credit_poly_purchases(uuid,jsonb)', 'execute')
     and not has_function_privilege('anon', 'public.store_credit_poly_purchases(uuid,jsonb)', 'execute')),
  ('sin compras todavía', not exists (select 1 from public.poly_transactions where reason = 'iap'))
) t(check_name, ok);
