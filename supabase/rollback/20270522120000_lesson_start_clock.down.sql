-- Vuelta atrás de 20270522120000_lesson_start_clock: learning_submit_graded vuelve a pasar la hora del
-- teléfono tal cual y queda idéntica a la de antes. Las lecciones ya guardadas no se tocan.
do $rollback$
declare
  v_fn constant regprocedure :=
    'public.learning_submit_graded(uuid, uuid, text, timestamptz, text, jsonb, jsonb, jsonb)'::regprocedure;
  v_def text := pg_get_functiondef(v_fn);
begin
  v_def := replace(v_def, E'  v_presented timestamptz;\n  v_started timestamptz;\n', '');
  v_def := replace(v_def,
$new$  -- La hora del teléfono sólo vale entre que el servidor presentó la sesión y ahora; con el reloj mal, la
  -- lección empezó cuando se presentó.
  select min(presented_at) into v_presented from public.exercise_presentations where session_id = p_session_id;
  v_started := case when p_started_at between v_presented and now() then p_started_at else v_presented end;

$new$, '');
  v_def := replace(v_def, '''lesson'', p_lesson_id, v_started,', '''lesson'', p_lesson_id, p_started_at,');
  execute v_def;
  if (select md5(prosrc) from pg_proc where oid = v_fn) <> '0b8bfc210ed2380a200b89d9b43e29ef' then
    raise exception 'learning_submit_graded no quedó como antes: no se cambia nada';
  end if;
end;
$rollback$;
