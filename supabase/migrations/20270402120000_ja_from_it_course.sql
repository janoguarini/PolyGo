-- =====================================================================
-- Japonés para italohablantes (docs/FROM_EN.md §8): el curso de siempre (desde español) con la capa de
-- apoyo en italiano. Espacio de ids propio: jai (unidades jai-a1-u01, palabras
-- jai-…, ítems jai.ex.…); la base asigna el curso por el prefijo
-- (20270108120000_courses_per_language.sql).
--
-- 1. content_prefix_allowed acepta ('ja', 'jai') además de los prefijos ya existentes.
-- 2. Alta de ja-from-it, OCULTO (status 'hidden'): nadie lo ve hasta publicarlo.
--
-- Requiere 20270401120000_de_from_it_course.sql (repite su lista de prefijos).
-- Idempotente. Sin cambios de datos existentes. Aborta si algún id ya cae en el espacio esi.
-- Rollback: supabase/rollback/20270402120000_ja_from_it_course.down.sql.
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

do $$
begin
  if exists (select 1 from public.curriculum_units where id ~ '^jai-')
     or exists (select 1 from public.words where id ~ '^jai-') then
    raise exception 'ja_from_it_course: ya hay contenido con el prefijo jai';
  end if;
  if not public.content_prefix_allowed('dei', 'de') then
    raise exception 'ja_from_it_course: falta 20270401120000_de_from_it_course.sql';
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
        ('es', 'esi'), ('fr', 'fri'), ('pt', 'pti'), ('zh', 'zhi'), ('de', 'dei'), ('ja', 'jai'));
$$;

insert into public.courses (code, target_language, source_language, is_default, position, status, content_prefix)
values ('ja-from-it', 'ja', 'it', false, 35, 'hidden', 'jai')
on conflict (code) do nothing;

do $$
begin
  if not exists (select 1 from public.courses
                 where code = 'ja-from-it' and target_language = 'ja' and source_language = 'it'
                   and content_prefix = 'jai' and not is_default) then
    raise exception 'ja_from_it_course: ja-from-it no quedó como se esperaba';
  end if;
end;
$$;
