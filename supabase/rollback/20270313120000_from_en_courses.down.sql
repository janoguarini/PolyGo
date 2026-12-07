-- Deshace 20270313120000_from_en_courses.sql. Sólo si el curso no tiene contenido cargado (si lo tiene,
-- primero hay que borrar su carga: unidades, palabras, lecciones y ejercicios fre-/fre.).
do $$
begin
  if exists (select 1 from public.curriculum_units where course_code in ('fr-from-en', 'pt-from-en', 'it-from-en', 'zh-from-en', 'de-from-en', 'ja-from-en'))
     or exists (select 1 from public.words where course_code in ('fr-from-en', 'pt-from-en', 'it-from-en', 'zh-from-en', 'de-from-en', 'ja-from-en')) then
    raise exception 'fr/pt/it/zh/de/ja-from-en tienen contenido: borrar la carga antes';
  end if;
end;
$$;

delete from public.courses where code in ('fr-from-en', 'pt-from-en', 'it-from-en', 'zh-from-en', 'de-from-en', 'ja-from-en');

create or replace function public.content_prefix_allowed(p_prefix text, p_language text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select p_prefix = p_language
      or (p_language, p_prefix) in (('en', 'ept'), ('en', 'eit'), ('en', 'efr'));
$$;
