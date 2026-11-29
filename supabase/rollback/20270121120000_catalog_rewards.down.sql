-- Rollback de supabase/migrations/20270121120000_catalog_rewards.sql (catálogo, colección 3).
--
-- Conservador: NO borra nada que un usuario tenga (compras, premios, insignias, historial de
-- temporadas se conservan) ni achica los CHECK (las filas con orígenes nuevos los violarían).
-- Apaga lo nuevo:
--   * Quita las funciones nuevas (sync_cosmetic_rewards, close_season, claim_event_item, reglas).
--   * Los 10 ítems nuevos y los 9 activados vuelven a «sin arte» (is_available = false): nadie los
--     compra ni se los equipa; quien ya los tiene los recupera si se vuelve a aplicar.
--   * Marco Diamante y Fondo Templo vuelven a 1.100 sólo si nadie los compró a 1.300.
--   * Quita las filas de compatibilidad agregadas y las tablas de eventos (sin datos de usuarios).
--   season_rewards y season_reward_grants se conservan (historial).
begin;

drop function if exists public.sync_cosmetic_rewards();
drop function if exists public.level_course_progress(uuid, text, text, integer);
drop function if exists public.cosmetic_reward_rules();
drop function if exists public.close_season(integer, boolean);
drop function if exists public.season_tier_floor(text);
drop function if exists public.claim_event_item(text);
drop table if exists public.event_windows;

update public.cosmetic_items set is_available = false
where id in ('skin-samurai', 'skin-guardian', 'skin-omega', 'skin-social-explorer', 'skin-team-legend',
             'frame_diamond', 'frame_referral_legend', 'frame_event', 'bg_temple',
             'skin-french', 'skin-british', 'skin-italian', 'skin-chinese', 'skin-portuguese',
             'frame_streak_30', 'frame_streak_100', 'frame_streak_365', 'frame_season_1', 'bg_plus_diamond');

update public.cosmetic_items c set price = 1100
where c.id in ('frame_diamond', 'bg_temple') and c.price = 1300
  and not exists (select 1 from public.user_cosmetics u where u.item_id = c.id and u.source = 'polys');

delete from public.cosmetic_compatibility
where (skin_id, item_id) in (('skin-titan', 'frame_diamond'), ('skin-diamond', 'frame_diamond'));

commit;
