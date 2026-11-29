-- Aplicó supabase/migrations/20270121120000_catalog_rewards.sql en producción el 2026-11-29 (catálogo, colección 3).
-- Una sola transacción: guardia (estado del prechequeo 2026-11-29) + migración + historial.
-- Si algo no coincide, aborta sin dejar nada a medias. Rollback: supabase/rollback/20270121120000_catalog_rewards.down.sql
begin;

do $guard$
begin
  if exists (select 1 from supabase_migrations.schema_migrations where version = '20270121120000') then
    raise exception 'guardia: 20270121120000 ya está en el historial';
  end if;
  if to_regclass('public.season_rewards') is not null or to_regclass('public.event_windows') is not null
     or to_regclass('public.season_reward_grants') is not null then
    raise exception 'guardia: las tablas nuevas ya existen';
  end if;
  if exists (select 1 from public.cosmetic_items where id in ('skin-french', 'skin-british', 'skin-italian',
             'skin-chinese', 'skin-portuguese', 'frame_streak_30', 'frame_streak_100', 'frame_streak_365',
             'frame_season_1', 'bg_plus_diamond')) then
    raise exception 'guardia: algún ítem nuevo ya existe';
  end if;
  if (select pg_get_constraintdef(oid) from pg_constraint
      where conrelid = 'public.cosmetic_items'::regclass and conname = 'cosmetic_items_exclusive_check')
     is distinct from $$CHECK (((rarity = 'exclusive'::text) = (source = ANY (ARRAY['plus'::text, 'referral'::text]))))$$ then
    raise exception 'guardia: cosmetic_items_exclusive_check cambió desde el prechequeo';
  end if;
  if exists (select 1 from public.cosmetic_items where position between 60 and 75) then
    raise exception 'guardia: posiciones 60-75 ocupadas';
  end if;
  if (select count(*) from public.seasons) <> 1
     or not exists (select 1 from public.seasons where id = 1 and name = 'Temporada Beta') then
    raise exception 'guardia: la primera temporada no es la Temporada Beta (id 1) o hay más de una';
  end if;
end
$guard$;

-- =====================================================================
-- Catálogo, colección 3: los 9 objetos pendientes con arte, recompensas por racha, idioma y temporada,
-- insignias de temporada, ventanas de eventos y fondo Plus. Diseño: docs/CATALOG_EXPANSION_PLAN.md.
--
-- ESTADO: PREPARADA, NO APLICADA (supabase/pending: nada la aplica sola).
-- Espejos: shared/cosmetics.ts (cosmetic_items; shop.test.mjs) y shared/cosmeticRewards.ts
-- (cosmetic_reward_rules(); catalogRewards.test.mjs).
--
-- Qué cambia (incremental, sin borrar datos):
--   * Orígenes nuevos 'streak' y 'course'. Lo ganado (plus, invitaciones, racha, idioma) es siempre
--     'exclusive' y nunca tiene precio: la base sigue impidiendo venderlo (buy_cosmetic sólo vende
--     source = 'polys').
--   * Los 9 objetos que esperaban arte pasan a is_available = true. Marco Diamante y Fondo Templo a
--     1.300 Polys (aprobado; nunca se vendieron a 1.100). Ningún otro precio cambia.
--   * 10 objetos nuevos (posiciones 37–46); el catálogo retirado se corre a 60–75 (sólo orden).
--   * sync_cosmetic_rewards(): entrega lo ganado por racha (mejor racha que calcula el servidor) e
--     idioma (TODAS las unidades publicadas del nivel en UN mismo curso, y al menos 12: mezclar cursos
--     no suma), una vez cada uno; devuelve el progreso.
--   * Temporadas: season_rewards (configurable por temporada) + close_season() (sólo servidor):
--     premia el RANGO FINAL al cerrar, una vez por jugador y temporada, con historial.
--   * Eventos: event_windows + claim_event_item() (sólo dentro de la ventana).
--   * user_badges admite las 3 insignias de la Temporada 1 (origen 'season').
-- No toca Polys, ELO, invitaciones ni Plus (el fondo Plus usa has_plus y la suspensión que ya existen).
-- Rollback: supabase/rollback/20270121120000_catalog_rewards.down.sql
-- =====================================================================

