-- Vuelve a los multiplicadores de 20270116120000_ranked_ladder_v2.sql.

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
    (5, 'emerald', 1600, 0.95, 1.15),
    (6, 'diamond', 2100, 0.9, 1.25),
    (7, 'master', 2650, 0.85, 1.35),
    (8, 'grandmaster', 3250, 0.8, 1.5)
  ) as t (i, tier, min_rating, win_mult, loss_mult);
$$;
