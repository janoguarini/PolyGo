-- Reversión de 20270117120000_ranked_level_mix: rush_levels vuelve a A1 / A1+A2 (desde 400).
-- Cuerpo leído de producción el 2026-11-28.

create or replace function public.rush_levels(p_rating integer)
returns text[]
language sql
immutable
set search_path = ''
as $function$
  select case when coalesce(p_rating, 0) >= 400 then array['A1', 'A2'] else array['A1'] end;
$function$;
