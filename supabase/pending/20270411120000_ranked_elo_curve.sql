-- ELO más duro desde Esmeralda (espejo de TIERS en shared/ranking.ts): se gana menos y se pierde más.
-- Partida pareja: Esmeralda +14/-22, Diamante +12/-30, Maestro +9/-35, Gran Maestro +7/-36.
-- Sólo cambian multiplicadores de public.rank_tiers(); los mínimos de cada rango quedan igual, así que
-- recompensas, logros y panel no cambian. El servidor de partidas calcula con shared/ranking.ts; esta
-- copia la usa ranked_rating_after (RPC viejas).
-- Datos: al 2026-12-28 el rating máximo es 633 (Plata): no afecta a nadie.
-- Reversión: supabase/rollback/20270411120000_ranked_elo_curve.down.sql.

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
