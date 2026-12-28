-- =====================================================================
-- Premios por nivel de XP (2 al 100): Polys, energía completa, marcos y fondos exclusivos.
-- Espejo de shared/levelRewards.ts y shared/cosmetics.ts (supabase/tests/levelRewards.test.mjs).
--
-- ESTADO: PREPARADA, NO APLICADA.
--
--   * sync_level_rewards() entrega lo que falte según player_xp.level (que sólo escribe sync_xp), una
--     vez por nivel (clave primaria de player_level_rewards y clave única de poly_transactions).
--   * Los niveles que cada jugador ya tenía al aplicar esto quedan marcados `legacy`: reciben sus
--     marcos y fondos, pero no Polys ni energía.
--   * No cambia sync_xp, la curva, el ELO ni los presupuestos diarios de Polys. Las apps anteriores no
--     llaman a esta función: sus premios quedan pendientes y se entregan al actualizar.
-- Se puede correr dos veces. Rollback: supabase/rollback/20270412120000_level_rewards.down.sql
-- =====================================================================

-- ---------- orígenes nuevos ----------
alter table public.cosmetic_items drop constraint cosmetic_items_source_check;
alter table public.cosmetic_items add constraint cosmetic_items_source_check check (source in
  ('free', 'polys', 'season', 'premium', 'plus', 'referral', 'event', 'rank', 'streak', 'course', 'level'));
alter table public.cosmetic_items drop constraint cosmetic_items_exclusive_check;
alter table public.cosmetic_items add constraint cosmetic_items_exclusive_check check (
  (rarity <> 'exclusive' or source in ('plus', 'referral', 'streak', 'course', 'season', 'level'))
  and (source not in ('plus', 'referral', 'streak', 'course', 'level') or rarity = 'exclusive'));
alter table public.user_cosmetics drop constraint user_cosmetics_source_check;
alter table public.user_cosmetics add constraint user_cosmetics_source_check check (source in
  ('polys', 'season', 'premium', 'gift', 'referral', 'event', 'streak', 'course', 'plus', 'level'));

