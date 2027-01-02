-- =====================================================================
-- Ranked: rangos con números redondos. Espejo de TIERS en shared/ranking.ts.
--
-- ESTADO: PENDIENTE (sin aplicar). Vuelta atrás: supabase/rollback/20270520120000_rank_round_numbers.down.sql
--
--   Rango          antes   ahora   divisiones III · II · I
--   Bronce             0       0      0 ·  200 ·  300
--   Plata            400     400    400 ·  500 ·  600
--   Oro              750     700    700 ·  800 ·  900
--   Platino         1150    1000   1000 · 1200 · 1400
--   Esmeralda       1600    1600   1600 · 1800 · 2000
--   Diamante        2100    2200   2200 · 2400 · 2600
--   Maestro         2650    2800   sin divisiones
--   Gran Maestro    3250    3400   sin divisiones
--
-- Sólo cambian los mínimos: ni los multiplicadores, ni el ELO de nadie, ni public.bot_skill.
-- Toman los números solos, porque leen rank_tiers(): rank_step, rank_min_ratings, rush_levels, rush_writing,
-- admin.tier_index, ranked_rating_after, poly_earnings, claim_share_reward, admin_ranked; y, por
-- season_tier_floor, los premios de temporada y los avatares de Diamante.
--
-- Nadie baja: si alguien ya está en un tramo donde el piso sube (desde 1767), la migración se detiene sin
-- cambiar nada. Al 2027-01-01 el ELO más alto es 1014.
--
-- No es una subida: lo que pasó antes del cambio se sigue mirando con los números de antes
-- (rank_tiers_changed_at), así que no aparecen subidas viejas en la actividad de amigos ni salen avisos.
-- Quien ahora queda en un rango más alto recibe su logro acá, sin anuncio; los Polys de ese rango y de ese
-- logro se acreditan una sola vez, como siempre, la próxima vez que abra la app (sync_polys).
--
-- Compatibilidad: ninguna función que llame la app cambia de firma ni de columnas.
-- Requiere 20270411120000_ranked_elo_curve y 20270519120000_friend_rank_ups. Se puede aplicar dos veces.
-- =====================================================================

do $$
declare
  live integer[] := public.rank_min_ratings();
  was constant integer[] := array[0, 200, 300, 400, 517, 633, 750, 883, 1017, 1150, 1300, 1450,
                                  1600, 1767, 1933, 2100, 2283, 2467, 2650, 3250];
  will constant integer[] := array[0, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1200, 1400,
                                   1600, 1800, 2000, 2200, 2400, 2600, 2800, 3400];
  losers integer;
begin
  if live = array[0, 400, 700, 1000, 1600, 2200, 2800, 3400] then
    return; -- ya aplicada
  elsif live <> array[0, 400, 750, 1150, 1600, 2100, 2650, 3250] then
    raise exception 'rank_round_numbers: la escalera actual no es la esperada: %', live;
  end if;
  select count(*) into losers from public.player_ratings r
  where width_bucket(r.rating, was) > width_bucket(r.rating, will)
     or width_bucket(r.peak_rating, was) > width_bucket(r.peak_rating, will);
  if losers > 0 then
    raise exception 'rank_round_numbers: % puntajes bajarían de rango o de división', losers;
  end if;
  -- Cuándo cambiaron los números. Queda fijo: volver a correr la migración no lo mueve.
  execute format($f$
    create or replace function public.rank_tiers_changed_at()
    returns timestamptz language sql immutable set search_path = ''
    as $body$ select %L::timestamptz $body$ $f$, now());
end
$$;
revoke all on function public.rank_tiers_changed_at() from public, anon, authenticated, service_role;
comment on function public.rank_tiers_changed_at() is
  'Cuándo la escalera pasó a números redondos: lo anterior se mira con los mínimos de antes.';

create or replace function public.rank_tiers()
returns table (i integer, tier text, min_rating integer, win_mult double precision, loss_mult double precision)
language sql
immutable
set search_path = ''
as $$
  select * from (values
    (1, 'bronze', 0, 1.6::double precision, 0.5::double precision),
    (2, 'silver', 400, 1.3, 0.75),
    (3, 'gold', 700, 1.1, 0.95),
    (4, 'platinum', 1000, 1.0, 1.05),
    (5, 'emerald', 1600, 0.9, 1.4),
    (6, 'diamond', 2200, 0.75, 1.9),
    (7, 'master', 2800, 0.55, 2.2),
    (8, 'grandmaster', 3400, 0.45, 2.25)
  ) as t (i, tier, min_rating, win_mult, loss_mult);
$$;

/** Piso de un rango: lo usan los premios de temporada y los avatares de Diamante. */
create or replace function public.season_tier_floor(p_tier text)
returns integer
language sql
immutable
set search_path = ''
as $$
  select t.min_rating from public.rank_tiers() t where t.tier = p_tier
$$;

