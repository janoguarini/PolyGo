-- =====================================================================
-- El cofre de la semana del Coach: 50 Polys por semana terminada y, la primera vez, el marco exclusivo
-- «Semana 1». Y el informe del día 7 con sus números.
--
-- ESTADO: PREPARADA, NO APLICADA. Va después de 20270412120000_level_rewards (ya en producción),
-- 20270421120000_coach_plan y 20270424120000_coach_ranked_hits. Rollback:
-- supabase/rollback/20270427120000_coach_chest.down.sql.
--
--   * open_coach_chest(plan) decide y entrega: comprueba que el plan sea de quien llama y que la semana esté
--     terminada, una vez por plan (clave primaria de coach_week_rewards y clave única de
--     poly_transactions). La app no manda montos. Dos teléfonos a la vez: el segundo recibe lo mismo, sin
--     volver a cobrar.
--   * Los valores están en un solo lugar: coach_week_reward().
--   * Lo que ya se entregó se conserva al apagar el Coach.
-- =====================================================================

-- ---------- orígenes nuevos ----------
alter table public.cosmetic_items drop constraint cosmetic_items_source_check;
alter table public.cosmetic_items add constraint cosmetic_items_source_check check (source in
  ('free', 'polys', 'season', 'premium', 'plus', 'referral', 'event', 'rank', 'streak', 'course', 'level', 'coach'));
alter table public.cosmetic_items drop constraint cosmetic_items_exclusive_check;
alter table public.cosmetic_items add constraint cosmetic_items_exclusive_check check (
  (rarity <> 'exclusive' or source in ('plus', 'referral', 'streak', 'course', 'season', 'level', 'coach'))
  and (source not in ('plus', 'referral', 'streak', 'course', 'level', 'coach') or rarity = 'exclusive'));
alter table public.user_cosmetics drop constraint user_cosmetics_source_check;
alter table public.user_cosmetics add constraint user_cosmetics_source_check check (source in
  ('polys', 'season', 'premium', 'gift', 'referral', 'event', 'streak', 'course', 'plus', 'level', 'coach'));

-- Motivo 'coach_week' sin perder los que ya existan (mismo método que 20270412120000_level_rewards).
do $migration$
declare
  v_def text;
  v_vals text[];
begin
  select pg_get_constraintdef(c.oid) into v_def from pg_constraint c
  where c.conname = 'poly_transactions_reason_check' and c.conrelid = 'public.poly_transactions'::regclass;
  if v_def is null then
    raise exception 'poly_transactions_reason_check no existe';
  end if;
  if v_def ~ '\mcoach_week\M' then
    return;
  end if;
  v_vals := string_to_array((regexp_match(v_def, '\{([a-z_,]+)\}'))[1], ',');
  if v_vals is null or cardinality(v_vals) < 10 then
    raise exception 'poly_transactions_reason_check: no se pudieron leer los motivos (%)', v_def;
  end if;
  alter table public.poly_transactions drop constraint poly_transactions_reason_check;
  execute format(
    'alter table public.poly_transactions add constraint poly_transactions_reason_check check (reason = any (%L::text[]))',
    v_vals || array['coach_week']);
end;
$migration$;

-- Posición 65: la que sigue a los premios por nivel (50–64).
insert into public.cosmetic_items (id, kind, rarity, price, source, position, is_available) values
  ('frame_coach_week_1', 'frame', 'exclusive', null, 'coach', 65, true)
on conflict (id) do nothing;

-- ---------- la entrega ----------
create or replace function public.coach_week_reward()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object('polys', 50, 'item', 'frame_coach_week_1')
$$;

create table if not exists public.coach_week_rewards (
  -- Sin llave foránea al plan: si se vuelve atrás con cofres abiertos, los planes se van y esto queda.
  plan_id uuid primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  polys integer not null check (polys >= 0),
  -- El marco, sólo la primera vez.
  item_id text references public.cosmetic_items (id),
  opened_at timestamptz not null default now()
);
create index if not exists coach_week_rewards_user_idx on public.coach_week_rewards (user_id);
alter table public.coach_week_rewards enable row level security;
revoke all on public.coach_week_rewards from public, anon, authenticated;

