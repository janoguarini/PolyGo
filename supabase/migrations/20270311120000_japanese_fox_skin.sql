-- Zorro Japonés: skin de idioma para el curso de japonés (ja-from-es, docs/JA_A1_A2.md), como la del
-- alemán. Se gana con 12 unidades completas de Japonés A2 en un mismo curso. Espejo: shared/cosmetics.ts
-- y shared/cosmeticRewards.ts.
--
--  * cosmetic_items: skin-japanese en la posición 49 (libre; 48 es skin-german).
--  * cosmetic_reward_rules(): suma la regla. sync_cosmetic_rewards la recorre sola, no cambia.
--
-- Inofensiva antes de habilitar el japonés: las builds publicadas no conocen el id (su catálogo es el
-- local, shared/cosmetics.ts) y nadie puede completar Japonés A2 mientras el curso no esté publicado.
-- Las builds nuevas la ocultan mientras el idioma esté en 'hidden' (visibleCosmetics).
--
-- ESTADO: APLICADA en producción 2026-12-07 por psql (historial 240).

insert into public.cosmetic_items (id, kind, rarity, price, source, position, is_available) values
  ('skin-japanese', 'skin', 'exclusive', null, 'course', 49, true)
on conflict (id) do nothing;

create or replace function public.cosmetic_reward_rules()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'streak', jsonb_build_array(
      jsonb_build_object('item', 'frame_streak_30', 'days', 30),
      jsonb_build_object('item', 'frame_streak_100', 'days', 100),
      jsonb_build_object('item', 'frame_streak_365', 'days', 365)),
    'course', jsonb_build_array(
      jsonb_build_object('item', 'skin-french', 'language', 'fr', 'level', 'A2'),
      jsonb_build_object('item', 'skin-british', 'language', 'en', 'level', 'B2'),
      jsonb_build_object('item', 'skin-italian', 'language', 'it', 'level', 'A2'),
      jsonb_build_object('item', 'skin-chinese', 'language', 'zh', 'level', 'A2'),
      jsonb_build_object('item', 'skin-portuguese', 'language', 'pt', 'level', 'A2'),
      jsonb_build_object('item', 'skin-spanish', 'language', 'es', 'level', 'A2'),
      jsonb_build_object('item', 'skin-german', 'language', 'de', 'level', 'A2'),
      jsonb_build_object('item', 'skin-japanese', 'language', 'ja', 'level', 'A2')),
    'unitsPerLevel', 12);
$$;
