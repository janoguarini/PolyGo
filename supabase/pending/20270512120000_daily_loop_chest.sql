-- =====================================================================
-- El cofre del repaso diario: 20 Polys al completar el círculo de 5 lecciones de un curso terminado.
--
-- ESTADO: APLICADA en producción el 2027-01-01 (historial 356). Va después de 20270505120000_star_chests.
-- Rollback: supabase/rollback/20270512120000_daily_loop_chest.down.sql.
--
--   * Los valores están en daily_loop_config(), copia de shared/dailyLoop.ts (una prueba los compara).
--   * El servidor comprueba que el curso esté terminado (la misma cuenta que la app: nada por hacer en el
--     camino desde el nivel donde empezó) y que hoy se hayan guardado 5 lecciones distintas de ese curso.
--     Cuáles son las 5 del círculo lo decide la app: otras 5 del mismo curso valen igual, porque cuestan lo
--     mismo.
--   * Se paga una vez por persona, curso y día por la clave única de poly_transactions; no hay tabla nueva.
--     Cada día pide sus propias 5 lecciones, así que cambiar la zona horaria no paga dos veces. Fuera del
--     tope diario, como los demás cofres.
--
-- Compatibilidad: las apps 1.0.x no llaman a nada de esto. La app nueva sin esta migración muestra el
-- círculo sin cofre.
-- =====================================================================

-- Motivo 'daily_loop' sin perder los que ya existan (mismo método que 20270505120000_star_chests).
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
  if v_def ~ '\mdaily_loop\M' then
    return;
  end if;
  v_vals := string_to_array((regexp_match(v_def, '\{([a-z_,]+)\}'))[1], ',');
  if v_vals is null or cardinality(v_vals) < 10 then
    raise exception 'poly_transactions_reason_check: no se pudieron leer los motivos (%)', v_def;
  end if;
  alter table public.poly_transactions drop constraint poly_transactions_reason_check;
  execute format(
    'alter table public.poly_transactions add constraint poly_transactions_reason_check check (reason = any (%L::text[]))',
    v_vals || array['daily_loop']);
end;
$migration$;

create or replace function public.daily_loop_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select '{"lessons": 5, "polys": 20}'::jsonb
$$;
revoke all on function public.daily_loop_config() from public, anon, authenticated;

/** ¿La persona terminó ese curso y completó hoy su círculo? Sobre el camino que ve en la app. */
create or replace function public.daily_loop_complete(p_course text, p_day date)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_language text;
  v_start text;
  v_complete boolean;
begin
  select c.target_language into v_language from public.courses c where c.code = p_course;
  -- my_curriculum_route devuelve el curso con el que la persona estudia ese idioma: tiene que ser éste.
  if v_language is null or public.user_course_for(uid, v_language) is distinct from p_course then
    return false;
  end if;
  -- Como courseStartLevel en la app.
  select coalesce(
    (select uc.start_level from public.user_courses uc where uc.user_id = uid and uc.course_code = p_course),
    (select p.start_level from public.profiles p where p.id = uid and p.active_course_code = p_course),
    'A1') into v_start;
  with path as materialized (
    select r.level, l.id, coalesce(pr.times_completed, 0) > 0 as done
      from public.my_curriculum_route(v_language) r
      join public.lessons l on l.unit_id = r.unit_id and l.is_published
      left join public.user_lesson_progress pr on pr.user_id = uid and pr.lesson_id = l.id
  ),
  -- Si el curso no tiene ese nivel, el camino empieza en el primero que haya.
  first as (
    select case when exists (select 1 from path where level = v_start) then v_start
                else (select min(level) from path) end as level
  )
  select count(*) filter (where path.done) > 0
     and count(*) filter (where path.level >= first.level and not path.done) = 0
     and (select count(distinct s.lesson_id) from public.learning_sessions s
           where s.user_id = uid and s.kind = 'lesson' and s.local_date = p_day
             and s.lesson_id in (select path.id from path))
         >= least((public.daily_loop_config() ->> 'lessons')::int, count(*) filter (where path.done))
    into v_complete
    from path, first;
  return coalesce(v_complete, false);
end;
$$;
revoke all on function public.daily_loop_complete(text, date) from public, anon, authenticated;

/** Lo que ve la app: cuánto trae el cofre de hoy de ese curso y si ya lo abrió. */
create or replace function public.get_daily_loop_chest(p_course text, p_time_zone text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_day date := (now() at time zone public.safe_time_zone(p_time_zone))::date;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  return jsonb_build_object(
    'polys', (public.daily_loop_config() ->> 'polys')::int,
    'opened', exists (select 1 from public.poly_transactions t
                       where t.user_id = uid and t.reason = 'daily_loop' and t.ref = p_course || ':' || v_day));
end;
$$;
revoke all on function public.get_daily_loop_chest(text, text) from public, anon;
grant execute on function public.get_daily_loop_chest(text, text) to authenticated;

/** Abre el cofre de hoy. Otra vez (un reintento u otro teléfono) devuelve lo mismo sin volver a pagar. */
create or replace function public.open_daily_loop_chest(p_course text, p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_day date := (now() at time zone public.safe_time_zone(p_time_zone))::date;
  v_ref text := p_course || ':' || v_day;
  v_polys integer := (public.daily_loop_config() ->> 'polys')::int;
  v_paid integer;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select t.amount into v_paid from public.poly_transactions t
   where t.user_id = uid and t.reason = 'daily_loop' and t.ref = v_ref;
  if v_paid is null then
    if not public.daily_loop_complete(p_course, v_day) then
      raise exception 'daily_loop_not_ready' using errcode = '22023';
    end if;
    -- Dos a la vez: la clave única deja pasar uno; el otro recibe 0.
    if public.poly_credit(uid, v_polys, 'daily_loop', v_ref) = 0 then
      v_paid := v_polys;
    end if;
  end if;
  return jsonb_build_object(
    'polys', coalesce(v_paid, v_polys),
    'balance', (select w.balance from public.poly_wallets w where w.user_id = uid),
    'duplicate', v_paid is not null);
end;
$$;
revoke all on function public.open_daily_loop_chest(text, text) from public, anon;
grant execute on function public.open_daily_loop_chest(text, text) to authenticated;
