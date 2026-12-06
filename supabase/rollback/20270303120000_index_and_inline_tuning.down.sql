-- Rollback de supabase/migrations/20270303120000_index_and_inline_tuning.sql. Idempotente.
-- Vuelve a poner search_path vacío en las dos funciones puras (dejan de inlinearse) y borra los
-- cuatro índices nuevos.

alter function public.srs_v2_rung_for_mode(text, text) set search_path = '';
alter function public.srs_v2_target_rung(text, text) set search_path = '';

drop index if exists public.curriculum_units_language_path_idx;
drop index if exists public.season_reward_grants_user_idx;
drop index if exists public.curriculum_route_units_unit_idx;
drop index if exists public.user_cosmetics_item_idx;
