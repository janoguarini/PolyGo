-- =====================================================================
-- Chino mandarín para francófonos (docs/FROM_EN.md §6): el curso de chino de siempre (desde español) con la capa
-- de apoyo en francés. Espacio de ids propio: zhf (unidades zhf-a1-u01, palabras zhf-xie-xie, ítems
-- zhf.ex.…); la base asigna el curso por el prefijo
-- (20270108120000_courses_per_language.sql).
--
-- 1. content_prefix_allowed acepta ('zh', 'zhf') además de los prefijos ya existentes.
-- 2. Alta de zh-from-fr, OCULTO (status 'hidden'): nadie lo ve hasta publicarlo.
--
-- Requiere 20270316120000_pt_from_fr_course.sql (repite su lista de prefijos).
-- Idempotente. Sin cambios de datos existentes. Aborta si algún id ya cae en el espacio zhf.
-- Rollback: supabase/rollback/20270317120000_zh_from_fr_course.down.sql.
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

do $$
begin
  if exists (select 1 from public.curriculum_units where id ~ '^zhf-')
     or exists (select 1 from public.words where id ~ '^zhf-') then
    raise exception 'zh_from_fr_course: ya hay contenido con el prefijo zhf';
  end if;
  if not public.content_prefix_allowed('ptf', 'pt') then
    raise exception 'zh_from_fr_course: falta 20270316120000_pt_from_fr_course.sql';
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
        ('es', 'esf'), ('it', 'itf'), ('pt', 'ptf'), ('zh', 'zhf'));
$$;

insert into public.courses (code, target_language, source_language, is_default, position, status, content_prefix)
values ('zh-from-fr', 'zh', 'fr', false, 21, 'hidden', 'zhf')
on conflict (code) do nothing;

do $$
begin
  if not exists (select 1 from public.courses
                 where code = 'zh-from-fr' and target_language = 'zh' and source_language = 'fr'
                   and content_prefix = 'zhf' and not is_default) then
    raise exception 'zh_from_fr_course: zh-from-fr no quedó como se esperaba';
  end if;
end;
$$;
