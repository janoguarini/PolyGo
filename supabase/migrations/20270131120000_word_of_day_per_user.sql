-- Palabra del día distinta para cada usuario.
--
-- Hasta ahora el orden era md5(fecha || id de la palabra): todos los que estudian el mismo idioma
-- veían la misma palabra ese día. Ahora entra también el usuario (auth.uid()): cada uno tiene su
-- palabra, que sigue siendo fija durante todo el día (misma fecha → misma palabra) y cambia al día
-- siguiente. Sin sesión (auth.uid() nulo) el orden es exactamente el de antes.
--
-- - Misma firma, mismo SECURITY INVOKER (words y unidades siguen filtradas por RLS / curso) y mismo
--   search_path: las builds actuales la llaman igual y ven el cambio sin actualizar la app.
-- - La usan la tarjeta de Práctica, el widget de palabra y los avisos inteligentes (todos con
--   useWordOfTheDay, como el usuario).
--
-- Rollback: supabase/rollback/20270131120000_word_of_day_per_user.down.sql

create or replace function public.word_of_the_day(p_date date, p_language text default 'en')
returns setof public.words
language sql
stable
set search_path = ''
as $$
  select w.* from public.words w
  join public.curriculum_units u on u.id = w.unit_id
  where w.is_published and u.is_published and w.language_code = p_language
  order by md5(p_date::text || coalesce((select auth.uid())::text, '') || w.id)
  limit 1;
$$;
