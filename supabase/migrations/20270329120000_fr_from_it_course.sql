-- =====================================================================
-- Francés para italohablantes (docs/FROM_EN.md §8): el francés desde español con la capa de apoyo en
-- italiano. Espacio de ids propio: fri (unidades fri-a1-u01, palabras
-- fri-…, ítems fri.ex.…); la base asigna el curso por el prefijo
-- (20270108120000_courses_per_language.sql).
--
-- 1. content_prefix_allowed acepta ('fr', 'fri') además de los prefijos ya existentes.
-- 2. Alta de fr-from-it, OCULTO (status 'hidden'): nadie lo ve hasta publicarlo.
--
-- Requiere 20270328120000_es_from_it_course.sql (repite su lista de prefijos).
-- Idempotente. Sin cambios de datos existentes. Aborta si algún id ya cae en el espacio esi.
-- Rollback: supabase/rollback/20270329120000_fr_from_it_course.down.sql.
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

do $$
begin
  if exists (select 1 from public.curriculum_units where id ~ '^fri-')
     or exists (select 1 from public.words where id ~ '^fri-') then
    raise exception 'fr_from_it_course: ya hay contenido con el prefijo fri';
  end if;
  if not public.content_prefix_allowed('esi', 'es') then
    raise exception 'fr_from_it_course: falta 20270328120000_es_from_it_course.sql';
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
        ('es', 'esf'), ('it', 'itf'), ('pt', 'ptf'), ('zh', 'zhf'), ('ja', 'jaf'), ('de', 'def'),
        ('es', 'esp'), ('fr', 'frp'), ('it', 'itp'), ('zh', 'zhp'), ('de', 'dep'), ('ja', 'jpt'),
        ('es', 'esi'), ('fr', 'fri'));
$$;

insert into public.courses (code, target_language, source_language, is_default, position, status, content_prefix)
values ('fr-from-it', 'fr', 'it', false, 31, 'hidden', 'fri')
on conflict (code) do nothing;

do $$
begin
  if not exists (select 1 from public.courses
                 where code = 'fr-from-it' and target_language = 'fr' and source_language = 'it'
                   and content_prefix = 'fri' and not is_default) then
    raise exception 'fr_from_it_course: fr-from-it no quedó como se esperaba';
  end if;
end;
$$;
