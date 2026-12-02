-- Coach: errores clasificados por patrón (fase 2 del detector, docs en shared/coachPatterns.ts).
--
-- La Edge Function coach-patterns (no learning-session: las lecciones no se tocan) clasifica los
-- errores de una persona cuando abre el Coach:
--   1. coach_pending_errors: sus errores en primer intento todavía sin clasificar con la versión
--      vigente del clasificador (incluye los viejos: así el historial se procesa solo);
--   2. clasifica en TypeScript (shared/errorPatterns.ts, sin IA);
--   3. coach_save_classifications: guarda el resultado;
--   4. coach_recent_classifications: lo clasificado del curso activo, para armar los patrones.
--
-- Sólo service_role ejecuta estas funciones; la tabla no se lee desde la app.
-- Rollback: drop function public.coach_recent_classifications(uuid, integer);
--           drop function public.coach_save_classifications(uuid, jsonb);
--           drop function public.coach_pending_errors(uuid, text, integer);
--           drop function public.coach_source_language(uuid, text);
--           drop table public.error_classifications;

create table if not exists public.error_classifications (
  attempt_id bigint primary key
    references public.exercise_attempt_gradings (attempt_id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  item_id text not null,
  -- Curso del error: idioma que aprende y el suyo.
  target_language text not null,
  source_language text not null,
  -- Sin patrón afirmable: not_an_answer, off_target o possibly_valid (shared/errorPatterns.ts).
  ignored text check (ignored in ('not_an_answer', 'off_target', 'possibly_valid')),
  tags jsonb not null default '[]'::jsonb
    check (jsonb_typeof(tags) = 'array' and octet_length(tags::text) <= 8192),
  given_text text not null default '' check (char_length(given_text) <= 600),
  expected_text text not null default '' check (char_length(expected_text) <= 600),
  classifier_version text not null check (classifier_version ~ '^[A-Za-z0-9_.+-]{1,40}$'),
  -- Cuándo se respondió (para ordenar del más reciente al más viejo sin otra consulta).
  graded_at timestamptz not null,
  classified_at timestamptz not null default now()
);

create index if not exists error_classifications_user_course_idx
  on public.error_classifications (user_id, target_language, source_language, graded_at desc);

alter table public.error_classifications enable row level security;
revoke all on table public.error_classifications from public, anon, authenticated;

-- Idioma propio de la persona para un idioma que aprende: el del curso activo si coincide, si no
-- el de otro de sus cursos con ese idioma, y si no español (el público principal).
create or replace function public.coach_source_language(p_user uuid, p_target text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select c.source_language
       from public.courses c
      where c.target_language = p_target
        and (c.code = (select p.active_course_code from public.profiles p where p.id = p_user)
             or exists (select 1 from public.user_courses uc
                         where uc.user_id = p_user and uc.course_code = c.code))
      order by (c.code = (select p.active_course_code from public.profiles p where p.id = p_user)) desc,
               c.code
      limit 1),
    'es');
$$;

-- Errores en primer intento sin clasificar (o clasificados con otra versión), del más reciente al más
-- viejo, con lo necesario para clasificarlos: tipo, contenido de la versión presentada y respuesta.
create or replace function public.coach_pending_errors(p_user uuid, p_version text, p_limit integer)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(jsonb_agg(row_to_json(x) order by x.graded_at desc), '[]'::jsonb)
  from (
    select g.attempt_id,
           g.item_id,
           g.graded_at,
           g.response,
           v.payload,
           v.answer,
           coalesce(v.accepted_answers, '{}') as accepted_answers,
           i.language_code as target_language,
           public.coach_source_language(p_user, i.language_code) as source_language
      from public.exercise_attempt_gradings g
      join public.exercise_item_versions v on v.id = g.item_version_id
      join public.exercise_items i on i.id = g.item_id
      left join public.error_classifications c on c.attempt_id = g.attempt_id
     where g.user_id = p_user
       and g.attempt_no = 1
       and g.status = 'valid'
       and g.verdict = 'incorrect'
       and (c.attempt_id is null or c.classifier_version <> p_version)
     order by g.graded_at desc
     limit greatest(1, least(coalesce(p_limit, 200), 500))
  ) x;
$$;

-- Guarda clasificaciones. Sólo de errores de esa persona (un attempt_id ajeno se ignora). Devuelve
-- cuántas filas quedaron escritas.
create or replace function public.coach_save_classifications(p_user uuid, p_rows jsonb)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  written integer;
begin
  if jsonb_typeof(p_rows) <> 'array' or jsonb_array_length(p_rows) > 500 then
    raise exception 'invalid_request' using errcode = '22023';
  end if;

  insert into public.error_classifications as ec (
    attempt_id, user_id, item_id, target_language, source_language, ignored, tags, given_text,
    expected_text, classifier_version, graded_at)
  select g.attempt_id, g.user_id, g.item_id,
         r->>'target_language', r->>'source_language',
         nullif(r->>'ignored', ''),
         coalesce(r->'tags', '[]'::jsonb),
         left(coalesce(r->>'given_text', ''), 600),
         left(coalesce(r->>'expected_text', ''), 600),
         r->>'classifier_version',
         g.graded_at
    from jsonb_array_elements(p_rows) r
    join public.exercise_attempt_gradings g
      on g.attempt_id = (r->>'attempt_id')::bigint and g.user_id = p_user
  on conflict (attempt_id) do update
     set ignored = excluded.ignored,
         tags = excluded.tags,
         given_text = excluded.given_text,
         expected_text = excluded.expected_text,
         classifier_version = excluded.classifier_version,
         target_language = excluded.target_language,
         source_language = excluded.source_language,
         classified_at = now();
  get diagnostics written = row_count;
  return written;
end;
$$;

-- Lo clasificado del curso activo (o, sin curso activo, del idioma que estudia), del más reciente al
-- más viejo, y cuántos errores hay en total en ese curso.
create or replace function public.coach_recent_classifications(p_user uuid, p_limit integer)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with course as (
    select coalesce(c.target_language, p.target_language, 'en') as target_language,
           coalesce(c.source_language, 'es') as source_language
      from public.profiles p
      left join public.courses c on c.code = p.active_course_code
     where p.id = p_user
  )
  select jsonb_build_object(
    'target_language', (select target_language from course),
    'source_language', (select source_language from course),
    'rows', coalesce((
      select jsonb_agg(row_to_json(x) order by x.graded_at desc)
        from (
          select ec.attempt_id, ec.item_id, ec.ignored, ec.tags, ec.given_text, ec.expected_text,
                 ec.classifier_version, ec.graded_at
            from public.error_classifications ec, course
           where ec.user_id = p_user
             and ec.target_language = course.target_language
             and ec.source_language = course.source_language
           order by ec.graded_at desc
           limit greatest(1, least(coalesce(p_limit, 200), 500))
        ) x), '[]'::jsonb)
  );
$$;

revoke all on function public.coach_source_language(uuid, text) from public, anon, authenticated;
revoke all on function public.coach_pending_errors(uuid, text, integer) from public, anon, authenticated;
revoke all on function public.coach_save_classifications(uuid, jsonb) from public, anon, authenticated;
revoke all on function public.coach_recent_classifications(uuid, integer) from public, anon, authenticated;
grant execute on function public.coach_source_language(uuid, text) to service_role;
grant execute on function public.coach_pending_errors(uuid, text, integer) to service_role;
grant execute on function public.coach_save_classifications(uuid, jsonb) to service_role;
grant execute on function public.coach_recent_classifications(uuid, integer) to service_role;
