-- Rollback de 20270226120000_ranked_mistakes_trace.sql: quita las dos funciones (no hay datos nuevos).
drop function if exists public.ranked_mistakes_trace(text);
drop function if exists public.ranked_training_mistakes(uuid, text);
