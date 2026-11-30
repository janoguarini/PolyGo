-- Rendimiento de las consultas más lentas de la app (medido en producción el 2026-11-30, como
-- authenticated real, en transacciones con ROLLBACK; tiempos «en caliente», sin el costo de conexión
-- nueva). Mismo resultado, mismas firmas, mismos permisos y mismo SECURITY de cada función: sólo
-- cambia cuántas veces se calcula lo mismo dentro de una consulta.
--
-- 1. get_my_achievements(): 980–1.010 ms → ~15 ms (≈6 ms con el punto 2).
--    El CTE m (achievement_metrics, ~13 ms como authenticated) se usa una sola vez, así que Postgres
--    lo «inlinea» y evalúa achievement_metrics() UNA VEZ POR LOGRO (76). Ahora es MATERIALIZED: se
--    calcula una vez. Resultado idéntico (md5 igual en producción).
--
-- 2. curriculum_visible_unit_ids(): 11 ms → 3 ms por llamada. Es la base de las políticas
--    restrictivas de curriculum_units, lessons, exercises y words, así que la paga casi toda lectura de
--    contenido (mapa de Aprender, lección, palabra del día, resumen, logros…), a veces 2–4 veces por
--    consulta. Llamaba a curriculum_route_for() por CADA unidad del curso por defecto (~200); la ruta
--    sólo depende de (idioma, nivel): ahora se calcula una vez por par (~15). Mismo conjunto (md5 igual).
--
-- 3. my_curriculum_route(p_language_code): 13 ms → 1,7 ms. Igual que el punto 2: la ruta se calcula
--    una vez por nivel del curso del usuario y no por unidad. Mismas filas y mismo orden (md5 igual).
--
-- 4. Política restrictiva de exercises: la subconsulta sobre lessons corría con el rol del usuario, así
--    que además le aplicaba las políticas de lessons (otra llamada a curriculum_visible_unit_ids() y un
--    recorrido de lessons por consulta). Ahora usa curriculum_visible_lesson_ids() (SECURITY DEFINER),
--    que devuelve exactamente lo mismo que esa subconsulta veía: lecciones publicadas de unidades
--    visibles (las dos políticas de lessons para authenticated). Mapa de Aprender: 57 ms → ~20 ms.
--
-- 5. Política restrictiva de exercise_words: llamaba POR FILA a curriculum_exercise_visible() y
--    curriculum_word_visible(); cada una recalculaba el curso del usuario, la ruta y la cabecera de la
--    app (con un bloque EXCEPTION = subtransacción). Cargar una lección (exercises + exercise_words +
--    words): 84 ms. Ahora: unidad del ejercicio / de la palabra por índice (dos helpers SECURITY
--    DEFINER de una línea) contra el conjunto de unidades visibles, calculado una vez por consulta.
--    Equivalencia: curriculum_unit_visible(u) ⇔ u ∈ curriculum_visible_unit_ids() (mismo curso por
--    idioma, misma ruta, misma cabecera); un ejercicio/palabra inexistente da NULL → no se ve, igual
--    que el coalesce(…, false) de antes. Estimado: ~84 ms → ~12 ms.
--
-- 6. poly_earnings() (la usa sync_polys en cada apertura): 42 ms → 8 ms. Dos detalles:
--    · 'unit' agrupaba por (l.unit_id, cfg.c): hasheaba el JSON de configuración entero en cada una
--      de las ~3.800 lecciones (33 ms). Ahora agrupa sólo por l.unit_id y toma el monto con una
--      subconsulta sobre cfg (mismo valor).
--    · 'streak': achievement_metrics() se evaluaba una vez por hito de racha (6); ahora una vez
--      (subconsulta escalar no correlacionada = InitPlan).
--    Se parchea la definición VIVA reemplazando sólo esos dos fragmentos (exigiendo que aparezcan
--    exactamente una vez; si no, la migración aborta entera), porque producción tiene la versión con
--    public.rank_tiers() (ranked_ladder_v2) y el repo local no: así vale en ambas. Mismo conjunto de
--    filas (md5 igual en producción); la función no tiene ORDER BY, y el orden interno de las unidades
--    puede variar (sólo cambia el orden del arreglo «granted» si se acreditan varias en la misma
--    llamada; los montos y las filas son los mismos).
--
-- No se tocan índices: el asesor de índices de Supabase ya muestra index scans en todas las tablas
-- grandes. Lo que queda de las medias de pg_stat_statements (min 0,3 ms / máx 7 s en la misma consulta)
-- es arranque en frío de conexiones (la primera llamada en un backend nuevo cuesta 100–400 ms en este
-- plan de cómputo) y picos de CPU de la instancia, no el plan. «SELECT name FROM pg_timezone_names»
-- (126 llamadas, rol authenticator) es la recarga del caché de esquema de PostgREST, no la app.
--
-- Idempotente. Rollback: supabase/rollback/20270201120000_query_performance.down.sql

