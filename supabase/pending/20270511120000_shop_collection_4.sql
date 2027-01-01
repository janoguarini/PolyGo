-- =====================================================================
-- Tienda, colección 4: 8 avatares, 3 marcos y 3 fondos que se compran con Polys.
--
-- ESTADO: PREPARADA, NO APLICADA. Va después de 20270504120000_coach_rewards (en producción). Rollback:
-- supabase/rollback/20270511120000_shop_collection_4.down.sql.
--
--   * Sólo filas: no cambia ninguna función, precio ni ítem anterior. Espejo de shared/cosmetics.ts y
--     shared/cosmeticCompatibility.ts.
--   * Las versiones 1.0.x no los venden. Si ven a otro jugador con uno puesto, muestran el avatar
--     predeterminado, sin marco o el fondo violeta, como con cualquier ítem que no conocen.
--   * La app nueva los muestra recién cuando están acá (useVisibleCosmetics).
-- =====================================================================

insert into public.cosmetic_items (id, kind, rarity, price, source, position, is_available) values
  ('skin-footballer', 'skin', 'common', 250, 'polys', 72, true),
  ('skin-dj', 'skin', 'rare', 500, 'polys', 73, true),
  ('skin-arctic', 'skin', 'rare', 500, 'polys', 74, true),
  ('skin-pirate', 'skin', 'epic', 850, 'polys', 75, true),
  ('skin-viking', 'skin', 'epic', 850, 'polys', 76, true),
  ('skin-cosmonaut', 'skin', 'epic', 850, 'polys', 77, true),
  ('skin-pharaoh', 'skin', 'legendary', 1300, 'polys', 78, true),
  ('skin-phoenix', 'skin', 'mythic', 2000, 'polys', 79, true),
  ('frame_sakura', 'frame', 'rare', 400, 'polys', 80, true),
  ('frame_tide', 'frame', 'epic', 700, 'polys', 81, true),
  ('frame_flames', 'frame', 'legendary', 1300, 'polys', 82, true),
  ('bg_beach', 'background', 'common', 200, 'polys', 83, true),
  ('bg_underwater_city', 'background', 'epic', 650, 'polys', 84, true),
  ('bg_sky_castle', 'background', 'legendary', 1300, 'polys', 85, true)
on conflict (id) do update set is_retired = false;

-- Los retirados siguen últimos, como en shared/cosmetics.ts (estaban en 80–95).
update public.cosmetic_items set position = position + 20 where is_retired and position between 80 and 95;

-- Los avatares nuevos no llevan lista: son neutros, combinan con todo.
insert into public.cosmetic_compatibility (skin_id, item_id) values
  ('skin-ninja', 'frame_sakura'), ('skin-ninja', 'frame_flames'), ('skin-ninja', 'bg_beach'),
  ('skin-explorer', 'frame_sakura'), ('skin-explorer', 'frame_tide'), ('skin-explorer', 'bg_beach'), ('skin-explorer', 'bg_underwater_city'), ('skin-explorer', 'bg_sky_castle'),
  ('skin-academic', 'frame_sakura'), ('skin-academic', 'bg_underwater_city'), ('skin-academic', 'bg_sky_castle'),
  ('skin-cyber', 'frame_tide'), ('skin-cyber', 'bg_underwater_city'),
  ('skin-aztec', 'frame_flames'), ('skin-aztec', 'bg_beach'),
  ('skin-dragon', 'frame_sakura'), ('skin-dragon', 'frame_flames'), ('skin-dragon', 'bg_sky_castle'),
  ('skin-king', 'frame_flames'), ('skin-king', 'bg_beach'), ('skin-king', 'bg_sky_castle'),
  ('skin-titan', 'frame_tide'), ('skin-titan', 'frame_flames'), ('skin-titan', 'bg_underwater_city'), ('skin-titan', 'bg_sky_castle'),
  ('skin-diamond', 'frame_sakura'), ('skin-diamond', 'frame_tide'), ('skin-diamond', 'bg_underwater_city'), ('skin-diamond', 'bg_sky_castle')
on conflict do nothing;
