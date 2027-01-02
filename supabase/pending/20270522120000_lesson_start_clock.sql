-- =====================================================================
-- Una lección se guarda aunque el teléfono tenga mal la hora.
--
-- ESTADO: PENDIENTE (sin aplicar). Vuelta atrás: supabase/rollback/20270522120000_lesson_start_clock.down.sql
--
-- La hora de inicio la manda el teléfono, y submit_learning_session_v1 rechaza con invalid_started_at lo que
-- empezó a más de 1 minuto en el futuro o hace más de 3 horas: con el reloj mal, la lección nunca se
-- guardaba. El servidor sabe cuándo presentó la sesión, así que learning_submit_graded usa la hora del
-- teléfono sólo si cae entre esa presentación y ahora; si no, usa la de la presentación.
--
-- No cambian el límite de 3 horas, lesson_too_fast, submit_learning_session(_v1), la firma ni los permisos.
-- Sólo servidor: les sirve también a la 1.0.0 y la 1.0.1. Parte de la definición de producción (huella
-- comprobada el 2027-01-02, igual a la del repo). Se puede aplicar dos veces.
-- =====================================================================
do $migration$
declare
  v_fn constant regprocedure :=
    'public.learning_submit_graded(uuid, uuid, text, timestamptz, text, jsonb, jsonb, jsonb)'::regprocedure;
  v_src text := (select prosrc from pg_proc where oid = v_fn);
  v_def text := pg_get_functiondef(v_fn);
begin
  if strpos(v_src, 'v_presented') > 0 then
    return; -- ya aplicada
  end if;
  if md5(v_src) <> '0b8bfc210ed2380a200b89d9b43e29ef' then
    raise exception 'learning_submit_graded no es la definición esperada: revisar antes de aplicar';
  end if;
  v_def := replace(v_def, E'  v_bad integer;\nbegin\n',
                          E'  v_bad integer;\n  v_presented timestamptz;\n  v_started timestamptz;\nbegin\n');
  v_def := replace(v_def, E'  -- Cada corrección apunta a una presentación',
$new$  -- La hora del teléfono sólo vale entre que el servidor presentó la sesión y ahora; con el reloj mal, la
  -- lección empezó cuando se presentó.
  select min(presented_at) into v_presented from public.exercise_presentations where session_id = p_session_id;
  v_started := case when p_started_at between v_presented and now() then p_started_at else v_presented end;

  -- Cada corrección apunta a una presentación$new$);
  v_def := replace(v_def, '''lesson'', p_lesson_id, p_started_at,', '''lesson'', p_lesson_id, v_started,');
  execute v_def;
end;
$migration$;
