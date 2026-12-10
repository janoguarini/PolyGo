-- =====================================================================
-- Alemán para italohablantes (docs/FROM_EN.md §8): el curso de siempre (desde español) con la capa de
-- apoyo en italiano. Espacio de ids propio: dei (unidades dei-a1-u01, palabras
-- dei-…, ítems dei.ex.…); la base asigna el curso por el prefijo
-- (20270108120000_courses_per_language.sql).
--
-- 1. content_prefix_allowed acepta ('de', 'dei') además de los prefijos ya existentes.
-- 2. Alta de de-from-it, OCULTO (status 'hidden'): nadie lo ve hasta publicarlo.
--
-- Requiere 20270331120000_zh_from_it_course.sql (repite su lista de prefijos).
-- Idempotente. Sin cambios de datos existentes. Aborta si algún id ya cae en el espacio esi.
-- Rollback: supabase/rollback/20270401120000_de_from_it_course.down.sql.
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

do $$
begin
  if exists (select 1 from public.curriculum_units where id ~ '^dei-')
     or exists (select 1 from public.words where id ~ '^dei-') then
    raise exception 'de_from_it_course: ya hay contenido con el prefijo dei';
  end if;
  if not public.content_prefix_allowed('zhi', 'zh') then
    raise exception 'de_from_it_course: falta 20270331120000_zh_from_it_course.sql';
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
        ('es', 'esi'), ('fr', 'fri'), ('pt', 'pti'), ('zh', 'zhi'), ('de', 'dei'));
$$;

insert into public.courses (code, target_language, source_language, is_default, position, status, content_prefix)
values ('de-from-it', 'de', 'it', false, 34, 'hidden', 'dei')
on conflict (code) do nothing;

do $$
begin
  if not exists (select 1 from public.courses
                 where code = 'de-from-it' and target_language = 'de' and source_language = 'it'
                   and content_prefix = 'dei' and not is_default) then
    raise exception 'de_from_it_course: de-from-it no quedó como se esperaba';
  end if;
end;
$$;
