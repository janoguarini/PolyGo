-- Vuelta atrás de 20270427120000_coach_chest. Los Polys y el marco ya entregados se conservan: si alguien
-- abrió un cofre quedan la ficha del marco, los orígenes ampliados y el registro de cofres (para que
-- volver a aplicar no pague dos veces). Sin cofres abiertos, la base queda igual que antes.
drop function if exists public.open_coach_chest(uuid);
drop function if exists public.coach_chest(uuid, text, text);
drop function if exists public.coach_week_reward();

create or replace function public.coach_week_review(p_user uuid, p_plan uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with plan as (select * from public.coach_plans where id = p_plan and user_id = p_user)
  select jsonb_build_object(
    'phrases', coalesce((
      select jsonb_agg(jsonb_build_object('key', x.item_key, 'given', x.given, 'now', x.expected)) from (
        select i.item_key, i.given, i.expected from plan
          cross join lateral public.coach_units(p_user, plan.target_language, plan.source_language) u
          join public.coach_items i on i.user_id = p_user and i.target_language = plan.target_language
           and i.source_language = plan.source_language and i.item_key = u.item_key
         where u.practiced and u.state >= 1 and u.last_ok_on is not null and u.last_at >= plan.created_at
           and i.given is not null and i.expected is not null and lower(i.given) <> lower(i.expected)
         -- Las frases primero: se nota más el cambio que en una palabra.
         order by position(' ' in i.expected) > 0 desc, u.state desc, i.failed_at desc nulls last limit 5) x), '[]'::jsonb),
    'topics', coalesce((
      select jsonb_agg(jsonb_build_object('key', d.topic_key, 'topic', d.topic, 'state', coalesce(st.state, 0),
               'correct', r.correct, 'total', r.total) order by d.day)
        from plan
        cross join lateral (select distinct on (y.topic_key) y.* from public.coach_plan_days y
                             where y.plan_id = plan.id and y.topic_key is not null order by y.topic_key, y.day) d
        cross join lateral (
          select sum(t.correct) as correct, sum(t.total) as total from public.coach_topic_results t
           where t.user_id = p_user and t.target_language = plan.target_language
             and t.source_language = plan.source_language and t.topic_key = d.topic_key
             and t.practiced_at >= plan.created_at
           group by t.practiced_on order by t.practiced_on desc limit 1) r
        left join public.coach_topic_states(p_user, plan.target_language, plan.source_language) st
          on st.topic_key = d.topic_key), '[]'::jsonb))
$$;

do $rollback$
declare
  v_def text;
begin
  if not exists (select 1 from public.coach_week_rewards) then
    drop table public.coach_week_rewards;
  end if;
  if not exists (select 1 from public.user_cosmetics where source = 'coach') then
    delete from public.cosmetic_items where source = 'coach';
    alter table public.user_cosmetics drop constraint user_cosmetics_source_check;
    alter table public.user_cosmetics add constraint user_cosmetics_source_check check (source in
      ('polys', 'season', 'premium', 'gift', 'referral', 'event', 'streak', 'course', 'plus', 'level'));
    alter table public.cosmetic_items drop constraint cosmetic_items_source_check;
    alter table public.cosmetic_items add constraint cosmetic_items_source_check check (source in
      ('free', 'polys', 'season', 'premium', 'plus', 'referral', 'event', 'rank', 'streak', 'course', 'level'));
    alter table public.cosmetic_items drop constraint cosmetic_items_exclusive_check;
    alter table public.cosmetic_items add constraint cosmetic_items_exclusive_check check (
      (rarity <> 'exclusive' or source in ('plus', 'referral', 'streak', 'course', 'season', 'level'))
      and (source not in ('plus', 'referral', 'streak', 'course', 'level') or rarity = 'exclusive'));
  end if;
  if not exists (select 1 from public.poly_transactions where reason = 'coach_week') then
    select pg_get_constraintdef(c.oid) into v_def from pg_constraint c
    where c.conname = 'poly_transactions_reason_check' and c.conrelid = 'public.poly_transactions'::regclass;
    alter table public.poly_transactions drop constraint poly_transactions_reason_check;
    execute 'alter table public.poly_transactions add constraint poly_transactions_reason_check '
      || replace(v_def, ',coach_week', '');
  end if;
end;
$rollback$;
