-- =====================================================================
-- Alemán para francófonos (docs/FROM_EN.md §6): el curso de alemán de siempre (desde español) con la capa
-- de apoyo en francés. Espacio de ids propio: def (unidades def-a1-u01, palabras def-danke, ítems
-- def.ex.…); la base asigna el curso por el prefijo
-- (20270108120000_courses_per_language.sql).
--
-- 1. content_prefix_allowed acepta ('de', 'def') además de los prefijos ya existentes.
-- 2. Alta de de-from-fr, OCULTO (status 'hidden'): nadie lo ve hasta publicarlo.
--
-- Requiere 20270318120000_ja_from_fr_course.sql (repite su lista de prefijos).
-- Idempotente. Sin cambios de datos existentes. Aborta si algún id ya cae en el espacio def.
-- Rollback: supabase/rollback/20270319120000_de_from_fr_course.down.sql.
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

do $$
begin
  if exists (select 1 from public.curriculum_units where id ~ '^def-')
     or exists (select 1 from public.words where id ~ '^def-') then
    raise exception 'de_from_fr_course: ya hay contenido con el prefijo def';
  end if;
  if not public.content_prefix_allowed('jaf', 'ja') then
    raise exception 'de_from_fr_course: falta 20270318120000_ja_from_fr_course.sql';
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
        ('es', 'esf'), ('it', 'itf'), ('pt', 'ptf'), ('zh', 'zhf'), ('ja', 'jaf'), ('de', 'def'));
$$;

insert into public.courses (code, target_language, source_language, is_default, position, status, content_prefix)
values ('de-from-fr', 'de', 'fr', false, 23, 'hidden', 'def')
on conflict (code) do nothing;

do $$
begin
  if not exists (select 1 from public.courses
                 where code = 'de-from-fr' and target_language = 'de' and source_language = 'fr'
                   and content_prefix = 'def' and not is_default) then
    raise exception 'de_from_fr_course: de-from-fr no quedó como se esperaba';
  end if;
end;
$$;
