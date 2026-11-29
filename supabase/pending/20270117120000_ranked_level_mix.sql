-- Ranked fase 2: qué niveles de contenido entran según el rango (espejo de RANKED_LEVEL_MIX en
-- shared/wordRush.ts; acá sólo los niveles, sin pesos). Lo usa public.rush_questions_in_units (el Word
-- Rush clásico de las builds anteriores, sin servidor de partidas). El servidor de partidas decide con
-- shared/: esta función sólo mantiene a las builds viejas alineadas.
--
-- Depende de 20270116120000_ranked_ladder_v2 (public.rank_tiers): aplicar después.
-- Reversión: supabase/rollback/20270117120000_ranked_level_mix.down.sql.

create or replace function public.rush_levels(p_rating integer)
returns text[]
language sql
immutable
set search_path = ''
as $$
  select case (select t.tier from public.rank_tiers() t
               where t.min_rating <= greatest(coalesce(p_rating, 0), 0)
               order by t.min_rating desc limit 1)
    when 'bronze' then array['A1']
    when 'silver' then array['A1', 'A2']
    when 'gold' then array['A1', 'A2', 'B1']
    when 'platinum' then array['A2', 'B1', 'B2']
    when 'emerald' then array['B1', 'B2', 'C1']
    else array['B2', 'C1', 'IDIOM']
  end;
$$;

do $$
begin
  if public.rush_levels(100) <> array['A1'] or public.rush_levels(400) <> array['A1', 'A2']
     or public.rush_levels(750) <> array['A1', 'A2', 'B1']
     or public.rush_levels(3300) <> array['B2', 'C1', 'IDIOM'] then
    raise exception 'ranked_level_mix: rush_levels inesperado';
  end if;
end
$$;
