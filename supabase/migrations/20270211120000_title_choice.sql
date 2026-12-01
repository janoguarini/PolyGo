-- Título elegido visible para los demás. Antes se guardaba sólo en el teléfono de cada uno, así
-- que en el perfil de otro se veía el título de su nivel, no el que eligió.
--
--  * profiles.title_choice: uno de los títulos de src/features/xp/titles.ts (LEVEL_TITLES) o null
--    («Automático», el de su nivel).
--  * set_title_choice(p_title): sólo el propio usuario; valida que el título exista y que su nivel
--    (player_xp → xp_progress) lo tenga desbloqueado. Mismos niveles que LEVEL_TITLES: cambiar juntos.
--  * get_public_profile: suma title_choice (como el avatar: no depende de la visibilidad).

alter table public.profiles add column if not exists title_choice text;

create or replace function public.title_min_level(p_title text)
returns integer
language sql
immutable
set search_path to ''
as $function$
  select case p_title
    when 'Novato' then 1 when 'Principiante' then 5 when 'Aprendiz' then 10
    when 'Explorador' then 20 when 'Intermedio' then 30 when 'Avanzado' then 40
    when 'Experto' then 50 when 'Especialista' then 60 when 'Maestro' then 75
    when 'Gran Maestro' then 90 when 'Políglota Élite' then 100
  end;
$function$;

create or replace function public.set_title_choice(p_title text)
returns text
language plpgsql
security definer
set search_path to ''
as $function$
declare
  uid uuid := auth.uid();
  v_level int;
  v_min int;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if p_title is not null then
    v_min := public.title_min_level(p_title);
    if v_min is null then
      raise exception 'unknown_title' using errcode = '22023';
    end if;
    select coalesce((public.xp_progress(x.total_xp) ->> 'level')::int, 0) into v_level
      from public.player_xp x where x.user_id = uid;
    -- El primero (Novato) está siempre disponible, también en el nivel 0.
    if v_min > 1 and coalesce(v_level, 0) < v_min then
      raise exception 'title_locked' using errcode = '22023';
    end if;
  end if;
  update public.profiles set title_choice = p_title where id = uid;
  return p_title;
end;
$function$;

revoke all on function public.set_title_choice(text) from public, anon;
grant execute on function public.set_title_choice(text) to authenticated;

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
    -- Título elegido en Editar perfil (la app lo muestra si sigue desbloqueado para su nivel).
    'title_choice', prof.title_choice,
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