-- ---------- orígenes y reglas de exclusividad ----------
alter table public.cosmetic_items
  drop constraint cosmetic_items_source_check,
  add constraint cosmetic_items_source_check check (source in
    ('free', 'polys', 'season', 'premium', 'plus', 'referral', 'event', 'rank', 'streak', 'course'));
-- Exclusivo ⇒ se gana (Plus, invitaciones, racha, idioma o temporada); y Plus, invitaciones, racha e
-- idioma son siempre exclusivos. (El marco de temporada viejo, legendario, sigue siendo válido.)
alter table public.cosmetic_items
  drop constraint cosmetic_items_exclusive_check,
  add constraint cosmetic_items_exclusive_check check (
    (rarity <> 'exclusive' or source in ('plus', 'referral', 'streak', 'course', 'season'))
    and (source not in ('plus', 'referral', 'streak', 'course') or rarity = 'exclusive'));
alter table public.user_cosmetics
  drop constraint user_cosmetics_source_check,
  add constraint user_cosmetics_source_check check (source in
    ('polys', 'season', 'premium', 'gift', 'referral', 'event', 'streak', 'course'));

-- ---------- catálogo ----------
update public.cosmetic_items set position = position + 20 where is_retired and position between 40 and 55;

update public.cosmetic_items set is_available = true
where id in ('skin-samurai', 'skin-guardian', 'skin-omega', 'skin-social-explorer', 'skin-team-legend',
             'frame_diamond', 'frame_referral_legend', 'frame_event', 'bg_temple');
update public.cosmetic_items set price = 1300 where id in ('frame_diamond', 'bg_temple') and price = 1100;

insert into public.cosmetic_items (id, kind, rarity, price, source, position, is_available) values
  ('skin-french', 'skin', 'exclusive', null, 'course', 37, true),
  ('skin-british', 'skin', 'exclusive', null, 'course', 38, true),
  ('skin-italian', 'skin', 'exclusive', null, 'course', 39, true),
  ('skin-chinese', 'skin', 'exclusive', null, 'course', 40, true),
  ('skin-portuguese', 'skin', 'exclusive', null, 'course', 41, true),
  ('frame_streak_30', 'frame', 'exclusive', null, 'streak', 42, true),
  ('frame_streak_100', 'frame', 'exclusive', null, 'streak', 43, true),
  ('frame_streak_365', 'frame', 'exclusive', null, 'streak', 44, true),
  ('frame_season_1', 'frame', 'exclusive', null, 'season', 45, true),
  ('bg_plus_diamond', 'background', 'exclusive', null, 'plus', 46, true)
on conflict (id) do nothing;

-- El marco Diamante (temático, a la venta) necesita al menos una skin con la que combine
-- (shared/cosmeticCompatibility.ts): Titán y Diamante, de cristal. El fondo Templo ya figuraba.
insert into public.cosmetic_compatibility (skin_id, item_id) values
  ('skin-titan', 'frame_diamond'), ('skin-diamond', 'frame_diamond')
on conflict do nothing;

-- ---------- insignias de temporada ----------
do $badges$
declare
  c record;
begin
  -- Los CHECK de user_badges no tienen nombre propio: se reemplazan por CHECK con nombre.
  for c in select conname from pg_constraint
           where conrelid = 'public.user_badges'::regclass and contype = 'c' loop
    execute format('alter table public.user_badges drop constraint %I', c.conname);
  end loop;
end
$badges$;
alter table public.user_badges
  add constraint user_badges_badge_id_check check (badge_id in
    ('recruiter', 'ambassador', 'elite_inviter', 'season_1_gold', 'season_1_diamond', 'season_1_grandmaster')),
  add constraint user_badges_source_check check (source in ('referral', 'season'));

