-- Ranked: escalera v2 (docs/RANKING_SYSTEM.md). Espejo en SQL de shared/ranking.ts y shared/bots.ts.
--
--   · Rangos más anchos: Bronce 0 · Plata 400 · Oro 750 · Platino 1150 · Esmeralda 1600 · Diamante 2100 ·
--     Maestro 2650 · Gran Maestro 3250 (antes 0/400/700/1000/1300/1600/1900/2200).
--   · ELO asimétrico por rango: lo que se gana × win_mult y lo que se pierde × loss_mult (Bronce 1,6/0,5 …
--     Gran Maestro 0,8/1,5).
--
-- Fuente única en la base: public.rank_tiers(). La usan ranked_rating_after (liquidación de las RPC
-- viejas; el servidor de partidas calcula con shared/ranking.ts y settle_battle guarda lo que recibe),
-- admin.tier_index, admin_ranked, poly_earnings (Polys por rango alcanzado) y claim_share_reward.
-- También: rush_writing (escribir desde Oro = 750), bot_skill (curva del bot viejo) y los umbrales de los
-- logros peak_*.
--
-- poly_earnings, claim_share_reward y admin_ranked son largas: en vez de copiar el cuerpo, se toma la
-- definición viva y se reemplaza SOLO la lista de umbrales, exigiendo que aparezca exactamente una vez
-- (si no, la migración aborta entera). Idempotente: si ya está aplicada, no encuentra la lista vieja y
-- verifica que esté la nueva.
--
-- Datos: al 2026-11-28 nadie supera 183 de rating (todos en Bronce): ningún jugador cambia de rango.
-- Reversión: supabase/rollback/20270116120000_ranked_ladder_v2.down.sql.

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

comment on function public.rank_tiers() is
  'Escalera de rangos (espejo de TIERS en shared/ranking.ts): mínimo y multiplicadores de victoria/derrota.';

create or replace function public.rank_min_ratings()
returns integer[]
language sql
immutable
set search_path = ''
as $$
  select array_agg(t.min_rating order by t.i) from public.rank_tiers() t;
$$;

-- Liquidación de las RPC viejas: misma fórmula que computeRatingChange (Math.round = floor(x + 0,5)).
create or replace function public.ranked_rating_after(
  p_rating integer, p_opponent integer, p_placed boolean, p_score double precision, p_mult double precision)
returns integer
language sql
immutable
set search_path = ''
as $$
  select case when not p_placed and p_score < 1 then p_rating
    else greatest(100, p_rating + floor(32 * p_mult * m.mult * s.surprise + 0.5)::int) end
  from (select p_score - 1 / (1 + power(10, (p_opponent - p_rating)::double precision / 400)) as surprise) s
  cross join lateral (
    select case when s.surprise > 0 then t.win_mult when s.surprise < 0 then t.loss_mult else 1 end as mult
    from public.rank_tiers() t
    where t.min_rating <= greatest(coalesce(p_rating, 0), 0)
    order by t.min_rating desc
    limit 1
  ) m;
$$;

-- Escribir en Word Rush clásico desde Oro (WRITING.minRating = Oro).
create or replace function public.rush_writing(p_rating integer)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select coalesce(p_rating, 0) >= (select t.min_rating from public.rank_tiers() t where t.tier = 'gold');
$$;

-- Curva del bot viejo (BOT_CONFIG.skillCurve): los puntos siguen a Plata, Platino, Diamante y GM.
create or replace function public.bot_skill(p_rating integer)
returns table (accuracy double precision, mean_ms double precision)
language sql
immutable
set search_path = ''
as $$
  select
    case when p_rating <= 100 then 0.5
         when p_rating >= 3250 then 0.97
         else s.acc0 + (s.acc1 - s.acc0) * (p_rating - s.r0)::double precision / (s.r1 - s.r0) end,
    case when p_rating <= 100 then 6500
         when p_rating >= 3250 then 1200
         else s.ms0 + (s.ms1 - s.ms0) * (p_rating - s.r0)::double precision / (s.r1 - s.r0) end
  from (values
    (100, 0.5::double precision, 6500::double precision, 400, 0.68::double precision, 4200::double precision),
    (400, 0.68, 4200, 1150, 0.82, 2700),
    (1150, 0.82, 2700, 2100, 0.91, 1800),
    (2100, 0.91, 1800, 3250, 0.97, 1200)
  ) as s (r0, acc0, ms0, r1, acc1, ms1)
  where (p_rating < 100 and s.r0 = 100)
     or (p_rating >= 3250 and s.r1 = 3250)
     or (p_rating >= s.r0 and p_rating < s.r1);
