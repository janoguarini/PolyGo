-- Coach: cada error clasificado trae lo que vio la persona en ese ejercicio (fase 4).
--
-- «Corrige tu error» sin contexto mostraba una frase suelta («nice to meet you») que no se entendía.
-- Ahora coach_recent_classifications devuelve, de la versión presentada de cada error:
--   exercise_type  el tipo (short_answer, translate_write, fill_blank…);
--   stimulus       la pregunta, la frase en español o la frase con ___ (mismo orden que
--                  shared/coachPatterns.ts stimulusOf);
--   accepted       todas las respuestas válidas (la canónica primero).
-- Sólo se reemplaza la función (misma firma, mismos permisos): no hay columnas nuevas ni datos.
--
-- Rollback: volver a crear coach_recent_classifications como en 20270217120000.

create or replace function public.coach_recent_classifications(p_user uuid, p_limit integer)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with course as (
    select coalesce(c.target_language, p.target_language, 'en') as target_language,
           coalesce(c.source_language, 'es') as source_language
      from public.profiles p
      left join public.courses c on c.code = p.active_course_code
     where p.id = p_user
  )
  select jsonb_build_object(
    'target_language', (select target_language from course),
    'source_language', (select source_language from course),
    'rows', coalesce((
      select jsonb_agg(row_to_json(x) order by x.graded_at desc)
        from (
          select ec.attempt_id, ec.item_id, ec.ignored, ec.tags, ec.given_text, ec.expected_text,
                 ec.classifier_version, ec.graded_at,
                 v.payload ->> 'type' as exercise_type,
                 coalesce(v.payload ->> 'sentence', v.payload ->> 'source', v.payload ->> 'word',
                          v.payload ->> 'masked', v.payload ->> 'question', v.payload ->> 'audioText',
                          v.payload ->> 'translation') as stimulus,
                 to_jsonb(array_remove(array[v.answer] || coalesce(v.accepted_answers, '{}'), '')) as accepted
            from public.error_classifications ec
            cross join course
            join public.exercise_attempt_gradings g on g.attempt_id = ec.attempt_id
            join public.exercise_item_versions v on v.id = g.item_version_id
           where ec.user_id = p_user
             and ec.target_language = course.target_language
             and ec.source_language = course.source_language
           order by ec.graded_at desc
           limit greatest(1, least(coalesce(p_limit, 200), 500))
        ) x), '[]'::jsonb)
  );
$$;

revoke all on function public.coach_recent_classifications(uuid, integer) from public, anon, authenticated;
grant execute on function public.coach_recent_classifications(uuid, integer) to service_role;