-- ---------- reglas (espejo de shared/cosmeticRewards.ts) ----------
create or replace function public.cosmetic_reward_rules()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'streak', jsonb_build_array(
      jsonb_build_object('item', 'frame_streak_30', 'days', 30),
      jsonb_build_object('item', 'frame_streak_100', 'days', 100),
      jsonb_build_object('item', 'frame_streak_365', 'days', 365)),
    'course', jsonb_build_array(
      jsonb_build_object('item', 'skin-french', 'language', 'fr', 'level', 'A2'),
      jsonb_build_object('item', 'skin-british', 'language', 'en', 'level', 'B2'),
      jsonb_build_object('item', 'skin-italian', 'language', 'it', 'level', 'A2'),
      jsonb_build_object('item', 'skin-chinese', 'language', 'zh', 'level', 'A2'),
      jsonb_build_object('item', 'skin-portuguese', 'language', 'pt', 'level', 'A2')),
    'unitsPerLevel', 12);
$$;

/**
 * Avance en un nivel de idioma, POR CURSO (un idioma puede tener varios: inglés desde es/pt/it/fr). Una
 * unidad cuenta si está publicada y tiene TODAS sus lecciones publicadas terminadas (como
 * claim_share_reward). Devuelve {done, total, complete} del mejor curso: primero uno completo
 * (done = total, total >= p_min_units), si no el de más unidades terminadas. Mezclar cursos no suma.
 */
create or replace function public.level_course_progress(p_user uuid, p_language text, p_level text, p_min_units integer)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select jsonb_build_object('done', c.done, 'total', c.total,
                              'complete', c.done = c.total and c.total >= p_min_units)
    from (
      select pu.course, count(*)::int as total, (count(*) filter (where pu.complete))::int as done
      from (
        select u.course_code as course, u.id, bool_and(coalesce(p.times_completed, 0) > 0) as complete
        from public.curriculum_units u
        join public.lessons l on l.unit_id = u.id and l.is_published
        left join public.user_lesson_progress p on p.lesson_id = l.id and p.user_id = p_user
        where u.language_code = p_language and u.level = p_level and u.is_published
        group by u.course_code, u.id
      ) pu
      group by pu.course
    ) c
    order by (c.done = c.total and c.total >= p_min_units) desc, c.done desc, c.total, c.course
    limit 1),
    jsonb_build_object('done', 0, 'total', p_min_units, 'complete', false));
$$;

/**
 * Entrega lo ganado por racha e idioma (una vez: PK de user_cosmetics) y devuelve
 * {granted: [item], progress: {best_streak, course_units: {item: n}, course_totals: {item: total}}}. La app la llama al abrir y al
 * terminar una lección. Todo sale de datos del servidor: la racha de achievement_metrics (la misma de
 * los hitos de Polys, que no cambian) y el avance de user_lesson_progress.
 */
create or replace function public.sync_cosmetic_rewards()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  rules jsonb := public.cosmetic_reward_rules();
  best integer;
  r jsonb;
  lvl jsonb;
  min_units integer := (rules ->> 'unitsPerLevel')::int;
  course_units jsonb := '{}'::jsonb;
  course_totals jsonb := '{}'::jsonb;
  granted jsonb := '[]'::jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  best := coalesce((public.achievement_metrics(uid) ->> 'best_streak_days')::int, 0);
  for r in select * from jsonb_array_elements(rules -> 'streak') loop
    if best >= (r ->> 'days')::int then
      insert into public.user_cosmetics (user_id, item_id, source)
      values (uid, r ->> 'item', 'streak') on conflict do nothing;
      if found then granted := granted || to_jsonb(r ->> 'item'); end if;
    end if;
  end loop;
  for r in select * from jsonb_array_elements(rules -> 'course') loop
    lvl := public.level_course_progress(uid, r ->> 'language', r ->> 'level', min_units);
    course_units := course_units || jsonb_build_object(r ->> 'item', (lvl ->> 'done')::int);
    course_totals := course_totals || jsonb_build_object(r ->> 'item', greatest((lvl ->> 'total')::int, min_units));
    if (lvl ->> 'complete')::boolean then
      insert into public.user_cosmetics (user_id, item_id, source)
      values (uid, r ->> 'item', 'course') on conflict do nothing;
      if found then granted := granted || to_jsonb(r ->> 'item'); end if;
    end if;
  end loop;
  return jsonb_build_object(
    'granted', granted,
    'progress', jsonb_build_object('best_streak', best, 'course_units', course_units, 'course_totals', course_totals));
