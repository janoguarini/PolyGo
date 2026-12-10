-- Deshace 20270330120000_pt_from_it_course.sql. Sólo si el curso no tiene contenido cargado (si lo
-- tiene, primero hay que borrar su carga: unidades, palabras, lecciones y ejercicios pti-/pti.).
do $$
begin
  if exists (select 1 from public.curriculum_units where course_code = 'pt-from-it')
     or exists (select 1 from public.words where course_code = 'pt-from-it') then
    raise exception 'pt-from-it tiene contenido: borrar la carga antes';
  end if;
end;
$$;

delete from public.courses where code = 'pt-from-it';

create or replace function public.content_prefix_allowed(p_prefix text, p_language text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select p_prefix = p_language
      or (p_language, p_prefix) in (
        ('en', 'ept'), ('en', 'eit'), ('en', 'efr'),
        ('fr', 'fre'), ('it', 'ite'), ('pt', 'pte'), ('zh', 'zhe'), ('de', 'dee'), ('ja', 'jae'),
        ('es', 'esf'), ('it', 'itf'), ('pt', 'ptf'), ('zh', 'zhf'), ('ja', 'jaf'), ('de', 'def'),
        ('es', 'esp'), ('fr', 'frp'), ('it', 'itp'), ('zh', 'zhp'), ('de', 'dep'), ('ja', 'jpt'),
        ('es', 'esi'), ('fr', 'fri'));
$$;
