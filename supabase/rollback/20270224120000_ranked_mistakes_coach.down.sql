-- Deshace 20270224120000_ranked_mistakes_coach (errores de Ranked en el Coach).
drop function if exists public.ranked_mistakes_pending_count(text);
drop function if exists public.mark_ranked_mistakes_trained(bigint[]);
drop function if exists public.coach_ranked_mistakes(uuid);
drop index if exists public.battle_mistakes_pending_idx;
alter table public.battle_mistakes drop column if exists trained_at;
