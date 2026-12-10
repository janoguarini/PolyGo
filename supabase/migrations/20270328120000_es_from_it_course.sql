-- =====================================================================
-- Español para italohablantes (docs/FROM_EN.md §8): el curso de español de siempre (desde inglés) con la capa de
-- apoyo en italiano. Espacio de ids propio: esi (unidades esi-a1-u01, palabras
-- esi-hola, ítems esi.ex.…); la base asigna el curso por el prefijo
-- (20270108120000_courses_per_language.sql).
--
-- 1. content_prefix_allowed acepta ('es', 'esi') además de los prefijos ya existentes.
-- 2. Alta de es-from-it, OCULTO (status 'hidden'): nadie lo ve hasta publicarlo.
--
-- Requiere 20270327120000_ja_from_pt_course.sql (repite su lista de prefijos).
-- Idempotente. Sin cambios de datos existentes. Aborta si algún id ya cae en el espacio esi.
-- Rollback: supabase/rollback/20270328120000_es_from_it_course.down.sql.
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

do $$
begin
  if exists (select 1 from public.curriculum_units where id ~ '^esi-')
     or exists (select 1 from public.words where id ~ '^esi-') then
    raise exception 'es_from_it_course: ya hay contenido con el prefijo esi';
  end if;
  if not public.content_prefix_allowed('jpt', 'ja') then
    raise exception 'es_from_it_course: falta 20270327120000_ja_from_pt_course.sql';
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
        ('es', 'esi'));
$$;

insert into public.courses (code, target_language, source_language, is_default, position, status, content_prefix)
values ('es-from-it', 'es', 'it', false, 30, 'hidden', 'esi')
on conflict (code) do nothing;

do $$
begin
  if not exists (select 1 from public.courses
                 where code = 'es-from-it' and target_language = 'es' and source_language = 'it'
                   and content_prefix = 'esi' and not is_default) then
    raise exception 'es_from_it_course: es-from-it no quedó como se esperaba';
  end if;
end;
$$;