-- Abre el cofre de una semana terminada. Abrirlo otra vez devuelve lo mismo, sin entregar nada más.
create or replace function public.open_coach_chest(p_plan uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_plan public.coach_plans;
  v_done public.coach_week_rewards;
  v_reward jsonb := public.coach_week_reward();
  v_item text := v_reward ->> 'item';
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  -- Un candado por persona: dos teléfonos, o dos semanas de cursos distintos, no reparten dos marcos.
  perform pg_advisory_xact_lock(hashtextextended('coach_chest:' || uid::text, 0));
  select * into v_plan from public.coach_plans p where p.id = p_plan and p.user_id = uid;
  if not found then
    raise exception 'plan_not_found' using errcode = 'P0002';
  end if;
  if v_plan.completed_at is null then
    raise exception 'week_not_finished' using errcode = '22023';
  end if;
  select * into v_done from public.coach_week_rewards w where w.plan_id = p_plan;
  if found then
    return jsonb_build_object('week', v_plan.week, 'polys', v_done.polys, 'item', v_done.item_id, 'duplicate', true);
  end if;

  insert into public.user_cosmetics (user_id, item_id, source) values (uid, v_item, 'coach') on conflict do nothing;
  if not found then
    v_item := null;
  end if;
  insert into public.coach_week_rewards (plan_id, user_id, polys, item_id)
  values (p_plan, uid, (v_reward ->> 'polys')::integer, v_item);
  perform public.poly_credit(uid, (v_reward ->> 'polys')::integer, 'coach_week', p_plan::text);
  return jsonb_build_object('week', v_plan.week, 'polys', (v_reward ->> 'polys')::integer, 'item', v_item, 'duplicate', false);
end;
$$;

-- Para la pestaña: el cofre que quedó sin abrir en este curso (el más viejo), y qué trae el próximo.
create or replace function public.coach_chest(p_user uuid, p_target text, p_source text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'polys', public.coach_week_reward() -> 'polys',
    'frame', not exists (select 1 from public.user_cosmetics c
                          where c.user_id = p_user and c.item_id = public.coach_week_reward() ->> 'item'),
    'pending', (
      select jsonb_build_object('plan', p.id, 'week', p.week) from public.coach_plans p
       where p.user_id = p_user and p.target_language = p_target and p.source_language = p_source
         and p.completed_at is not null
         and not exists (select 1 from public.coach_week_rewards w where w.plan_id = p.id)
       order by p.week limit 1))
$$;

revoke all on function public.coach_week_reward() from public, anon, authenticated;
revoke all on function public.open_coach_chest(uuid) from public, anon;
grant execute on function public.open_coach_chest(uuid) to authenticated;
revoke all on function public.coach_chest(uuid, text, text) from public, anon, authenticated;
grant execute on function public.coach_chest(uuid, text, text) to service_role;

-- ---------- el informe ----------
-- La de 20270421120000, y además: cuántos superó esta semana, cuántos quedan y, por tema, cuántos eran.
create or replace function public.coach_week_review(p_user uuid, p_plan uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with plan as (select * from public.coach_plans where id = p_plan and user_id = p_user), units as (
    select u.*, i.topic_key,
           -- Cuántos días distintos le había salido antes de esta semana: con dos, ya estaba Superado.
           (select count(distinct e.on_day) from (
              select r.practiced_on as on_day, r.practiced_at as at from public.coach_items k
                join public.coach_item_results r on r.user_id = p_user and r.item_key = k.item_key
                 and r.target_language = k.target_language and r.source_language = k.source_language
               where k.user_id = p_user and k.target_language = plan.target_language
                 and k.source_language = plan.source_language and k.unit_key = u.unit_key and r.first_try_correct
              union all
              select k.trained_on, k.trained_at from public.coach_items k
               where k.user_id = p_user and k.target_language = plan.target_language
                 and k.source_language = plan.source_language and k.unit_key = u.unit_key and k.trained_at is not null
              union all
              select h.practiced_on, h.created_at from public.battle_hits h
               where h.user_id = p_user and h.language_code = plan.target_language and h.unit_key = u.unit_key) e
             where e.at > u.last_fail_at and e.at < plan.created_at) as good_before
      from plan
      cross join lateral public.coach_units(p_user, plan.target_language, plan.source_language) u
      join public.coach_items i on i.user_id = p_user and i.target_language = plan.target_language
       and i.source_language = plan.source_language and i.item_key = u.item_key
  )
  select jsonb_build_object(
    'week', (select week from plan),
    -- Los que quedaron Superados esta semana, y los que siguen por entrenar.
    'beaten', (select count(*) from units where practiced and state = 2 and good_before < 2),
    'to_train', (select public.coach_counts(p_user, plan.target_language, plan.source_language) -> 'to_train' from plan),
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
               'correct', r.correct, 'total', r.total,
               -- De los errores de este tema: cuántos eran esta semana y cuántos siguen por entrenar.
               'were', n.were, 'left', n.left_now) order by d.day)
        from plan
        cross join lateral (select distinct on (y.topic_key) y.* from public.coach_plan_days y
                             where y.plan_id = plan.id and y.topic_key is not null order by y.topic_key, y.day) d
        cross join lateral (
          select sum(t.correct) as correct, sum(t.total) as total from public.coach_topic_results t
           where t.user_id = p_user and t.target_language = plan.target_language
             and t.source_language = plan.source_language and t.topic_key = d.topic_key
             and t.practiced_at >= plan.created_at
           group by t.practiced_on order by t.practiced_on desc limit 1) r
        cross join lateral (
          select count(*) as were, count(*) filter (where w.state = 0) as left_now from units w
           where w.topic_key = d.topic_key and (w.good_before < 2 or w.state < 2)) n
        left join public.coach_topic_states(p_user, plan.target_language, plan.source_language) st
          on st.topic_key = d.topic_key), '[]'::jsonb))
$$;
