-- Deshace 20270327120000_ja_from_pt_course.sql. Sólo si el curso no tiene contenido cargado (si lo
-- tiene, primero hay que borrar su carga: unidades, palabras, lecciones y ejercicios jpt-/jpt.).
do $$
begin
  if exists (select 1 from public.curriculum_units where course_code = 'ja-from-pt')
     or exists (select 1 from public.words where course_code = 'ja-from-pt') then
    raise exception 'ja-from-pt tiene contenido: borrar la carga antes';
  end if;
end;
$$;

delete from public.courses where code = 'ja-from-pt';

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
        ('es', 'esp'), ('fr', 'frp'), ('it', 'itp'), ('zh', 'zhp'), ('de', 'dep'));
$$;
