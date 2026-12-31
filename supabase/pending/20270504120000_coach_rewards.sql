-- =====================================================================
-- El cofre del Coach: un exclusivo por mes, durante seis meses.
--
-- ESTADO: APLICADA en producción el 2026-12-31 (historial 348). Va después de 20270427120000_coach_chest (en producción). Rollback:
-- supabase/rollback/20270504120000_coach_rewards.down.sql.
--
--   * El número de cofre es de la persona, no del curso: los que ya abrió, más uno (coach_plans.week se
--     cuenta por curso). Queda guardado en coach_week_rewards.chest, único por persona.
--   * Los premios son filas de coach_rewards. Sumar uno es insertar su ficha y su fila (y en la app, su
--     imagen y sus nombres): no se toca ninguna función.
--   * coach_chest_reward(n) es la única que dice qué trae el cofre n: la usan open_coach_chest para entregar
--     y coach_chest para mostrar.
--   * No se reparte hacia atrás: un premio que se carga para un cofre ya abierto no se le entrega.
-- =====================================================================

-- ---------- catálogo ----------
-- Posiciones 66–71: las que siguen al marco Semana 1 (65), que no cambia.
insert into public.cosmetic_items (id, kind, rarity, price, source, position, is_available) values
  ('bg_coach_sunrise', 'background', 'exclusive', null, 'coach', 66, true),
  ('skin-coach', 'skin', 'exclusive', null, 'coach', 67, true),
  ('bg_coach_harbor', 'background', 'exclusive', null, 'coach', 68, true),
  ('frame_coach_wave', 'frame', 'exclusive', null, 'coach', 69, true),
  ('skin-astronaut', 'skin', 'exclusive', null, 'coach', 70, true),
  ('bg_coach_moon', 'background', 'exclusive', null, 'coach', 71, true)
on conflict (id) do nothing;

-- ---------- los premios ----------
create table if not exists public.coach_rewards (
  chest integer primary key check (chest > 0),
  -- Único: ningún exclusivo sale en dos cofres.
  item_id text unique references public.cosmetic_items (id),
  polys integer not null default 50 check (polys >= 0)
);
alter table public.coach_rewards enable row level security;
revoke all on public.coach_rewards from public, anon, authenticated;

insert into public.coach_rewards (chest, item_id, polys) values
  (1, 'frame_coach_week_1', 50),
  (4, 'bg_coach_sunrise', 50),
  (8, 'skin-coach', 50),
  (12, 'bg_coach_harbor', 50),
  (16, 'frame_coach_wave', 50),
  (20, 'skin-astronaut', 50),
  (24, 'bg_coach_moon', 50)
on conflict do nothing;

-- Qué trae el cofre número p_chest: su fila o, si no tiene, la regla de los Polys.
create or replace function public.coach_chest_reward(p_chest integer)
returns jsonb
language sql
stable
set search_path = ''
as $$
  select jsonb_build_object(
    'chest', p_chest,
    -- Después del mes 6, cada cuarto cofre trae 150 hasta que se le cargue un exclusivo.
    'polys', coalesce(r.polys, case when p_chest > 24 and p_chest % 4 = 0 then 150 else 50 end),
    'item', r.item_id)
  from (select 1) one left join public.coach_rewards r on r.chest = p_chest
$$;

-- ---------- el número de cada cofre ----------
alter table public.coach_week_rewards add column if not exists chest integer;
update public.coach_week_rewards w set chest = n.chest
  from (select plan_id, row_number() over (partition by user_id order by opened_at, plan_id) as chest
          from public.coach_week_rewards) n
 where n.plan_id = w.plan_id and w.chest is null;
alter table public.coach_week_rewards alter column chest set not null;
alter table public.coach_week_rewards drop constraint if exists coach_week_rewards_chest_key;
alter table public.coach_week_rewards add constraint coach_week_rewards_chest_key unique (user_id, chest);

-- ---------- la entrega ----------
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
  v_reward jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  -- Un candado por persona: dos teléfonos, o dos semanas de cursos distintos, no reparten el mismo número.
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
    return jsonb_build_object('week', v_plan.week, 'chest', v_done.chest, 'polys', v_done.polys,
      'item', v_done.item_id, 'duplicate', true);
  end if;

  select public.coach_chest_reward(count(*)::integer + 1) into v_reward
    from public.coach_week_rewards w where w.user_id = uid;
  if v_reward ->> 'item' is not null then
    insert into public.user_cosmetics (user_id, item_id, source) values (uid, v_reward ->> 'item', 'coach')
    on conflict do nothing;
  end if;
  -- clock_timestamp: la hora de adentro del candado, así el orden de las horas es el de los números.
  insert into public.coach_week_rewards (plan_id, user_id, chest, polys, item_id, opened_at)
  values (p_plan, uid, (v_reward ->> 'chest')::integer, (v_reward ->> 'polys')::integer, v_reward ->> 'item',
    clock_timestamp());
  perform public.poly_credit(uid, (v_reward ->> 'polys')::integer, 'coach_week', p_plan::text);
  return v_reward || jsonb_build_object('week', v_plan.week, 'duplicate', false);
end;
$$;

-- Para la pestaña: el cofre que quedó sin abrir en este curso (el más viejo), qué trae el próximo que abra y
-- los cuatro de su mes. De los ya abiertos, lo que recibió.
create or replace function public.coach_chest(p_user uuid, p_target text, p_source text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with n as (
    select count(*)::integer + 1 as chest from public.coach_week_rewards w where w.user_id = p_user
  ), r as (
    select n.chest, public.coach_chest_reward(n.chest) as next from n
  )
  select jsonb_build_object(
    'polys', r.next -> 'polys',
    'frame', exists (select 1 from public.cosmetic_items i where i.id = r.next ->> 'item' and i.kind = 'frame'),
    'pending', (
      select jsonb_build_object('plan', p.id, 'week', p.week) from public.coach_plans p
       where p.user_id = p_user and p.target_language = p_target and p.source_language = p_source
         and p.completed_at is not null
         and not exists (select 1 from public.coach_week_rewards w where w.plan_id = p.id)
       order by p.week limit 1),
    'next', r.next,
    'month', (
      select jsonb_agg(case when w.plan_id is null then public.coach_chest_reward(g.chest)
               else jsonb_build_object('chest', w.chest, 'polys', w.polys, 'item', w.item_id) end order by g.chest)
        from generate_series((r.chest - 1) / 4 * 4 + 1, (r.chest - 1) / 4 * 4 + 4) as g (chest)
        left join public.coach_week_rewards w on w.user_id = p_user and w.chest = g.chest))
  from r
$$;

drop function if exists public.coach_week_reward();
revoke all on function public.coach_chest_reward(integer) from public, anon, authenticated;
revoke all on function public.open_coach_chest(uuid) from public, anon;
grant execute on function public.open_coach_chest(uuid) to authenticated;
revoke all on function public.coach_chest(uuid, text, text) from public, anon, authenticated;
grant execute on function public.coach_chest(uuid, text, text) to service_role;
