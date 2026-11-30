-- Vuelve a la palabra del día común a todos (definición de 20261029021909_curriculum.sql).
create or replace function public.word_of_the_day(p_date date, p_language text default 'en')
returns setof public.words
language sql
stable
set search_path = ''
as $$
  select w.* from public.words w
  join public.curriculum_units u on u.id = w.unit_id
  where w.is_published and u.is_published and w.language_code = p_language
  order by md5(p_date::text || w.id)
  limit 1;
$$;
