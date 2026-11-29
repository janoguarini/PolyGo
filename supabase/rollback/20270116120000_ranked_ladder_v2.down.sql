-- Reversión de 20270116120000_ranked_ladder_v2: vuelve a la escalera 0/400/700/1000/1300/1600/1900/2200
-- con K simétrico. Cuerpos leídos de producción el 2026-11-28. Ojo: los ratings que ya se movieron con la
-- regla nueva no se recalculan.

create or replace function public.ranked_rating_after(
  p_rating integer, p_opponent integer, p_placed boolean, p_score double precision, p_mult double precision)
returns integer
language sql
immutable
set search_path = ''
as $function$
  select case when not p_placed and p_score < 1 then p_rating
    else greatest(100, p_rating + floor(
      32 * p_mult * (p_score - 1 / (1 + power(10, (p_opponent - p_rating)::double precision / 400)))
      + 0.5)::int) end;
$function$;

create or replace function public.rush_writing(p_rating integer)
returns boolean
language sql
immutable
set search_path = ''
as $function$
  select coalesce(p_rating, 0) >= 700;
$function$;

create or replace function public.bot_skill(p_rating integer)
returns table (accuracy double precision, mean_ms double precision)
language sql
immutable
set search_path = ''
as $function$
  select
    case when p_rating <= 100 then 0.5
         when p_rating >= 2200 then 0.97
         else s.acc0 + (s.acc1 - s.acc0) * (p_rating - s.r0)::double precision / (s.r1 - s.r0) end,
    case when p_rating <= 100 then 6500
         when p_rating >= 2200 then 1200
         else s.ms0 + (s.ms1 - s.ms0) * (p_rating - s.r0)::double precision / (s.r1 - s.r0) end
  from (values
    (100, 0.5::double precision, 6500::double precision, 400, 0.68::double precision, 4200::double precision),
    (400, 0.68, 4200, 1000, 0.82, 2700),
    (1000, 0.82, 2700, 1600, 0.91, 1800),
    (1600, 0.91, 1800, 2200, 0.97, 1200)
  ) as s (r0, acc0, ms0, r1, acc1, ms1)
  where (p_rating < 100 and s.r0 = 100)
     or (p_rating >= 2200 and s.r1 = 2200)
     or (p_rating >= s.r0 and p_rating < s.r1);
$function$;

create or replace function admin.tier_index(p_rating integer)
returns integer
language sql
immutable
set search_path = ''
as $function$
  select coalesce(max(i), 0)::int
  from unnest(array[0, 400, 700, 1000, 1300, 1600, 1900, 2200]) with ordinality t (min_rating, i)
  where p_rating >= t.min_rating
$function$;

do $$
declare
  r record;
  def text;
  found integer;
begin
  for r in
    select * from (values
      ('public.claim_share_reward(text,text)'::regprocedure,
       '(select r.tier, r.min_rating from public.rank_tiers() r where r.min_rating > 0)',
       $old$(values ('silver', 400), ('gold', 700), ('platinum', 1000), ('emerald', 1300),
                   ('diamond', 1600), ('master', 1900), ('grandmaster', 2200))$old$),
      ('public.poly_earnings(uuid,text)'::regprocedure,
       '(select r.tier, r.min_rating from public.rank_tiers() r where r.min_rating > 0)',
       $old$(values ('silver', 400), ('gold', 700), ('platinum', 1000), ('emerald', 1300),
            ('diamond', 1600), ('master', 1900), ('grandmaster', 2200))$old$),
      ('public.admin_ranked(date,date,jsonb)'::regprocedure,
       'public.rank_min_ratings()',
       'array[0, 400, 700, 1000, 1300, 1600, 1900, 2200]')
    ) as x (fn, current_text, original)
  loop
    def := pg_get_functiondef(r.fn);
    found := (length(def) - length(replace(def, r.current_text, ''))) / length(r.current_text);
    if found = 0 then
      continue; -- ya revertida
    elsif found <> 1 then
      raise exception 'ranked_ladder_v2 rollback: % tiene % apariciones', r.fn, found;
    end if;
    execute replace(def, r.current_text, r.original);
  end loop;
end
$$;

update public.achievements a
set threshold = t.min_rating,
    description_es = regexp_replace(a.description_es, '\(\d+ de ELO\)', '(' || t.min_rating || ' de ELO)')
from (values ('silver', 400), ('gold', 700), ('platinum', 1000), ('emerald', 1300),
             ('diamond', 1600), ('master', 1900), ('grandmaster', 2200)) as t (tier, min_rating)
where a.metric = 'peak_rating' and a.id = 'peak_' || t.tier;

drop function public.rank_min_ratings();
drop function public.rank_tiers();