end;
$$;

-- ---------- temporadas ----------
create table public.season_rewards (
  season_id integer not null references public.seasons (id),
  -- Rango mínimo FINAL (ids de shared/ranking.ts).
  min_tier text not null check (min_tier in
    ('bronze', 'silver', 'gold', 'platinum', 'emerald', 'diamond', 'master', 'grandmaster')),
  item_ids text[] not null default '{}',
  badge_id text,
  primary key (season_id, min_tier)
);
-- Historial: una fila por jugador premiado y temporada (la PK impide repetir).
create table public.season_reward_grants (
  season_id integer not null references public.seasons (id),
  user_id uuid not null references public.profiles (id) on delete cascade,
  final_rating integer not null,
  min_tier text not null,
  granted_at timestamptz not null default now(),
  primary key (season_id, user_id)
);
alter table public.season_rewards enable row level security;
alter table public.season_reward_grants enable row level security;
revoke all on public.season_rewards, public.season_reward_grants from anon, authenticated;
grant select on public.season_rewards, public.season_reward_grants to authenticated;
create policy "season rewards readable" on public.season_rewards for select to authenticated using (true);
create policy "season grants readable by owner" on public.season_reward_grants
  for select to authenticated using (user_id = (select auth.uid()));

-- Temporada 1 = la primera temporada (por fecha de inicio), si existe. Oro → Platino/Esmeralda,
-- Diamante → Maestro, Gran Maestro: se aplica la fila de mayor rango alcanzado.
insert into public.season_rewards (season_id, min_tier, item_ids, badge_id)
select s.id, v.tier, array['frame_season_1'], v.badge
from (select id from public.seasons order by starts_at, id limit 1) s,
  (values ('gold', 'season_1_gold'), ('diamond', 'season_1_diamond'),
          ('grandmaster', 'season_1_grandmaster')) as v (tier, badge)
on conflict do nothing;

/** Umbrales de rating de cada rango (= TIERS de shared/ranking.ts; un test los compara). */
create or replace function public.season_tier_floor(p_tier text)
returns integer
language sql
immutable
set search_path = ''
as $$
  select case p_tier
    when 'bronze' then 0 when 'silver' then 400 when 'gold' then 750 when 'platinum' then 1150
    when 'emerald' then 1600 when 'diamond' then 2100 when 'master' then 2650 when 'grandmaster' then 3250
  end;
$$;

/**
 * Cierra una temporada y entrega sus premios por RANGO FINAL: el último rating de la temporada en cada
 * idioma (rating_history) y, de esos, el mayor. Sólo el servidor (service_role) o el SQL Editor.
 * Una temporada activa sólo se cierra después de ends_at (p_force para cerrarla antes, a propósito).
 * Idempotente: repetirla no entrega nada dos veces. Devuelve {season, rewarded, by_tier}.
 */
create or replace function public.close_season(p_season integer, p_force boolean default false)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  s public.seasons;
  g record;
  rewarded integer := 0;
  by_tier jsonb := '{}'::jsonb;
