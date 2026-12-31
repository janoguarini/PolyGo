-- =====================================================================
-- Cofres de estrellas: uno a las 10, 25 y 50 estrellas, y después cada 50.
--
-- ESTADO: APLICADA en producción el 2026-12-31 (historial 349), con el interruptor en testers. Va después de 20270429120000_ad_gift (feature_switches) y de
-- 20270504120000_coach_rewards, las dos en producción. Rollback:
-- supabase/rollback/20270505120000_star_chests.down.sql.
--
--   * Sale apagado: feature_switches.star_chests = off. Con testers lo ven sólo los de coach_testers.
--   * Los valores están en star_chest_config(), copia de shared/starChests.ts (una prueba los compara).
--   * El servidor cuenta las estrellas (lesson_star_totals, todos los idiomas) y decide los Polys: la app
--     manda sólo qué cofre abre. Se paga una vez por persona y cofre por la clave única de
--     poly_transactions (user_id, reason, ref); no hay tabla nueva. Fuera del tope diario.
--   * Las estrellas ya ganadas cuentan. Si el total baja, lo abierto queda abierto.
--   * Coleccionista: a quien tiene los cofres prendidos, sus niveles nuevos no le pagan Polys. Lo ya
--     cobrado no se toca.
--
-- Compatibilidad: las apps 1.0.x no llaman a nada de esto; los cofres les quedan esperando.
-- =====================================================================

insert into public.feature_switches (key) values ('star_chests') on conflict do nothing;

-- Motivo 'star_chest' sin perder los que ya existan (mismo método que 20270427120000_coach_chest).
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
  if v_def ~ '\mstar_chest\M' then
    return;
  end if;
  v_vals := string_to_array((regexp_match(v_def, '\{([a-z_,]+)\}'))[1], ',');
  if v_vals is null or cardinality(v_vals) < 10 then
    raise exception 'poly_transactions_reason_check: no se pudieron leer los motivos (%)', v_def;
  end if;
  alter table public.poly_transactions drop constraint poly_transactions_reason_check;
  execute format(
    'alter table public.poly_transactions add constraint poly_transactions_reason_check check (reason = any (%L::text[]))',
    v_vals || array['star_chest']);
end;
$migration$;

-- ---------- los valores ----------
create or replace function public.star_chest_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select '{"first": [{"stars": 10, "polys": 20}, {"stars": 25, "polys": 30}, {"stars": 50, "polys": 50}],
           "every": {"stars": 50, "polys": 50}}'::jsonb
$$;
revoke all on function public.star_chest_config() from public, anon, authenticated;

-- Los cofres hasta el que sigue a p_total (incluido).
create or replace function public.star_chests_to(p_total integer)
returns table (stars integer, polys integer)
language sql
immutable
set search_path = ''
as $$
  with cfg as (select public.star_chest_config() as c),
  first as (select (f ->> 'stars')::int as stars, (f ->> 'polys')::int as polys
              from cfg, jsonb_array_elements(cfg.c -> 'first') f),
  step as (select (c -> 'every' ->> 'stars')::int as stars, (c -> 'every' ->> 'polys')::int as polys,
                  (select max(first.stars) from first) as last from cfg)
  select first.stars, first.polys from first
  union all
  select g, step.polys from step,
    generate_series(step.last + step.stars, greatest(p_total, step.last) + step.stars, step.stars) g
$$;
revoke all on function public.star_chests_to(integer) from public, anon, authenticated;

-- ---------- lo que ve la app ----------
create or replace function public.get_star_chests()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_total integer;
  v_opened integer[];
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if not public.feature_on('star_chests', uid) then
    return jsonb_build_object('enabled', false);
  end if;
  v_total := (public.lesson_star_totals(uid) ->> 'stars_earned')::integer;
  select coalesce(array_agg(t.ref::integer order by t.ref::integer), '{}') into v_opened
    from public.poly_transactions t where t.user_id = uid and t.reason = 'star_chest';
  return (
    select jsonb_build_object(
      'enabled', true,
      'total', v_total,
      'opened', to_jsonb(v_opened),
      'ready', coalesce(jsonb_agg(jsonb_build_object('stars', c.stars, 'polys', c.polys) order by c.stars)
                 filter (where c.stars <= v_total), '[]'::jsonb),
      -- Si el total bajó, el que sigue puede estar más arriba de lo que dice la regla: el primero sin abrir.
      'next', (select jsonb_build_object('stars', n.stars, 'polys', n.polys)
                 from public.star_chests_to(greatest(v_total, (select max(o) from unnest(v_opened) o))) n
                where n.stars > v_total and n.stars <> all (v_opened) order by n.stars limit 1))
    from public.star_chests_to(v_total) c where c.stars <> all (v_opened));
end;
$$;
revoke all on function public.get_star_chests() from public, anon;
grant execute on function public.get_star_chests() to authenticated;

-- ---------- la entrega ----------
-- Abre un cofre. Abrirlo otra vez (un reintento u otro teléfono) devuelve lo mismo sin volver a pagar.
create or replace function public.open_star_chest(p_stars integer)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_total integer;
  v_polys integer;
  v_paid integer;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if not public.feature_on('star_chests', uid) then
    raise exception 'star_chests_off' using errcode = '22023';
  end if;
  select t.amount into v_paid from public.poly_transactions t
   where t.user_id = uid and t.reason = 'star_chest' and t.ref = p_stars::text;
  if v_paid is null then
    v_total := (public.lesson_star_totals(uid) ->> 'stars_earned')::integer;
    -- La lista llega hasta el que sigue: un número que no es un cofre, o uno lejano, no está.
    select c.polys into v_polys from public.star_chests_to(v_total) c
     where c.stars = p_stars and c.stars <= v_total;
    if v_polys is null then
      raise exception 'star_chest_not_ready' using errcode = '22023';
    end if;
    -- Dos a la vez: la clave única deja pasar uno; el otro recibe 0 y lee lo que se pagó.
    if public.poly_credit(uid, v_polys, 'star_chest', p_stars::text) = 0 then
      v_paid := v_polys;
    end if;
  end if;
  return jsonb_build_object(
    'stars', p_stars,
    'polys', coalesce(v_paid, v_polys),
    'balance', (select w.balance from public.poly_wallets w where w.user_id = uid),
    'duplicate', v_paid is not null);
end;
$$;
revoke all on function public.open_star_chest(integer) from public, anon;
grant execute on function public.open_star_chest(integer) to authenticated;

-- ---------- Coleccionista ----------
-- Se cambia sólo la rama de los logros, sobre la definición que haya (como 20270201120000).
do $migration$
declare
  v_def text := pg_get_functiondef('public.poly_earnings(uuid, text)'::regprocedure);
  v_new text;
begin
  if v_def ~ '\mstar_chests\M' then
    return;
  end if;
  v_new := replace(v_def,
    'select ach.id, row_number() over (partition by ach.metric',
    'select ach.id, ach.metric, row_number() over (partition by ach.metric');
  v_new := replace(v_new,
    'join public.user_achievements ua on ua.achievement_id = a.id and ua.user_id = p_user;',
    'join public.user_achievements ua on ua.achievement_id = a.id and ua.user_id = p_user
  where not (a.metric = ''stars_earned'' and (select public.feature_on(''star_chests'', p_user)));');
  if v_new !~ 'ach\.metric, row_number' or v_new !~ '\mstar_chests\M' then
    raise exception 'poly_earnings no tiene la forma esperada: revisar antes de aplicar';
  end if;
  execute v_new;
end;
$migration$;
