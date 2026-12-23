-- Deshace 20270406120000_coach_session_completed (se pierden las horas de cierre guardadas).
drop function if exists public.coach_complete_session(uuid);
alter table public.coach_sessions drop column if exists completed_at;
