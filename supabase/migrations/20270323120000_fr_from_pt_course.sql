-- =====================================================================
-- Francés para lusófonos (docs/FROM_EN.md §7): el curso de francés de siempre (desde español) con la capa de apoyo en
-- portugués de Brasil. Espacio de ids propio: frp (unidades frp-a1-u01, palabras
-- frp-bonjour, ítems frp.ex.…); la base asigna el curso por el prefijo
-- (20270108120000_courses_per_language.sql).
--
-- 1. content_prefix_allowed acepta ('fr', 'frp') además de los prefijos ya existentes.
-- 2. Alta de fr-from-pt, OCULTO (status 'hidden'): nadie lo ve hasta publicarlo.
--
-- Requiere 20270322120000_es_from_pt_course.sql (repite su lista de prefijos).
-- Idempotente. Sin cambios de datos existentes. Aborta si algún id ya cae en el espacio frp.
-- Rollback: supabase/rollback/20270323120000_fr_from_pt_course.down.sql.
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

do $$
begin
  if exists (select 1 from public.curriculum_units where id ~ '^frp-')
     or exists (select 1 from public.words where id ~ '^frp-') then
    raise exception 'fr_from_pt_course: ya hay contenido con el prefijo frp';
  end if;
  if not public.content_prefix_allowed('esp', 'es') then
    raise exception 'fr_from_pt_course: falta 20270322120000_es_from_pt_course.sql';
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
        ('es', 'esp'), ('fr', 'frp'));
$$;

insert into public.courses (code, target_language, source_language, is_default, position, status, content_prefix)
values ('fr-from-pt', 'fr', 'pt', false, 25, 'hidden', 'frp')
on conflict (code) do nothing;

do $$
begin
  if not exists (select 1 from public.courses
                 where code = 'fr-from-pt' and target_language = 'fr' and source_language = 'pt'
                   and content_prefix = 'frp' and not is_default) then
    raise exception 'fr_from_pt_course: fr-from-pt no quedó como se esperaba';
  end if;
end;
$$;
