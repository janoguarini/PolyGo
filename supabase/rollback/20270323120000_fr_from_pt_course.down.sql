-- Deshace 20270323120000_fr_from_pt_course.sql. Sólo si el curso no tiene contenido cargado (si lo
-- tiene, primero hay que borrar su carga: unidades, palabras, lecciones y ejercicios frp-/frp.).
do $$
begin
  if exists (select 1 from public.curriculum_units where course_code = 'fr-from-pt')
     or exists (select 1 from public.words where course_code = 'fr-from-pt') then
    raise exception 'fr-from-pt tiene contenido: borrar la carga antes';
  end if;
end;
$$;

delete from public.courses where code = 'fr-from-pt';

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
        ('es', 'esp'));
$$;
