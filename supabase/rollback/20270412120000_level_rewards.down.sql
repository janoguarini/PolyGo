-- Rollback de 20270412120000_level_rewards. Los Polys ya entregados se conservan (son del jugador) y
-- con ellos el motivo 'level_up' y los orígenes 'level' de los checks. Quita marcos y fondos de nivel.
drop function if exists public.sync_level_rewards();
drop function if exists public.level_reward(integer);
update public.profiles set frame_id = null where frame_id like 'frame\_level\_%';
update public.profiles set background_id = null where background_id like 'bg\_level\_%';
drop table if exists public.player_level_rewards;
delete from public.user_cosmetics where source = 'level';
delete from public.cosmetic_items where source = 'level';
update public.cosmetic_items set position = position - 20 where is_retired and position between 80 and 95;
