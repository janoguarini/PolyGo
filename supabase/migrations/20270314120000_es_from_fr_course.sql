-- =====================================================================
-- Español para francófonos (docs/FROM_EN.md §6): el curso de español de siempre con la capa de apoyo
-- en francés en lugar del inglés. Espacio de ids propio: esf (unidades esf-a1-u01, palabras
-- esf-hola, ítems esf.ex.…); la base asigna el curso por el prefijo
-- (20270108120000_courses_per_language.sql).
--
-- 1. content_prefix_allowed acepta ('es', 'esf') además de los prefijos ya existentes.
-- 2. Alta de es-from-fr, OCULTO (status 'hidden'): nadie lo ve hasta publicarlo.
--
-- Requiere 20270313120000_from_en_courses.sql (repite su lista de prefijos).
-- Idempotente. Sin cambios de datos existentes. Aborta si algún id ya cae en el espacio esf.
-- Rollback: supabase/rollback/20270314120000_es_from_fr_course.down.sql.
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

do $$
begin
  if exists (select 1 from public.curriculum_units where id ~ '^esf-')
     or exists (select 1 from public.words where id ~ '^esf-') then
    raise exception 'es_from_fr_course: ya hay contenido con el prefijo esf';
  end if;
  if not public.content_prefix_allowed('fre', 'fr') then
    raise exception 'es_from_fr_course: falta 20270313120000_from_en_courses.sql';
  end if;
end;
$$;

/**
 * ¿Puede un id de contenido de `p_language` empezar con `p_prefix`? El propio código del idioma
 * (los cursos de siempre) o el content_prefix de un curso de ese idioma. Inmutable a propósito (se usa
 * en CHECK): un curso nuevo con prefijo propio necesita reemplazar esta función.
 */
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
        ('es', 'esf'));
$$;

insert into public.courses (code, target_language, source_language, is_default, position, status, content_prefix)
values ('es-from-fr', 'es', 'fr', false, 18, 'hidden', 'esf')
on conflict (code) do nothing;

do $$
begin
  if not exists (select 1 from public.courses
                 where code = 'es-from-fr' and target_language = 'es' and source_language = 'fr'
                   and content_prefix = 'esf' and not is_default) then
    raise exception 'es_from_fr_course: es-from-fr no quedó como se esperaba';
  end if;
end;
$$;
