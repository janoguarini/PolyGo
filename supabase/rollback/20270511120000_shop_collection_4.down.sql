-- Vuelta atrás de 20270511120000_shop_collection_4: dejan de venderse. Lo que alguien ya compró se conserva
-- como retirado (lo sigue usando); lo demás se borra, con sus combinaciones. No devuelve Polys.
update public.cosmetic_items i set is_retired = true
 where i.id in ('skin-footballer', 'skin-dj', 'skin-arctic', 'skin-pirate', 'skin-viking', 'skin-cosmonaut',
                'skin-pharaoh', 'skin-phoenix', 'frame_sakura', 'frame_tide', 'frame_flames',
                'bg_beach', 'bg_underwater_city', 'bg_sky_castle');
delete from public.cosmetic_items i
 where i.id in ('skin-footballer', 'skin-dj', 'skin-arctic', 'skin-pirate', 'skin-viking', 'skin-cosmonaut',
                'skin-pharaoh', 'skin-phoenix', 'frame_sakura', 'frame_tide', 'frame_flames',
                'bg_beach', 'bg_underwater_city', 'bg_sky_castle')
   and not exists (select 1 from public.user_cosmetics c where c.item_id = i.id);
