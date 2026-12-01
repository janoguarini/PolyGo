-- Estrellas de lección: 2 estrellas desde 60 % de precisión al primer intento (antes 80 %).
-- Completar = 1, desde 60 % = 2, 100 % = 3 (dorada). La misma regla en la app
-- (src/features/learning/path.ts, TWO_STARS_MIN_ACCURACY): cambiar las dos juntas.
-- Retroactivo: las lecciones ya jugadas entre 60 % y 80 % pasan a contar 2 estrellas (perfil,
-- clasificación de estrellas y logro «Coleccionista»).

create or replace function public.lesson_star_totals(p_user_id uuid)
returns jsonb
language sql
stable
set search_path to ''
as $function$
  select jsonb_build_object(
    'stars_earned', coalesce(sum(case when p.best_accuracy >= 1 then 3
                                      when p.best_accuracy >= 0.6 then 2
                                      else 1 end), 0)::int,
    'golden_lessons', (count(*) filter (where p.best_accuracy >= 1))::int)
  from public.user_lesson_progress p
  join public.lessons l on l.id = p.lesson_id and l.is_published
  where p.user_id = p_user_id and p.times_completed > 0;
$function$;
