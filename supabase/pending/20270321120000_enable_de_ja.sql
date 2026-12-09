-- =====================================================================
-- Apertura del alemán y del japonés (versión 1.0 de la app): los cursos de-from-es y ja-from-es pasan a
-- 'available' y los idiomas también (content_status, como el francés en 20261203130000_enable_fr). Requiere las cargas (20270306120000,
-- 20270309120000, 20270310120000, 20270312120000) y sus publicaciones (pending/20270307120000,
-- 20270309120100, 20270310120100, 20270312120100). Los cursos para angloparlantes y francófonos
-- (de/ja-from-en, de/ja-from-fr) se abren en sus propias publicaciones (courses.status).
--
-- Cambia 4 filas: public.languages de/ja (content_status 'available'; is_target_available queda como
-- el francés y el español, que funcionan en false) y
-- public.courses de-from-es / ja-from-es (status 'available', como shared/courses.ts). No toca
-- ranked_available (alemán y japonés siguen sin Ranked), contenido, esquema ni datos de usuarios.
-- Idempotente.
-- Rollback: supabase/rollback/20270321120000_enable_de_ja.down.sql (vuelve a 'hidden').
-- =====================================================================

do $polygo_enable_de_ja$
declare
  v record;
  v_units int;
begin

for v in
  select * from (values ('de', 'de-from-es', 42), ('ja', 'ja-from-es', 40)) as t(lang, course, units)
loop
  if not exists (select 1 from public.languages where code = v.lang) then
    raise exception 'enable_de_ja: no existe el idioma %', v.lang;
  end if;
  if (select ranked_available from public.languages where code = v.lang) then
    raise exception 'enable_de_ja: % tiene ranked_available; esta migración no decide Ranked', v.lang;
  end if;
  if not exists (select 1 from public.courses where code = v.course) then
    raise exception 'enable_de_ja: no existe el curso %', v.course;
  end if;

  -- El curso entero tiene que estar publicado (A1–B1), nada en borrador.
  select count(*) filter (where is_published) into v_units
  from public.curriculum_units where course_code = v.course;
  if v_units <> v.units
     or exists (select 1 from public.curriculum_units where course_code = v.course and not is_published) then
    raise exception 'enable_de_ja: % tiene % unidades publicadas (se esperaban %, todas)',
      v.course, v_units, v.units;
  end if;

  update public.languages set content_status = 'available'
   where code = v.lang and content_status <> 'available';

  update public.courses set status = 'available'
   where code = v.course and status is distinct from 'available';
end loop;

if exists (select 1 from public.languages where code in ('de', 'ja')
             and (content_status <> 'available' or ranked_available))
   or exists (select 1 from public.courses where code in ('de-from-es', 'ja-from-es')
                and status is distinct from 'available') then
  raise exception 'enable_de_ja: el estado final no es el esperado';
end if;

end
$polygo_enable_de_ja$;
