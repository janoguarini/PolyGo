-- Deshace 20270314120000_es_from_fr_course.sql. Sólo si el curso no tiene contenido cargado (si lo
-- tiene, primero hay que borrar su carga: unidades, palabras, lecciones y ejercicios esf-/esf.).
do $$
begin
  if exists (select 1 from public.curriculum_units where course_code = 'es-from-fr')
     or exists (select 1 from public.words where course_code = 'es-from-fr') then
    raise exception 'es-from-fr tiene contenido: borrar la carga antes';
  end if;
end;
$$;

delete from public.courses where code = 'es-from-fr';

create or replace function public.content_prefix_allowed(p_prefix text, p_language text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select p_prefix = p_language
      or (p_language, p_prefix) in (
        ('en', 'ept'), ('en', 'eit'), ('en', 'efr'),
        ('fr', 'fre'), ('it', 'ite'), ('pt', 'pte'), ('zh', 'zhe'), ('de', 'dee'), ('ja', 'jae'));
$$;
