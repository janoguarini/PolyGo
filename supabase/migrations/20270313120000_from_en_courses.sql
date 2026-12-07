-- =====================================================================
-- Cursos para angloparlantes (docs/FROM_EN.md): francés, italiano, portugués, chino, alemán y japonés
-- con la capa de apoyo en inglés. Cada curso tiene su espacio de ids (destino + «e»): fre, ite, pte,
-- zhe, dee, jae; la base asigna el curso por el prefijo (20270108120000_courses_per_language.sql).
--
-- 1. content_prefix_allowed acepta los seis prefijos nuevos (además de ept / eit / efr).
-- 2. Alta de fr-from-en, pt-from-en, it-from-en, zh-from-en, de-from-en y ja-from-en, OCULTOS (status 'hidden'): nadie los ve hasta
--    publicarlos. Los otros tres se dan de alta con su carga.
--
-- Idempotente. Sin cambios de datos existentes. Aborta si algún id ya cae en un espacio nuevo.
-- Rollback: supabase/rollback/20270313120000_from_en_courses.down.sql.
--
-- ESTADO: local. NO aplicada en producción.
-- =====================================================================

do $$
begin
  if exists (select 1 from public.curriculum_units
             where id ~ '^(fre|ite|pte|zhe|dee|jae)-')
     or exists (select 1 from public.words where id ~ '^(fre|ite|pte|zhe|dee|jae)-') then
    raise exception 'from_en_courses: ya hay contenido con un prefijo de curso desde inglés';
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
        ('fr', 'fre'), ('it', 'ite'), ('pt', 'pte'), ('zh', 'zhe'), ('de', 'dee'), ('ja', 'jae'));
$$;

insert into public.courses (code, target_language, source_language, is_default, position, status, content_prefix)
values
  ('fr-from-en', 'fr', 'en', false, 12, 'hidden', 'fre'),
  ('pt-from-en', 'pt', 'en', false, 13, 'hidden', 'pte'),
  ('it-from-en', 'it', 'en', false, 14, 'hidden', 'ite'),
  ('zh-from-en', 'zh', 'en', false, 15, 'hidden', 'zhe'),
  ('de-from-en', 'de', 'en', false, 16, 'hidden', 'dee'),
  ('ja-from-en', 'ja', 'en', false, 17, 'hidden', 'jae')
on conflict (code) do nothing;

do $$
begin
  if (select count(*) from public.courses
      where (code, target_language, content_prefix) in (('fr-from-en', 'fr', 'fre'), ('pt-from-en', 'pt', 'pte'),
                                                     ('it-from-en', 'it', 'ite'), ('zh-from-en', 'zh', 'zhe'),
                                                     ('de-from-en', 'de', 'dee'), ('ja-from-en', 'ja', 'jae'))
        and source_language = 'en' and not is_default) <> 6 then
    raise exception 'from_en_courses: fr/pt/it/zh/de/ja-from-en no quedaron como se esperaba';
  end if;
end;
$$;
