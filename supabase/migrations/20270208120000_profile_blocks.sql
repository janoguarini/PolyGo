-- Bloqueos en el perfil: si uno bloqueó al otro (en cualquier dirección), get_public_profile ya no
-- devuelve el perfil: sólo {id, username, blocked: true, blocked_by_me}. Antes el bloqueado seguía viendo
-- el perfil completo de quien lo bloqueó. La clasificación no cambia: los dos siguen viendo el puesto.
--
-- Misma definición que 20270207120000_public_profile_streak con ese único agregado.

create or replace function public.get_public_profile(p_user_id uuid)
returns jsonb
language plpgsql
stable security definer
set search_path to ''
as $function$
declare
  uid uuid := auth.uid();
  prof public.profiles;
  visibility text;
  show_region boolean;
  is_open boolean;
  result jsonb;
  m jsonb;
  stars jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  select * into prof from public.profiles where id = p_user_id and username is not null;
  if not found then
    return null;
  end if;

  -- Bloqueo en cualquier dirección: ninguno ve el perfil del otro (sí su puesto en la clasificación).
  -- Sólo id, nombre y quién bloqueó a quién (blocked_by_me), para que la app muestre el aviso justo.
  if p_user_id <> uid and public.is_blocked_between(uid, p_user_id) then
    return jsonb_build_object(
      'id', prof.id,
      'username', prof.username,
      'blocked', true,
      'blocked_by_me', exists (select 1 from public.user_blocks b
                               where b.active and b.blocker_id = uid and b.blocked_id = p_user_id)
    );
  end if;

  select s.profile_visibility, s.show_region into visibility, show_region
  from public.user_settings s where s.user_id = p_user_id;
  is_open := p_user_id = uid
    or coalesce(visibility, 'private') = 'public'
    or (visibility = 'friends' and public.are_friends(uid, p_user_id));

  result := jsonb_build_object(
    'id', prof.id,
    'username', prof.username,
    'display_name', prof.display_name,
    'avatar_id', prof.avatar_id,
    'avatar_path', prof.avatar_path,
    'frame_id', prof.frame_id,
    'background_id', prof.background_id,
    'public_code', prof.public_code,
    'created_at', prof.created_at,
    'is_public', is_open,
    'friendship', case when p_user_id = uid then 'self' else public.friendship_state(uid, p_user_id) end,
    'region', case when p_user_id = uid or coalesce(show_region, false) then prof.region end,
    'rating', (select jsonb_build_object('rating', r.rating, 'games_played', r.games_played)
               from public.player_ratings r
               where r.user_id = p_user_id and r.language_code = prof.target_language),
    'xp', (select public.xp_progress(x.total_xp) from public.player_xp x where x.user_id = p_user_id)
  );

  if is_open then
    m := public.achievement_metrics(p_user_id);
    stars := public.lesson_star_totals(p_user_id);
    result := result || jsonb_build_object(
      'stats', (select jsonb_build_object(
                  'wins', r.wins, 'losses', r.losses, 'draws', r.draws,
                  'peak_rating', r.peak_rating, 'best_win_streak', r.best_win_streak)
                from public.player_ratings r
                where r.user_id = p_user_id and r.language_code = prof.target_language),
      'learning', jsonb_build_object(
                  'lessons_completed', m -> 'lessons_completed',
                  -- SRS v1: sólo para las builds publicadas; la app nueva no lo muestra (P2).
                  'words_mastered', m -> 'words_mastered',
                  -- Mastery Engine: null mientras no esté habilitado para mostrarse.
                  'concepts_mastered', public.mastery_display_count(p_user_id, prof.target_language),
                  'best_streak_days', m -> 'best_streak_days',
                  -- Racha actual (la misma regla que la propia: tolera el día de cada zona horaria).
                  'current_streak', public.current_streak(p_user_id),
                  'stars_earned', stars -> 'stars_earned',
                  'golden_lessons', stars -> 'golden_lessons'),
      'achievements', (select coalesce(jsonb_agg(jsonb_build_object(
                          'id', a.id, 'title', a.title_es, 'icon', a.icon, 'category', a.category,
                          'unlocked_at', ua.unlocked_at) order by a.position), '[]'::jsonb)
                       from public.user_achievements ua
                       join public.achievements a on a.id = ua.achievement_id
                       where ua.user_id = p_user_id and a.is_active)
    );
  end if;

  return result;
end;
$function$;
