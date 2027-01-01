-- =====================================================================
-- Actividad de amigos: se ven todas las subidas de rango.
--
-- ESTADO: APLICADA en producción 2027-01-01 (historial 364). Vuelta atrás: supabase/rollback/20270519120000_friend_rank_ups.down.sql
--
-- Antes sólo contaba cruzar un múltiplo de 100. Desde la escalera nueva los rangos no empiezan ahí: entrar a
-- Oro (750), Platino (1150), Maestro (2650) o Gran Maestro (3250), y a casi todas las divisiones, no aparecía.
--
-- Compatibilidad: devuelve las mismas columnas. Las apps 1.0.x y la nueva ya descartan lo que no cambia de rango.
-- Requiere 20270411120000_ranked_elo_curve (rank_tiers).
-- =====================================================================

/** Rating donde empieza el escalón (división o rango) de ese rating. Espejo de stepMin en shared/ranking.ts. */
create or replace function public.rank_step(p_rating integer)
returns integer
language sql
immutable
set search_path = ''
as $$
  with t as (
    select r.tier, r.min_rating, lead(r.min_rating) over (order by r.i) as next_min,
      -- Las divisiones de Bronce se reparten desde 100.
      case when r.tier = 'bronze' then 100 else r.min_rating end as base
    from public.rank_tiers() r
  )
  select max(s.step) from (
    select t.min_rating as step from t
    union all
    select round(t.base + (t.next_min - t.base) * d.n / 3.0)::integer
    from t cross join (values (1), (2)) d(n)
    where t.tier not in ('master', 'grandmaster')
  ) s
  where s.step <= greatest(p_rating, 0)
$$;
revoke all on function public.rank_step(integer) from public, anon, authenticated, service_role;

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
    -- Subidas: entró a una división o a un rango más alto.
    select h.user_id, 'rank_up' as kind, h.rating_before as value, h.rating_after as value2,
      null::text as label, h.created_at as happened_at
    from public.rating_history h join fr on fr.friend_id = h.user_id
    where h.created_at > now() - interval '7 days' and h.reason = 'battle'
      and h.rating_after > h.rating_before
      and public.rank_step(h.rating_after) > public.rank_step(h.rating_before)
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
revoke all on function public.get_friend_activity() from public, anon;
grant execute on function public.get_friend_activity() to authenticated;
