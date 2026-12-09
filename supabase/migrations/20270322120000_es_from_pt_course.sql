-- =====================================================================
-- Español para lusófonos (docs/FROM_EN.md §7): el curso de español de siempre con la capa de apoyo en
-- portugués de Brasil en lugar del inglés. Espacio de ids propio: esp (unidades esp-a1-u01, palabras
-- esp-hola, ítems esp.ex.…); la base asigna el curso por el prefijo
-- (20270108120000_courses_per_language.sql).
--
-- 1. content_prefix_allowed acepta ('es', 'esp') además de los prefijos ya existentes.
-- 2. Alta de es-from-pt, OCULTO (status 'hidden'): nadie lo ve hasta publicarlo.
--
-- Requiere 20270319120000_de_from_fr_course.sql (repite su lista de prefijos).
-- Idempotente. Sin cambios de datos existentes. Aborta si algún id ya cae en el espacio esp.
-- Rollback: supabase/rollback/20270322120000_es_from_pt_course.down.sql.
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

do $$
begin
  if exists (select 1 from public.curriculum_units where id ~ '^esp-')
     or exists (select 1 from public.words where id ~ '^esp-') then
    raise exception 'es_from_pt_course: ya hay contenido con el prefijo esp';
  end if;
  if not public.content_prefix_allowed('def', 'de') then
    raise exception 'es_from_pt_course: falta 20270319120000_de_from_fr_course.sql';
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
        ('es', 'esp'));
$$;

insert into public.courses (code, target_language, source_language, is_default, position, status, content_prefix)
values ('es-from-pt', 'es', 'pt', false, 24, 'hidden', 'esp')
on conflict (code) do nothing;

do $$
begin
  if not exists (select 1 from public.courses
                 where code = 'es-from-pt' and target_language = 'es' and source_language = 'pt'
                   and content_prefix = 'esp' and not is_default) then
    raise exception 'es_from_pt_course: es-from-pt no quedó como se esperaba';
  end if;
end;
$$;
