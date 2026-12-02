-- Estrellas de lección: 3 estrellas (lección dorada) desde 90 % de precisión al primer intento
-- (antes sólo con 100 %). Completar = 1, desde 60 % = 2, desde 90 % = 3. La misma regla en la app
-- (src/features/learning/path.ts, THREE_STARS_MIN_ACCURACY): cambiar las dos juntas.
-- Retroactivo: las lecciones ya jugadas entre 90 % y 99 % pasan a contar 3 estrellas y doradas
-- (perfil y clasificación de estrellas). No toca el logro «Perfeccionista» ni la recompensa
-- de Polys por lección perfecta: siguen exigiendo 100 %.

create or replace function public.lesson_star_totals(p_user_id uuid)
returns jsonb
language sql
stable
set search_path to ''
as $function$
  select jsonb_build_object(
    'stars_earned', coalesce(sum(case when p.best_accuracy >= 0.9 then 3
                                      when p.best_accuracy >= 0.6 then 2
                                      else 1 end), 0)::int,
    'golden_lessons', (count(*) filter (where p.best_accuracy >= 0.9))::int)
  from public.user_lesson_progress p
  join public.lessons l on l.id = p.lesson_id and l.is_published
  where p.user_id = p_user_id and p.times_completed > 0;
$function$;