-- Logros «Escalador»: umbral y número del texto = mínimo del rango. Quien con el número nuevo ya llegó y con
-- el de antes no, lo recibe ahora con la hora exacta del cambio, que es lo que lo deja fuera de la actividad.
with moved as (
  select a.id, a.threshold as was, t.min_rating as will
  from public.achievements a join public.rank_tiers() t on a.id = 'peak_' || t.tier
  where a.metric = 'peak_rating' and a.threshold <> t.min_rating
), peaks as (
  select r.user_id, max(r.peak_rating) as peak from public.player_ratings r where r.wins > 0 group by r.user_id
), granted as (
  insert into public.user_achievements (user_id, achievement_id, unlocked_at)
  select p.user_id, m.id, public.rank_tiers_changed_at()
  from moved m join peaks p on p.peak >= m.will and p.peak < m.was
  on conflict do nothing
)
update public.achievements a
set threshold = m.will,
    description_es = regexp_replace(a.description_es, '\(\d+ de ELO\)', '(' || m.will || ' de ELO)')
from moved m where a.id = m.id;

-- ---------- actividad de amigos y avisos ----------

/** La escalera que regía en ese momento. */
create or replace function public.rank_tiers(p_at timestamptz)
returns table (i integer, tier text, min_rating integer)
language sql
immutable
set search_path = ''
as $$
  select t.i, t.tier,
    case when p_at < public.rank_tiers_changed_at()
      then (array[0, 400, 750, 1150, 1600, 2100, 2650, 3250])[t.i] else t.min_rating end
  from public.rank_tiers() t
$$;
revoke all on function public.rank_tiers(timestamptz) from public, anon, authenticated, service_role;

/** Rating donde empieza el escalón (división o rango) de ese rating, con la escalera de ese momento. */
create or replace function public.rank_step(p_rating integer, p_at timestamptz)
returns integer
language sql
immutable
set search_path = ''
as $$
  with t as (
    select r.tier, r.min_rating, lead(r.min_rating) over (order by r.i) as next_min,
      -- Las divisiones de Bronce se reparten desde 100.
      case when r.tier = 'bronze' then 100 else r.min_rating end as base
    from public.rank_tiers(p_at) r
  )
  select max(s.step) from (
    select t.min_rating as step from t
    union all
    select round(t.base + (t.next_min - t.base) * d.n / 3.0)::integer
    from t cross join (values (1), (2)) d(n)
    where t.tier not in ('master', 'grandmaster')
  ) s
  where s.step <= greatest(p_rating, 0)
$$;
revoke all on function public.rank_step(integer, timestamptz) from public, anon, authenticated, service_role;

/** Lo mismo con la escalera de hoy. Espejo de stepMin en shared/ranking.ts. */
create or replace function public.rank_step(p_rating integer)
returns integer
language sql
immutable
set search_path = ''
as $$
  select public.rank_step(p_rating, 'infinity'::timestamptz)
$$;

-- Las dos funciones que miran partidas pasadas: se toma la definición viva y sólo se cambia la parte que
-- compara rangos, que tiene que aparecer exactamente una vez (si no, se detiene todo).
do $$
declare
  r record;
  def text;
  times integer;
begin
  for r in
    select * from (values
      ('public.get_friend_activity()'::regprocedure,
       'public.rank_step(h.rating_after) > public.rank_step(h.rating_before)',
       'public.rank_step(h.rating_after, h.created_at) > public.rank_step(h.rating_before, h.created_at)'),
      ('public.get_friend_activity()'::regprocedure,
       'where ua.unlocked_at > now() - interval ''7 days''',
       'where ua.unlocked_at > now() - interval ''7 days'' and ua.unlocked_at <> public.rank_tiers_changed_at()'),
      ('public.friend_cheers_to_push(uuid,bigint,timestamptz)'::regprocedure,
       'join public.rank_tiers() t on',
       'join lateral public.rank_tiers(h.created_at) t on')
    ) as x (fn, old_part, new_part)
  loop
    def := pg_get_functiondef(r.fn);
    if strpos(def, r.new_part) > 0 then
      continue; -- ya aplicada
    end if;
    times := (length(def) - length(replace(def, r.old_part, ''))) / length(r.old_part);
    if times <> 1 then
      raise exception 'rank_round_numbers: % tiene % veces la comparación (se esperaba 1)', r.fn, times;
    end if;
    execute replace(def, r.old_part, r.new_part);
  end loop;
end
$$;

-- Control final: si algo no quedó en los números nuevos, no se aplica nada.
do $$
declare
  steps constant integer[] := array[200, 300, 400, 500, 600, 700, 800, 900, 1000, 1200, 1400, 1600, 1800,
                                    2000, 2200, 2400, 2600, 2800, 3400];
  s integer;
begin
  foreach s in array steps loop
    if public.rank_step(s) <> s or public.rank_step(s - 1) >= s then
      raise exception 'rank_round_numbers: escalón %', s;
    end if;
  end loop;
  if exists (select 1 from public.rank_tiers() t
             where public.season_tier_floor(t.tier) <> t.min_rating or admin.tier_index(t.min_rating) <> t.i)
     or exists (select 1 from public.achievements a join public.rank_tiers() t on a.id = 'peak_' || t.tier
                where a.threshold <> t.min_rating
                   or strpos(a.description_es, '(' || t.min_rating || ' de ELO)') = 0) then
    raise exception 'rank_round_numbers: quedaron números viejos';
  end if;
end
$$;
