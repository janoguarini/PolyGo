-- Vuelta atrás de 20270507120000_review_missions_practice: las dos funciones como estaban.

CREATE OR REPLACE FUNCTION public.friend_challenge_progress(p_user uuid, p_id text, p_week timestamp with time zone)
 RETURNS integer
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select case p_id
    when 'play_3' then (
      select count(*)::int from public.battle_players bp join public.battles b on b.id = bp.battle_id
      where bp.user_id = p_user and bp.result is not null and b.ended_at >= p_week)
    when 'review_20' then (
      select coalesce(sum(ls.total_answers), 0)::int from public.learning_sessions ls
      where ls.user_id = p_user and ls.kind = 'review' and ls.completed_at >= p_week)
    when 'friendly_1' then (
      select count(*)::int from public.battle_players me
      join public.battles b on b.id = me.battle_id
      join public.battle_players opp on opp.battle_id = me.battle_id and opp.slot <> me.slot
      where me.user_id = p_user and not b.is_ranked and not b.has_bot
        and me.result is not null and b.ended_at >= p_week
        and public.are_friends(p_user, opp.user_id))
    else 0 end;
$function$;

CREATE OR REPLACE FUNCTION public.poly_mission_metric(p_user uuid, p_metric text, p_day date, p_tz text)
 RETURNS integer
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select case p_metric
    when 'lessons' then (select count(*)::int from public.learning_sessions
                         where user_id = p_user and kind = 'lesson' and local_date = p_day)
    when 'perfect' then (select count(*)::int from public.learning_sessions
                         where user_id = p_user and kind = 'lesson' and local_date = p_day
                           and first_try_correct = first_try_total)
    when 'review' then (select count(*)::int from public.learning_sessions
                        where user_id = p_user and kind = 'review' and local_date = p_day)
    when 'minutes' then (select coalesce(sum(seconds_spent), 0)::int / 60 from public.user_daily_activity
                         where user_id = p_user and activity_date = p_day)
    when 'ranked_play' then (select count(*)::int
                             from public.poly_ranked_valid(p_user, (p_day::timestamp at time zone p_tz), p_tz) v
                             where v.day = p_day)
    when 'ranked_win' then (select count(*)::int
                            from public.poly_ranked_valid(p_user, (p_day::timestamp at time zone p_tz), p_tz) v
                            where v.day = p_day and v.won)
    else 0 end;
$function$;