-- ---------- 1. Logros: achievement_metrics una sola vez ----------

create or replace function public.get_my_achievements()
returns table (
  id text, category text, title_es text, description_es text, icon text,
  threshold integer, progress integer, unlocked_at timestamptz
)
language sql
stable
security invoker
set search_path = ''
as $$
  with m as materialized (select public.achievement_metrics((select auth.uid())) as v)
  select a.id, a.category, a.title_es, a.description_es, a.icon, a.threshold,
         least(coalesce((m.v ->> a.metric)::int, 0), a.threshold)::int,
         ua.unlocked_at
  from public.achievements a
  cross join m
  left join public.user_achievements ua
    on ua.achievement_id = a.id and ua.user_id = (select auth.uid())
  where a.is_active
  order by a.position;
$$;

-- ---------- 2. Unidades visibles: la ruta una vez por (idioma, nivel) ----------

/** Como en 20270108120000_courses_per_language; curriculum_route_for() por (idioma, nivel), no por unidad. */
create or replace function public.curriculum_visible_unit_ids()
returns setof text
language sql
stable
security definer
set search_path = ''
as $$
  with mine as materialized (
    select t.target_language as language_code, public.user_course_for(auth.uid(), t.target_language) as course_code
    from (select distinct target_language from public.courses) t
  ),
  api as materialized (select public.request_curriculum_api() as v),
  -- Rutas sólo para el curso por defecto (las demás unidades no tienen ruta: route_id nulo).
  routes as materialized (
    select lv.language_code, lv.level,
           public.curriculum_route_for(auth.uid(), lv.language_code, lv.level, api.v) as route_id
    from (select distinct u.language_code, u.level
          from public.curriculum_units u
          join mine m on m.language_code = u.language_code and m.course_code = u.course_code
          join public.courses c on c.code = u.course_code
          where c.is_default) lv
    cross join api
  )
  select u.id
  from public.curriculum_units u
  join mine m on m.language_code = u.language_code and m.course_code = u.course_code
  join public.courses c on c.code = u.course_code
  left join routes r on c.is_default and r.language_code = u.language_code and r.level = u.level
  where r.route_id is null
     or exists (select 1 from public.curriculum_route_units ru where ru.route_id = r.route_id and ru.unit_id = u.id);
$$;

-- ---------- 3. Camino del usuario: la ruta una vez por nivel ----------

/** Como en 20270108120000_courses_per_language; curriculum_route_for() por nivel, no por unidad. */
create or replace function public.my_curriculum_route(p_language_code text)
returns table (level text, unit_id text, unit_order integer, route_id text)
language sql
stable
security definer
set search_path = ''
as $$
  with api as materialized (select public.request_curriculum_api() as v),
  course as materialized (select public.user_course_for(auth.uid(), p_language_code) as code),
  routes as materialized (
    select lv.level,
           case when c.is_default
                then public.curriculum_route_for(auth.uid(), p_language_code, lv.level, api.v)
           end as route_id
    from (select distinct u.level from public.curriculum_units u
          where u.language_code = p_language_code
            and u.course_code = (select code from course)
            and u.is_published) lv
    join public.courses c on c.code = (select code from course)
    cross join api
  )
  select u.level,
         u.id,
         case when r.route_id is null then u.position::integer else ru.position::integer end,
         r.route_id
  from public.curriculum_units u
  join routes r on r.level = u.level
  left join public.curriculum_route_units ru on ru.route_id = r.route_id and ru.unit_id = u.id
  where auth.uid() is not null
    and u.language_code = p_language_code
    and u.course_code = (select code from course)
    and u.is_published
    and (r.route_id is null or ru.unit_id is not null)
  order by 1, 3;
$$;

-- ---------- 4. exercises: lecciones visibles sin RLS anidada ----------

/**
 * Lecciones que la política restrictiva de exercises dejaba pasar: publicadas y de una unidad visible
 * (lo mismo que veía la subconsulta sobre lessons con las dos políticas de lessons para authenticated:
 * "lessons readable when published" y "lessons in the client's curriculum route"). Si esas políticas
 * cambian, hay que cambiar esto también.
 */
