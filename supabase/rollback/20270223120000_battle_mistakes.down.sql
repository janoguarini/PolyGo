-- Deshace 20270223120000_battle_mistakes (análisis post-partida). Borra los errores guardados.
drop function if exists public.get_battle_analysis(uuid, text);
drop function if exists public.record_battle_mistakes(uuid, uuid, text, text, jsonb);
drop table if exists public.battle_analyses;
drop table if exists public.battle_mistakes;
