-- =====================================================================
-- Perfil de otro jugador: los idiomas que estudia (como en el perfil propio).
--
-- ESTADO: PREPARADA, NO APLICADA (supabase/pending: nada la aplica sola).
-- Función nueva, sin tocar get_public_profile ni datos: get_public_languages(p_user_id) devuelve sus
-- cursos [{course_code, language_code, source_language, start_level, current}] con la MISMA regla de
-- visibilidad que el perfil (público, sólo amigos o privado; uno mismo siempre). Si no puede verlo,
-- devuelve [] (la app no muestra la sección).
-- Rollback: drop function public.get_public_languages(uuid);
-- =====================================================================

create or replace function public.get_public_languages(p_user_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  prof public.profiles;
  visibility text;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into prof from public.profiles where id = p_user_id and username is not null;
  if not found then
    return '[]'::jsonb;
  end if;
  select s.profile_visibility into visibility from public.user_settings s where s.user_id = p_user_id;
  if not (p_user_id = uid
          or coalesce(visibility, 'private') = 'public'
          or (visibility = 'friends' and public.are_friends(uid, p_user_id))) then
    return '[]'::jsonb;
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'course_code', uc.course_code,
             'language_code', c.target_language,
             'source_language', c.source_language,
             'start_level', uc.start_level,
             'current', uc.course_code = prof.active_course_code)
           order by (uc.course_code = prof.active_course_code) desc,
                    uc.last_selected_at desc nulls last, uc.enrolled_at)
    from public.user_courses uc
    join public.courses c on c.code = uc.course_code
    where uc.user_id = p_user_id), '[]'::jsonb);
end;
$$;

revoke all on function public.get_public_languages(uuid) from public, anon;
grant execute on function public.get_public_languages(uuid) to authenticated;
