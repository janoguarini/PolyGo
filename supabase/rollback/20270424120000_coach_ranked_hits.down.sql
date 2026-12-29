-- Vuelta atrás de 20270424120000_coach_ranked_hits. El servidor de partidas puede quedar como está: sin la función
-- sigue jugando igual. Se pierden los aciertos guardados; lo practicado en el Coach queda.
-- coach_units, tal cual en 20270421120000_coach_plan:
create or replace function public.coach_units(p_user uuid, p_lang text, p_source text)
returns table (
  unit_key text, state smallint, item_key text, origin text, practiced boolean,
  last_ok_on date, last_fail_at timestamptz, last_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  with items as materialized (
    select i.* from public.coach_items i
     where i.user_id = p_user and i.target_language = p_lang and i.source_language = p_source
       and not i.excused
  ), results as materialized (
    select r.item_key, r.practiced_at, r.practiced_on, r.first_try_correct
      from public.coach_item_results r
     where r.user_id = p_user and r.target_language = p_lang and r.source_language = p_source
  ), events as (
    select i.unit_key, r.practiced_at as at, r.practiced_on as on_day, r.first_try_correct as ok, true as coach
      from items i join results r using (item_key)
    union all
    select i.unit_key, i.failed_at, null, false, false from items i where i.failed_at is not null
    union all
    -- Entrenado antes de que existieran los estados: Te salió.
    select i.unit_key, i.trained_at, i.trained_at::date, true, true from items i
     where i.trained_at is not null and not exists (
       select 1 from results r where r.item_key = i.item_key and r.practiced_at <= i.trained_at)
  ), fails as (
    select e.unit_key, max(e.at) filter (where not e.ok) as last_fail, bool_or(e.coach) as coach,
           max(e.at) as last_at
      from events e group by e.unit_key
  ), days as (
    select f.unit_key, f.last_fail, f.coach, f.last_at,
           count(distinct e.on_day) filter (where e.ok and e.at > f.last_fail) as good,
           max(e.on_day) filter (where e.ok) as last_ok_on
      from fails f join events e using (unit_key)
     -- Una frase del Coach que siempre le salió no es un error.
     where f.last_fail is not null
     group by f.unit_key, f.last_fail, f.coach, f.last_at
  ), srs as (
    select i.unit_key, min(coalesce(p.stage, 0)) as stage
      from items i
      cross join lateral unnest(i.word_ids) w(id)
      left join public.user_word_progress p on p.user_id = p_user and p.word_id = w.id
     group by i.unit_key
    having bool_and(i.origin in ('lesson', 'word'))
  ), shown as (
    select distinct on (i.unit_key) i.unit_key, i.item_key, i.origin
      from items i
     order by i.unit_key, (i.origin = 'coach'), i.failed_at desc nulls last, i.item_key
  )
  select d.unit_key,
         case when d.coach then least(d.good, 2)
              when s.stage >= 3 then 2 when s.stage >= 1 then 1 else 0 end::smallint,
         shown.item_key, shown.origin, d.coach, d.last_ok_on, d.last_fail, d.last_at
    from days d
    join shown using (unit_key)
    left join srs s using (unit_key)
$$;

drop function if exists public.coach_battle_hit(uuid, text), public.record_battle_hits(uuid, uuid, text, text, jsonb);
drop table if exists public.battle_hits;
