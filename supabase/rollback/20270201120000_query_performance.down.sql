-- =====================================================================
-- Rollback de supabase/migrations/20270201120000_query_performance.sql: vuelve a las definiciones
-- anteriores (mismos resultados, más lentas).
--   · get_my_achievements, curriculum_visible_unit_ids, my_curriculum_route: cuerpos de
--     20261029140504_profile_history_achievements / 20270108120000_courses_per_language.
--   · Políticas de exercises y exercise_words: las de 20261116120001 / 20261116120000.
--   · poly_earnings: deshace los dos fragmentos sobre la definición viva.
--   · Borra los tres helpers nuevos (después de restaurar las políticas que los usan).
-- Idempotente.
-- =====================================================================

alter policy "exercises in the client's curriculum route" on public.exercises
  using (lesson_id in (
    select l.id from public.lessons l
    where l.unit_id in (select public.curriculum_visible_unit_ids())
  ));

alter policy "exercise words in the client's curriculum route" on public.exercise_words
  using (public.curriculum_exercise_visible(exercise_id) and public.curriculum_word_visible(word_id));

drop function if exists public.curriculum_visible_lesson_ids();
drop function if exists public.curriculum_exercise_unit_id(text);
drop function if exists public.curriculum_word_unit_id(text);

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
  with m as (select public.achievement_metrics((select auth.uid())) as v)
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
  )
  select u.id
  from public.curriculum_units u
  join mine m on m.language_code = u.language_code and m.course_code = u.course_code
  join public.courses c on c.code = u.course_code
  cross join (select public.request_curriculum_api() as v) api
  cross join lateral (
    select case when c.is_default
                then public.curriculum_route_for(auth.uid(), u.language_code, u.level, api.v)
           end as route_id
  ) f
  where f.route_id is null
     or exists (select 1 from public.curriculum_route_units ru where ru.route_id = f.route_id and ru.unit_id = u.id);
$$;

create or replace function public.my_curriculum_route(p_language_code text)
returns table (level text, unit_id text, unit_order integer, route_id text)
language sql
stable
security definer
set search_path = ''
as $$
  select u.level,
         u.id,
         case when f.route_id is null then u.position::integer else ru.position::integer end,
         f.route_id
  from public.curriculum_units u
  join public.courses c on c.code = u.course_code
  cross join (select public.request_curriculum_api() as v) api
  cross join lateral (
    select case when c.is_default
                then public.curriculum_route_for(auth.uid(), u.language_code, u.level, api.v)
           end as route_id
  ) f
  left join public.curriculum_route_units ru on ru.route_id = f.route_id and ru.unit_id = u.id
  where auth.uid() is not null
    and u.language_code = p_language_code
    and u.course_code = public.user_course_for(auth.uid(), p_language_code)
    and u.is_published
    and (f.route_id is null or ru.unit_id is not null)
  order by 1, 3;
$$;

do $patch$
declare
  def text := pg_get_functiondef('public.poly_earnings(uuid, text)'::regprocedure);
  -- {nuevo, viejo}: al revés que en la migración.
  pairs text[][] := array[
    array[$f$select 'unit', l.unit_id, (select (c ->> 'unit')::int from cfg)$f$,
          $f$select 'unit', l.unit_id, (cfg.c ->> 'unit')::int$f$],
    array[$f$lateral (select (select (public.achievement_metrics(p_user) ->> 'best_streak_days')::int) as best) st$f$,
          $f$lateral (select (public.achievement_metrics(p_user) ->> 'best_streak_days')::int as best) st$f$]
  ];
  i int;
  changed boolean := false;
begin
  for i in 1 .. array_length(pairs, 1) loop
    if position(pairs[i][1] in def) > 0 then
      def := replace(def, pairs[i][1], pairs[i][2]);
      changed := true;
    end if;
  end loop;
  -- 'group by l.unit_id' sin cfg.c: sólo el del bloque 'unit' (seguido del having de unidades).
  if def ~ 'group by l\.unit_id\s+having bool_and' then
    def := regexp_replace(def, 'group by l\.unit_id(\s+having bool_and)', 'group by l.unit_id, cfg.c\1');
    changed := true;
  end if;
  if changed then
    execute def;
  end if;
end;
$patch$;
