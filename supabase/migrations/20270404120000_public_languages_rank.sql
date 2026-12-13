-- =====================================================================
-- «Idiomas que estudia»: rango Ranked de cada idioma en vez del nivel (pedido del dueño 2026-12-13).
--
-- ESTADO: NO aplicada en producción.
-- get_public_languages(p_user_id) suma a cada curso `rating` (ELO de ese idioma, null si nunca jugó) y
-- `placed` (ganó al menos una partida, como isPlaced en shared/ranking.ts), y ordena de mayor a menor ELO
-- (los sin posicionar al final; a igual ELO, el que estudia ahora primero). Misma visibilidad que antes;
-- los campos viejos siguen igual, así que la app publicada no se rompe (sólo cambia el orden).
-- Rollback: volver a aplicar supabase/migrations/20270122130000_public_profile_languages.sql.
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
             'current', uc.course_code = prof.active_course_code,
             'rating', r.rating,
             'placed', coalesce(r.wins, 0) > 0)
           order by (coalesce(r.wins, 0) > 0) desc,
                    r.rating desc nulls last,
                    (uc.course_code = prof.active_course_code) desc,
                    uc.last_selected_at desc nulls last, uc.enrolled_at)
    from public.user_courses uc
    join public.courses c on c.code = uc.course_code
    left join public.player_ratings r
      on r.user_id = uc.user_id and r.language_code = c.target_language
    where uc.user_id = p_user_id), '[]'::jsonb);
end;
$$;

revoke all on function public.get_public_languages(uuid) from public, anon;
grant execute on function public.get_public_languages(uuid) to authenticated;