begin
  select * into s from public.seasons where id = p_season for update;
  if not found then
    raise exception 'season_not_found' using errcode = 'P0002';
  end if;
  if s.status = 'scheduled' then
    raise exception 'season_not_started' using errcode = '22023';
  end if;
  if s.status = 'active' then
    if now() < s.ends_at and not p_force then
      raise exception 'season_not_over' using errcode = '22023';
    end if;
    update public.seasons set status = 'finished' where id = p_season;
  end if;

  for g in
    with last_per_language as (
      select distinct on (h.user_id, h.language_code) h.user_id, h.rating_after
      from public.rating_history h
      where h.season_id = p_season and h.reason = 'battle'
      order by h.user_id, h.language_code, h.created_at desc, h.id desc
    ),
    final as (
      select l.user_id, max(l.rating_after) as rating from last_per_language l group by l.user_id
    )
    select f.user_id, f.rating, r.min_tier, r.item_ids, r.badge_id
    from final f
    join lateral (
      select sr.* from public.season_rewards sr
      where sr.season_id = p_season and public.season_tier_floor(sr.min_tier) <= f.rating
      order by public.season_tier_floor(sr.min_tier) desc limit 1
    ) r on true
    join public.profiles p on p.id = f.user_id
  loop
    insert into public.season_reward_grants (season_id, user_id, final_rating, min_tier)
    values (p_season, g.user_id, g.rating, g.min_tier) on conflict do nothing;
    if not found then
      continue;
    end if;
    insert into public.user_cosmetics (user_id, item_id, source)
    select g.user_id, i, 'season' from unnest(g.item_ids) i on conflict do nothing;
    if g.badge_id is not null then
      insert into public.user_badges (user_id, badge_id, source)
      values (g.user_id, g.badge_id, 'season') on conflict do nothing;
    end if;
    rewarded := rewarded + 1;
    by_tier := by_tier || jsonb_build_object(g.min_tier, coalesce((by_tier ->> g.min_tier)::int, 0) + 1);
  end loop;
  return jsonb_build_object('season', p_season, 'rewarded', rewarded, 'by_tier', by_tier);
end;
$$;

-- ---------- eventos ----------
create table public.event_windows (
  id serial primary key,
  item_id text not null references public.cosmetic_items (id),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  check (ends_at > starts_at)
);
alter table public.event_windows enable row level security;
revoke all on public.event_windows from anon, authenticated;
grant select on public.event_windows to authenticated;
create policy "event windows readable" on public.event_windows for select to authenticated using (true);

/** Reclama el ítem de un evento SÓLO mientras su ventana está abierta. Devuelve {granted}. */
create or replace function public.claim_event_item(p_item_id text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if not exists (
    select 1 from public.event_windows w
    join public.cosmetic_items c on c.id = w.item_id and c.source = 'event' and c.is_available
    where w.item_id = p_item_id and now() >= w.starts_at and now() < w.ends_at) then
    raise exception 'event_closed' using errcode = '22023';
  end if;
  insert into public.user_cosmetics (user_id, item_id, source)
  values (uid, p_item_id, 'event') on conflict do nothing;
  return jsonb_build_object('granted', found);
end;
$$;

-- ---------- permisos ----------
revoke all on function public.cosmetic_reward_rules() from public, anon;
grant execute on function public.cosmetic_reward_rules() to authenticated;
revoke all on function public.level_course_progress(uuid, text, text, integer) from public, anon, authenticated;
revoke all on function public.sync_cosmetic_rewards() from public, anon;
grant execute on function public.sync_cosmetic_rewards() to authenticated;
revoke all on function public.season_tier_floor(text) from public, anon, authenticated;
revoke all on function public.close_season(integer, boolean) from public, anon, authenticated;
revoke all on function public.claim_event_item(text) from public, anon;
grant execute on function public.claim_event_item(text) to authenticated;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant execute on function public.close_season(integer, boolean) to service_role;
  end if;
end $$;

insert into supabase_migrations.schema_migrations (version, name) values ('20270121120000', 'catalog_rewards');

commit;