$$;

create or replace function admin.tier_index(p_rating integer)
returns integer
language sql
immutable
set search_path = ''
as $$
  select coalesce(max(t.i), 0)::int from public.rank_tiers() t where p_rating >= t.min_rating
$$;

-- Funciones largas: sólo la lista de umbrales (ver cabecera).
do $$
declare
  r record;
  def text;
  found integer;
begin
  for r in
    select * from (values
      ('public.claim_share_reward(text,text)'::regprocedure,
       $re$\(values \('silver', 400\), \('gold', 700\), \('platinum', 1000\), \('emerald', 1300\),\s+\('diamond', 1600\), \('master', 1900\), \('grandmaster', 2200\)\)$re$,
       '(select r.tier, r.min_rating from public.rank_tiers() r where r.min_rating > 0)'),
      ('public.poly_earnings(uuid,text)'::regprocedure,
       $re$\(values \('silver', 400\), \('gold', 700\), \('platinum', 1000\), \('emerald', 1300\),\s+\('diamond', 1600\), \('master', 1900\), \('grandmaster', 2200\)\)$re$,
       '(select r.tier, r.min_rating from public.rank_tiers() r where r.min_rating > 0)'),
      ('public.admin_ranked(date,date,jsonb)'::regprocedure,
       $re$array\[0, 400, 700, 1000, 1300, 1600, 1900, 2200\]$re$,
       'public.rank_min_ratings()')
    ) as x (fn, pattern, replacement)
  loop
    def := pg_get_functiondef(r.fn);
    found := regexp_count(def, r.pattern);
    if found = 0 and strpos(def, r.replacement) > 0 then
      continue; -- ya aplicada
    elsif found <> 1 then
      raise exception 'ranked_ladder_v2: % tiene % listas de umbrales (se esperaba 1)', r.fn, found;
    end if;
    execute regexp_replace(def, r.pattern, r.replacement);
  end loop;
end
$$;

-- Logros «Escalador»: umbral = mínimo del rango (shared/achievements.ts); el texto conserva su estilo
-- y sólo cambia el número.
update public.achievements a
set threshold = t.min_rating,
    description_es = regexp_replace(a.description_es, '\(\d+ de ELO\)', '(' || t.min_rating || ' de ELO)')
from public.rank_tiers() t
where a.metric = 'peak_rating' and a.id = 'peak_' || t.tier
  and (a.threshold is distinct from t.min_rating
       or a.description_es !~ ('\(' || t.min_rating || ' de ELO\)'));

-- Postcheck: todo apunta a la escalera nueva.
do $$
begin
  if public.rank_min_ratings() <> array[0, 400, 750, 1150, 1600, 2100, 2650, 3250] then
    raise exception 'ranked_ladder_v2: rank_tiers inesperado';
  end if;
  if admin.tier_index(749) <> 2 or admin.tier_index(750) <> 3 or admin.tier_index(3250) <> 8 then
    raise exception 'ranked_ladder_v2: admin.tier_index';
  end if;
  if public.ranked_rating_after(250, 250, true, 1, 1) <> 276
     or public.ranked_rating_after(250, 250, true, 0, 1) <> 242
     or public.ranked_rating_after(3400, 3400, true, 1, 1) <> 3413
     or public.ranked_rating_after(3400, 3400, true, 0, 1) <> 3376
     or public.ranked_rating_after(100, 110, false, 0, 1) <> 100 then
    raise exception 'ranked_ladder_v2: ranked_rating_after';
  end if;
  if public.rush_writing(749) or not public.rush_writing(750) then
    raise exception 'ranked_ladder_v2: rush_writing';
  end if;
  if exists (
    select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname in ('public', 'admin')
      and p.proname in ('claim_share_reward', 'poly_earnings', 'admin_ranked')
      and pg_get_functiondef(p.oid) ~ '(\(''gold'', 700\)|1900, 2200\])'
  ) then
    raise exception 'ranked_ladder_v2: quedan umbrales viejos';
  end if;
  if exists (
    select 1 from public.achievements a join public.rank_tiers() t on a.id = 'peak_' || t.tier
    where a.metric = 'peak_rating' and a.threshold <> t.min_rating
  ) then
    raise exception 'ranked_ladder_v2: logros peak_*';
  end if;
end
$$;
