-- Vuelta atrás de 20270504120000_coach_rewards: el cofre vuelve a traer 50 Polys y, la primera vez, el marco
-- Semana 1 (20270427120000_coach_chest). Lo ganado se conserva: quedan el registro de cofres abiertos y las
-- fichas de los exclusivos que alguien ya tiene. Volver a aplicar no paga dos veces, y a cada cofre abierto le
-- pone el mismo número (por orden de apertura).
create or replace function public.coach_week_reward()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object('polys', 50, 'item', 'frame_coach_week_1')
$$;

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
drop function if exists public.coach_chest_reward(integer);

alter table public.coach_week_rewards drop constraint if exists coach_week_rewards_chest_key;
alter table public.coach_week_rewards drop column if exists chest;
drop table if exists public.coach_rewards;
delete from public.cosmetic_items i
 where i.id in ('bg_coach_sunrise', 'skin-coach', 'bg_coach_harbor', 'frame_coach_wave', 'skin-astronaut', 'bg_coach_moon')
   and not exists (select 1 from public.user_cosmetics c where c.item_id = i.id)
   and not exists (select 1 from public.coach_week_rewards w where w.item_id = i.id);