-- Motivo 'level_up' sin perder los que ya existan (mismo método que 20261231160000_share_rewards).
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
  if v_def ~ '\mlevel_up\M' then
    return;
  end if;
  select array_agg(m[1] order by m[1]) into v_vals from regexp_matches(v_def, '''([a-z_]+)''::text', 'g') m;
  if v_vals is null then
    v_vals := string_to_array((regexp_match(v_def, '\{([a-z_,]+)\}'))[1], ',');
  end if;
  if v_vals is null or cardinality(v_vals) < 10 then
    raise exception 'poly_transactions_reason_check: no se pudieron leer los motivos (%)', v_def;
  end if;
  alter table public.poly_transactions drop constraint poly_transactions_reason_check;
  execute format(
    'alter table public.poly_transactions add constraint poly_transactions_reason_check check (reason = any (%L::text[]))',
    v_vals || array['level_up']);
end;
$migration$;

-- ---------- catálogo (posiciones 50–64; lo retirado se corre a 80–95) ----------
update public.cosmetic_items set position = position + 20 where is_retired and position between 60 and 75
  and not exists (select 1 from public.cosmetic_items where id = 'frame_level_10');
insert into public.cosmetic_items (id, kind, rarity, price, source, position, is_available) values
  ('frame_level_10', 'frame', 'exclusive', null, 'level', 50, true),
  ('frame_level_20', 'frame', 'exclusive', null, 'level', 51, true),
  ('frame_level_30', 'frame', 'exclusive', null, 'level', 52, true),
  ('frame_level_40', 'frame', 'exclusive', null, 'level', 53, true),
  ('frame_level_50', 'frame', 'exclusive', null, 'level', 54, true),
  ('frame_level_60', 'frame', 'exclusive', null, 'level', 55, true),
  ('frame_level_70', 'frame', 'exclusive', null, 'level', 56, true),
  ('frame_level_80', 'frame', 'exclusive', null, 'level', 57, true),
  ('frame_level_90', 'frame', 'exclusive', null, 'level', 58, true),
  ('frame_level_100', 'frame', 'exclusive', null, 'level', 59, true),
  ('bg_level_15', 'background', 'exclusive', null, 'level', 60, true),
  ('bg_level_25', 'background', 'exclusive', null, 'level', 61, true),
  ('bg_level_45', 'background', 'exclusive', null, 'level', 62, true),
  ('bg_level_65', 'background', 'exclusive', null, 'level', 63, true),
  ('bg_level_85', 'background', 'exclusive', null, 'level', 64, true)
on conflict (id) do nothing;

-- ---------- regla (espejo de levelReward()) ----------
create or replace function public.level_reward(p_level integer)
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select case
    when p_level is null or p_level < 2 or p_level > 100 then
      jsonb_build_object('polys', 0, 'energy', false, 'item', null)
    when p_level % 10 = 0 then
      jsonb_build_object('polys', 50, 'energy', false, 'item', 'frame_level_' || p_level)
    when p_level in (15, 25, 45, 65, 85) then
      jsonb_build_object('polys', 0, 'energy', false, 'item', 'bg_level_' || p_level)
    when p_level % 10 = 1 then
      jsonb_build_object('polys', 0, 'energy', true, 'item', null)
    else
      jsonb_build_object('polys', case when p_level % 5 = 0 then 40 else 20 end, 'energy', false, 'item', null)
  end;
$$;

-- ---------- entregas ----------
do $legacy$
begin
  if to_regclass('public.player_level_rewards') is not null then
    return;
  end if;
  create table public.player_level_rewards (
    user_id uuid not null references public.profiles (id) on delete cascade,
    level integer not null check (level between 2 and 100),
    polys integer not null default 0 check (polys >= 0),
    energy boolean not null default false,
    item_id text references public.cosmetic_items (id),
    -- Nivel que ya tenía al lanzarse los premios: sin Polys ni energía.
    legacy boolean not null default false,
    granted_at timestamptz not null default now(),
    primary key (user_id, level)
  );
  insert into public.player_level_rewards (user_id, level, item_id, legacy)
  select x.user_id, g, public.level_reward(g) ->> 'item', true
  from public.player_xp x cross join lateral generate_series(2, least(x.level, 100)) g;
  insert into public.user_cosmetics (user_id, item_id, source)
  select r.user_id, r.item_id, 'level' from public.player_level_rewards r where r.item_id is not null
  on conflict do nothing;
end;
$legacy$;

alter table public.player_level_rewards enable row level security;
revoke all on public.player_level_rewards from anon, authenticated;
grant select on public.player_level_rewards to authenticated;
drop policy if exists "level rewards readable by owner" on public.player_level_rewards;
create policy "level rewards readable by owner" on public.player_level_rewards
  for select to authenticated using (user_id = (select auth.uid()));

/**
 * Entrega los premios de los niveles alcanzados que falten. Devuelve {legacy_level, granted: [{level,
 * polys, energy, item}]}. legacy_level = hasta qué nivel no se pagó por ser anterior al lanzamiento.
 */
create or replace function public.sync_level_rewards()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  reached integer;
  lvl integer;
  rule jsonb;
  v_polys integer;
  v_energy boolean;
  granted jsonb := '[]'::jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  -- El bloqueo serializa dos teléfonos a la vez (y sync_xp del mismo jugador).
  select least(x.level, 100) into reached from public.player_xp x where x.user_id = uid for update;
  for lvl in
    select g from generate_series(2, coalesce(reached, 1)) g
    where not exists (select 1 from public.player_level_rewards r where r.user_id = uid and r.level = g)
    order by g
  loop
    rule := public.level_reward(lvl);
    v_polys := (rule ->> 'polys')::int;
    v_energy := (rule ->> 'energy')::boolean;
    -- Con Plus la energía no se gasta: Polys en su lugar.
    if v_energy and public.has_plus(uid) then
      v_energy := false;
      v_polys := 20;
    end if;
    insert into public.player_level_rewards (user_id, level, polys, energy, item_id)
    values (uid, lvl, v_polys, v_energy, rule ->> 'item');
    if v_polys > 0 then
      perform public.poly_credit(uid, v_polys, 'level_up', lvl::text);
    end if;
    if v_energy then
      insert into public.user_energy (user_id, units, anchor_at)
      values (uid, (public.energy_config() ->> 'max')::int, now())
      on conflict (user_id) do update
        set units = excluded.units, anchor_at = excluded.anchor_at, updated_at = now();
    end if;
    if rule ->> 'item' is not null then
      insert into public.user_cosmetics (user_id, item_id, source)
      values (uid, rule ->> 'item', 'level') on conflict do nothing;
    end if;
    granted := granted || jsonb_build_object(
      'level', lvl, 'polys', v_polys, 'energy', v_energy, 'item', rule ->> 'item');
  end loop;
  return jsonb_build_object(
    'legacy_level', coalesce((select max(r.level) from public.player_level_rewards r
                              where r.user_id = uid and r.legacy), 1),
    'granted', granted);
end;
$$;

revoke all on function public.level_reward(integer) from public, anon;
grant execute on function public.level_reward(integer) to authenticated;
revoke all on function public.sync_level_rewards() from public, anon;
grant execute on function public.sync_level_rewards() to authenticated;
