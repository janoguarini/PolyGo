-- Vuelta atrás de 20270519120000_friend_rank_ups: otra vez sólo al cruzar un múltiplo de 100.
create or replace function public.get_friend_activity()
returns table (
  user_id uuid,
  username text,
  avatar_id text,
  avatar_path text,
  frame_id text,
  kind text,
  value integer,
  value2 integer,
  label text,
  happened_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  with fr as (select * from public.friend_ids((select auth.uid()))),
  week as (select date_trunc('week', now()) as start),
  events as (
    -- Subidas: cruzó un múltiplo de 100 (las divisiones y rangos están en esos escalones).
    select h.user_id, 'rank_up' as kind, h.rating_before as value, h.rating_after as value2,
      null::text as label, h.created_at as happened_at
    from public.rating_history h join fr on fr.friend_id = h.user_id
    where h.created_at > now() - interval '7 days' and h.reason = 'battle'
      and h.rating_after / 100 > h.rating_before / 100
    union all
    select bp.user_id, 'wins_week', count(*)::int, null, null, max(b.ended_at)
    from public.battle_players bp
    join public.battles b on b.id = bp.battle_id
    join fr on fr.friend_id = bp.user_id and fr.open_stats
    where bp.result = 'win' and b.ended_at >= (select start from week)
    group by bp.user_id having count(*) >= 3
    union all
    select ls.user_id, 'reviews_week', sum(ls.total_answers)::int, null, null, max(ls.completed_at)
    from public.learning_sessions ls join fr on fr.friend_id = ls.user_id and fr.open_stats
    where ls.kind = 'review' and ls.completed_at >= (select start from week)
    group by ls.user_id having sum(ls.total_answers) >= 20
    union all
    select ls.user_id, 'lessons_week', count(*)::int, null, null, max(ls.completed_at)
    from public.learning_sessions ls join fr on fr.friend_id = ls.user_id and fr.open_stats
    where ls.kind = 'lesson' and ls.completed_at >= (select start from week)
    group by ls.user_id having count(*) >= 3
    union all
    select ua.user_id, 'achievement', null, null, a.title_es, ua.unlocked_at
    from public.user_achievements ua
    join public.achievements a on a.id = ua.achievement_id and a.is_active
    join fr on fr.friend_id = ua.user_id and fr.open_stats
    where ua.unlocked_at > now() - interval '7 days'
    union all
    select x.friend_id, 'streak', x.streak, null, null, x.last_day::timestamptz
    from (
      select fr.friend_id, public.current_streak(fr.friend_id) as streak,
        (select max(d.activity_date) from public.user_daily_activity d where d.user_id = fr.friend_id) as last_day
      from fr where fr.open_stats
    ) x
    where x.streak in (7, 14, 30, 50, 100, 365)
    union all
    select fr.friend_id, 'new_friend', null, null, null, fr.friends_since
    from fr where fr.friends_since > now() - interval '7 days'
  )
  select e.user_id, p.username, p.avatar_id, p.avatar_path, p.frame_id,
    e.kind, e.value, e.value2, e.label, e.happened_at
  from events e join public.profiles p on p.id = e.user_id and p.username is not null
  where (select auth.uid()) is not null
  order by e.happened_at desc
  limit 30;
$$;
drop function if exists public.rank_step(integer);
