-- Coach: sesiones de 10 a 12 ejercicios (antes, hasta 8).
--
-- Con pocos errores la sesión quedaba de 1 o 2 ejercicios y no se sentía como un entrenamiento. Ahora
-- shared/coach.ts (pickCoachReview) pone primero las palabras en las que el alumno se equivoca y
-- completa con palabras todavía flojas, hasta COACH.sessionSize = 12 (shared/plus.ts).
-- learning_start_focus_review rechaza un plan de Coach con más ítems que coach_config().session_size,
-- así que el espejo tiene que subir ANTES de desplegar la Edge Function learning-session nueva.
--
-- Sólo cambia session_size (12); el resto del objeto queda igual. Rollback: volver a 8.

create or replace function public.coach_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object('free_trial_sessions', 2, 'session_size', 12, 'max_areas', 3)
$$;
