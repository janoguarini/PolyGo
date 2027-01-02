-- Vuelta atrás de 20270520120000_rank_round_numbers: los mínimos de antes (Oro 750, Platino 1150, Diamante
-- 2100, Maestro 2650, Gran Maestro 3250). No toca el ELO ni quita logros, marcos ni Polys ya recibidos.

-- Los logros entregados por el cambio se conservan. Con la función de antes saldrían en la actividad como
-- nuevos: se corren una semana atrás.
update public.user_achievements set unlocked_at = unlocked_at - interval '8 days'
where unlocked_at = public.rank_tiers_changed_at();

do $$
declare
  r record;
  def text;
begin
  for r in
    select * from (values
      ('public.get_friend_activity()'::regprocedure,
       'public.rank_step(h.rating_after) > public.rank_step(h.rating_before)',
       'public.rank_step(h.rating_after, h.created_at) > public.rank_step(h.rating_before, h.created_at)'),
      ('public.get_friend_activity()'::regprocedure,
       'where ua.unlocked_at > now() - interval ''7 days''',
       'where ua.unlocked_at > now() - interval ''7 days'' and ua.unlocked_at <> public.rank_tiers_changed_at()'),
      ('public.friend_cheers_to_push(uuid,bigint,timestamptz)'::regprocedure,
       'join public.rank_tiers() t on',
       'join lateral public.rank_tiers(h.created_at) t on')
    ) as x (fn, old_part, new_part)
  loop
    def := pg_get_functiondef(r.fn);
    if strpos(def, r.new_part) = 0 then
      raise exception 'rank_round_numbers (vuelta atrás): % no tiene el cambio', r.fn;
    end if;
    execute replace(def, r.new_part, r.old_part);
  end loop;
end
$$;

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
drop function public.rank_step(integer, timestamptz);
drop function public.rank_tiers(timestamptz);

create or replace function public.rank_tiers()
returns table (i integer, tier text, min_rating integer, win_mult double precision, loss_mult double precision)
language sql
immutable
set search_path = ''
as $$
  select * from (values
    (1, 'bronze', 0, 1.6::double precision, 0.5::double precision),
    (2, 'silver', 400, 1.3, 0.75),
    (3, 'gold', 750, 1.1, 0.95),
    (4, 'platinum', 1150, 1.0, 1.05),
    (5, 'emerald', 1600, 0.9, 1.4),
    (6, 'diamond', 2100, 0.75, 1.9),
    (7, 'master', 2650, 0.55, 2.2),
    (8, 'grandmaster', 3250, 0.45, 2.25)
  ) as t (i, tier, min_rating, win_mult, loss_mult);
$$;

create or replace function public.season_tier_floor(p_tier text)
returns integer
language sql
immutable
set search_path = ''
as $$
  select case p_tier
    when 'bronze' then 0 when 'silver' then 400 when 'gold' then 750 when 'platinum' then 1150
    when 'emerald' then 1600 when 'diamond' then 2100 when 'master' then 2650 when 'grandmaster' then 3250
  end;
$$;

update public.achievements a
set threshold = t.min_rating,
    description_es = regexp_replace(a.description_es, '\(\d+ de ELO\)', '(' || t.min_rating || ' de ELO)')
from public.rank_tiers() t
where a.metric = 'peak_rating' and a.id = 'peak_' || t.tier and a.threshold <> t.min_rating;

drop function public.rank_tiers_changed_at();
