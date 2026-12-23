-- Cuándo se termina una sesión del Coach.
--
-- Las sesiones por patrones y el entrenamiento de Ranked corren en el teléfono y no pasan por
-- learning_sessions: hasta ahora sólo quedaba registrado que empezaron (coach_sessions.created_at).
--
-- - coach_sessions.completed_at: hora del servidor al terminarla. Nulo = sin terminar, o anterior a la
--   versión de la app que lo avisa. Las sesiones viejas por unidades siguen en learning_sessions.
-- - coach_complete_session(p_session_id): la llama la app al terminar. Sólo la propia; idempotente
--   (vale la primera vez). Devuelve si la sesión existe y es suya.
-- No cambia las pruebas gratis ni get_coach_status.
--
-- Rollback: supabase/rollback/20270406120000_coach_session_completed.down.sql
-- ESTADO: APLICADA en producción 2026-12-23 (execute_sql, con su fila en el historial).

alter table public.coach_sessions add column if not exists completed_at timestamptz;

create or replace function public.coach_complete_session(p_session_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  update public.coach_sessions set completed_at = now()
  where session_id = p_session_id and user_id = uid and completed_at is null;
  return found or exists (
    select 1 from public.coach_sessions where session_id = p_session_id and user_id = uid);
end;
$$;

revoke all on function public.coach_complete_session(uuid) from public, anon;
grant execute on function public.coach_complete_session(uuid) to authenticated;