create or replace function public.curriculum_visible_lesson_ids()
returns setof text
language sql
stable
security definer
set search_path = ''
as $$
  select l.id
  from public.lessons l
  where l.is_published
    and l.unit_id in (select public.curriculum_visible_unit_ids());
$$;

revoke all on function public.curriculum_visible_lesson_ids() from public, anon;
grant execute on function public.curriculum_visible_lesson_ids() to authenticated;

alter policy "exercises in the client's curriculum route" on public.exercises
  using (lesson_id in (select public.curriculum_visible_lesson_ids()));

-- ---------- 5. exercise_words: conjunto de unidades una vez por consulta ----------

/** Unidad de un ejercicio (por su lección), sin RLS. NULL si no existe. */
create or replace function public.curriculum_exercise_unit_id(p_exercise text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select l.unit_id from public.exercises e join public.lessons l on l.id = e.lesson_id where e.id = p_exercise;
$$;

/** Unidad de una palabra, sin RLS. NULL si no existe. */
create or replace function public.curriculum_word_unit_id(p_word text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select w.unit_id from public.words w where w.id = p_word;
$$;

revoke all on function public.curriculum_exercise_unit_id(text) from public, anon;
revoke all on function public.curriculum_word_unit_id(text) from public, anon;
grant execute on function public.curriculum_exercise_unit_id(text) to authenticated;
grant execute on function public.curriculum_word_unit_id(text) to authenticated;

alter policy "exercise words in the client's curriculum route" on public.exercise_words
  using (public.curriculum_exercise_unit_id(exercise_id) in (select public.curriculum_visible_unit_ids())
         and public.curriculum_word_unit_id(word_id) in (select public.curriculum_visible_unit_ids()));

-- ---------- 6. poly_earnings: dos fragmentos de la definición viva ----------

do $patch$
declare
  def text := pg_get_functiondef('public.poly_earnings(uuid, text)'::regprocedure);
  pairs text[][] := array[
    array[$f$select 'unit', l.unit_id, (cfg.c ->> 'unit')::int$f$,
          $f$select 'unit', l.unit_id, (select (c ->> 'unit')::int from cfg)$f$],
    array[$f$group by l.unit_id, cfg.c$f$,
          $f$group by l.unit_id$f$],
    array[$f$lateral (select (public.achievement_metrics(p_user) ->> 'best_streak_days')::int as best) st$f$,
          $f$lateral (select (select (public.achievement_metrics(p_user) ->> 'best_streak_days')::int) as best) st$f$]
  ];
  i int;
  n_old int;
  n_new int;
  changed boolean := false;
begin
  for i in 1 .. array_length(pairs, 1) loop
    n_old := (length(def) - length(replace(def, pairs[i][1], ''))) / length(pairs[i][1]);
    n_new := (length(def) - length(replace(def, pairs[i][2], ''))) / length(pairs[i][2]);
    if n_old = 1 then
      def := replace(def, pairs[i][1], pairs[i][2]);
      changed := true;
    elsif not (n_old = 0 and n_new >= 1) then
      raise exception 'query_performance: poly_earnings no tiene el fragmento esperado (%): % veces', i, n_old;
    end if;
  end loop;
  if changed then
    execute def;
  end if;
end;
$patch$;

-- ---------- Verificación ----------

do $$
begin
  if (select count(*) from pg_policies
      where schemaname = 'public' and permissive = 'RESTRICTIVE' and cmd = 'SELECT' and roles = '{authenticated}'
        and ((tablename = 'exercises' and policyname = 'exercises in the client''s curriculum route'
              and qual like '%curriculum_visible_lesson_ids%')
          or (tablename = 'exercise_words' and policyname = 'exercise words in the client''s curriculum route'
              and qual like '%curriculum_exercise_unit_id%' and qual like '%curriculum_word_unit_id%'
              and qual not like '%curriculum_exercise_visible%'))) <> 2 then
    raise exception 'query_performance: las políticas de exercises / exercise_words no quedaron como se esperaba';
  end if;
  if (select prosrc from pg_proc where oid = 'public.poly_earnings(uuid, text)'::regprocedure) ~ 'group by l\.unit_id, cfg\.c' then
    raise exception 'query_performance: poly_earnings sigue agrupando por cfg.c';
  end if;
end;
$$;
