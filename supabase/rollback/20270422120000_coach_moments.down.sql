-- Vuelta atrás de 20270422120000_coach_moments. Primero hay que dejar la versión anterior de coach-patterns.
-- Lo practicado se conserva: los arreglos quedan como resultados del Coach.
drop function if exists public.coach_word_week(text), public.coach_start_fix(uuid, uuid, uuid, jsonb),
  public.coach_battle_fix(uuid, uuid), public.coach_push_item(uuid, text);
drop table if exists public.coach_word_days;
drop index if exists public.coach_sessions_fix_idx;
alter table public.coach_sessions drop column if exists battle_id;
alter table public.coach_settings drop column if exists item_push;
