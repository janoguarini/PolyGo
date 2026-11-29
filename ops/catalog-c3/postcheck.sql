-- Postchequeo (solo lectura) tras aplicar 20270121120000_catalog_rewards. Cada fila: check, ok, detalle.
select * from (values
  ('historial', exists (select 1 from supabase_migrations.schema_migrations where version = '20270121120000'), ''),
  ('19 ítems activos', (select count(*) from public.cosmetic_items where is_available and id in ('skin-samurai','skin-guardian','skin-omega','skin-social-explorer','skin-team-legend','frame_diamond','frame_referral_legend','frame_event','bg_temple','skin-french','skin-british','skin-italian','skin-chinese','skin-portuguese','frame_streak_30','frame_streak_100','frame_streak_365','frame_season_1','bg_plus_diamond')) = 19,
     (select count(*)::text from public.cosmetic_items where is_available)),
  ('Diamante y Templo a 1300', (select bool_and(price = 1300) from public.cosmetic_items where id in ('frame_diamond','bg_temple')), ''),
  ('nuevos sin precio y exclusivos', (select bool_and(price is null and rarity = 'exclusive') from public.cosmetic_items where position between 37 and 46), ''),
  ('retirados movidos a 60-75', not exists (select 1 from public.cosmetic_items where is_retired and position between 40 and 55), ''),
  ('compatibilidad marco Diamante', (select count(*) from public.cosmetic_compatibility where item_id = 'frame_diamond') = 2, ''),
  ('premios Temporada 1 en season 1', (select count(*) from public.season_rewards where season_id = 1) = 3,
     (select string_agg(min_tier || ':' || badge_id, ', ' order by min_tier) from public.season_rewards)),
  ('tablas nuevas con RLS', (select bool_and(relrowsecurity) from pg_class where oid in ('public.season_rewards'::regclass,'public.season_reward_grants'::regclass,'public.event_windows'::regclass)), ''),
  ('funciones nuevas', (select count(*) from pg_proc where pronamespace = 'public'::regnamespace and proname in ('sync_cosmetic_rewards','level_course_progress','cosmetic_reward_rules','season_tier_floor','close_season','claim_event_item')) = 6, ''),
  ('sync_cosmetic_rewards: authenticated sí, anon no', has_function_privilege('authenticated','public.sync_cosmetic_rewards()','execute') and not has_function_privilege('anon','public.sync_cosmetic_rewards()','execute'), ''),
  ('close_season: sólo service_role', has_function_privilege('service_role','public.close_season(integer,boolean)','execute') and not has_function_privilege('authenticated','public.close_season(integer,boolean)','execute'), ''),
  ('level_course_progress: no expuesta', not has_function_privilege('authenticated','public.level_course_progress(uuid,text,text,integer)','execute'), ''),
  ('insignias de temporada admitidas', (select pg_get_constraintdef(oid) like '%season_1_grandmaster%' from pg_constraint where conrelid='public.user_badges'::regclass and conname='user_badges_badge_id_check'), ''),
  ('nada entregado todavía', not exists (select 1 from public.user_cosmetics where source in ('streak','course')) and not exists (select 1 from public.season_reward_grants), '')
) t(check_name, ok, detalle);
