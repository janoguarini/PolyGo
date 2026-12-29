-- Coach, etapa 5: «Te salió en Ranked». Acertar en una partida algo que tenía fallado cuenta como un día de
-- práctica para llegar a Superado.
--
-- Qué hace:
--   1. battle_hits: sólo aciertos de cosas que esa persona ya había fallado (nada más de la partida).
--   2. record_battle_hits: lo llama el servidor de partidas al terminar. Con el Coach apagado no guarda nada.
--   3. coach_units suma esos días. No baja nunca un estado, ni toca el repaso espaciado, el ELO o los puntos.
--   4. coach_battle_hit: lo que muestra el resultado («Esta vez no se te escapó»).
--
-- Compatibilidad: el servidor de partidas anterior no lo llama y el nuevo sigue igual si esto no está.
-- Las apps 1.0.x no lo usan. Necesita: 20270421120000_coach_plan y 20270422120000_coach_moments.
--
-- Rollback: supabase/rollback/20270424120000_coach_ranked_hits.down.sql
-- ESTADO: PENDIENTE (sólo desarrollo).

create table if not exists public.battle_hits (
  user_id uuid not null references public.profiles (id) on delete cascade,
  battle_id uuid not null,
  language_code text not null,
  opponent_name text,
  unit_key text not null check (char_length(unit_key) between 1 and 200),
  created_at timestamptz not null default now(),
  -- El día en la zona horaria de la persona (coach_time_zone; al ver el resultado, la de su teléfono).
  practiced_on date not null,
  primary key (user_id, battle_id, unit_key)
);
create index if not exists battle_hits_user_idx on public.battle_hits (user_id, language_code, unit_key);
alter table public.battle_hits enable row level security;
revoke all on public.battle_hits from public, anon, authenticated;
grant select, insert, update, delete on public.battle_hits to service_role;

create or replace function public.record_battle_hits(
  p_user_id uuid, p_battle_id uuid, p_language_code text, p_opponent_name text, p_hits jsonb)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
begin
  if jsonb_typeof(p_hits) is distinct from 'array' or not public.coach_plan_enabled(p_user_id) then
    return 0;
  end if;
  with hits as (
    select distinct case when h ->> 'kind' = 'sentence' then 'sentence:' else 'word:' end || (h ->> 'item_id') as unit
      from (select h from jsonb_array_elements(p_hits) with ordinality t(h, n) order by n limit 80) x
     where coalesce(h ->> 'item_id', '') <> '' and length(h ->> 'item_id') <= 120
  ), missed as (
    select i.unit_key as unit from public.coach_items i
     where i.user_id = p_user_id and i.target_language = p_language_code and not i.excused and i.failed_at is not null
    union
    -- Falló en otra partida y el Coach todavía no lo leyó.
    select case when m.kind = 'sentence' then 'sentence:' else 'word:' end || m.item_id from public.battle_mistakes m
     where m.user_id = p_user_id and m.language_code = p_language_code and m.battle_id <> p_battle_id
       and m.created_at > now() - interval '30 days'
  )
  insert into public.battle_hits (user_id, battle_id, language_code, opponent_name, unit_key, practiced_on)
  select p_user_id, p_battle_id, p_language_code, left(p_opponent_name, 60), h.unit,
         (now() at time zone public.coach_time_zone(p_user_id, null))::date
    from hits h join missed using (unit)
   -- La falló en esta misma partida: hoy no le salió.
   where not exists (select 1 from public.battle_mistakes m where m.user_id = p_user_id and m.battle_id = p_battle_id
                       and case when m.kind = 'sentence' then 'sentence:' else 'word:' end || m.item_id = h.unit)
  on conflict do nothing;
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

-- Igual que en 20270421120000, y además los aciertos de Ranked: suman un día, nunca bajan el estado.
create or replace function public.coach_units(p_user uuid, p_lang text, p_source text)
returns table (
  unit_key text, state smallint, item_key text, origin text, practiced boolean,
  last_ok_on date, last_fail_at timestamptz, last_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  with items as materialized (
    select i.* from public.coach_items i
     where i.user_id = p_user and i.target_language = p_lang and i.source_language = p_source
       and not i.excused
  ), results as materialized (
    select r.item_key, r.practiced_at, r.practiced_on, r.first_try_correct
      from public.coach_item_results r
     where r.user_id = p_user and r.target_language = p_lang and r.source_language = p_source
  ), events as (
    select i.unit_key, r.practiced_at as at, r.practiced_on as on_day, r.first_try_correct as ok, true as coach
      from items i join results r using (item_key)
    union all
    select i.unit_key, i.failed_at, null, false, false from items i where i.failed_at is not null
    union all
    -- Entrenado antes de que existieran los estados: Te salió.
    select i.unit_key, i.trained_at, i.trained_on, true, true from items i
     where i.trained_at is not null and not exists (
       select 1 from results r where r.item_key = i.item_key and r.practiced_at <= i.trained_at)
    union all
    select h.unit_key, h.created_at, h.practiced_on, true, false from public.battle_hits h
     where h.user_id = p_user and h.language_code = p_lang and h.unit_key in (select i.unit_key from items i)
  ), fails as (
    select e.unit_key, max(e.at) filter (where not e.ok) as last_fail, bool_or(e.coach) as coach,
           max(e.at) as last_at
      from events e group by e.unit_key
  ), days as (
    select f.unit_key, f.last_fail, f.coach, f.last_at,
           count(distinct e.on_day) filter (where e.ok and e.at > f.last_fail) as good,
           max(e.on_day) filter (where e.ok) as last_ok_on
      from fails f join events e using (unit_key)
     -- Una frase del Coach que siempre le salió no es un error.
     where f.last_fail is not null
     group by f.unit_key, f.last_fail, f.coach, f.last_at
  ), srs as (
    select i.unit_key, min(coalesce(p.stage, 0)) as stage
      from items i
      cross join lateral unnest(i.word_ids) w(id)
      left join public.user_word_progress p on p.user_id = p_user and p.word_id = w.id
     group by i.unit_key
    having bool_and(i.origin in ('lesson', 'word'))
  ), shown as (
    select distinct on (i.unit_key) i.unit_key, i.item_key, i.origin
      from items i
     order by i.unit_key, (i.origin = 'coach'), i.failed_at desc nulls last, i.item_key
  )
  select d.unit_key,
         case when d.coach then least(d.good, 2)
              else greatest(least(d.good, 2), case when s.stage >= 3 then 2 when s.stage >= 1 then 1 else 0 end) end::smallint,
         shown.item_key, shown.origin, d.coach, d.last_ok_on, d.last_fail, d.last_at
    from days d
    join shown using (unit_key)
    left join srs s using (unit_key)
$$;

-- Lo mejor que le salió en esta partida, con su historia. null: nada.
create or replace function public.coach_battle_hit(p_battle_id uuid, p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  c record;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if not exists (select 1 from public.battle_hits h where h.user_id = uid and h.battle_id = p_battle_id)
     or not public.coach_plan_enabled(uid) then
    return null;
  end if;
  update public.battle_hits h
     set practiced_on = (h.created_at at time zone public.coach_time_zone(uid, p_time_zone))::date
   where h.user_id = uid and h.battle_id = p_battle_id;
  select * into c from public.coach_course(uid);
  -- Lo que falló en Ranked y el Coach todavía no leyó.
  perform public.coach_save_items(uid, '', 0, '[]'::jsonb, p_time_zone);
  return (
    select jsonb_build_object('text', x.text, 'state', u.state, 'origin', i.origin, 'opponent', i.opponent, 'lesson_title', i.lesson_title,
             'failed_at', i.failed_at)
      from public.battle_hits h
      join public.coach_units(uid, c.target, c.source) u on u.unit_key = h.unit_key
      join public.coach_items i on i.user_id = uid and i.target_language = c.target
       and i.source_language = c.source and i.item_key = u.item_key
      left join public.words w on 'word:' || w.id = h.unit_key
      -- En el idioma que aprende: la frase, la palabra, o el nombre de la imagen.
      cross join lateral (select coalesce(w.text, case when i.kind in ('swipe', 'audio', 'connect') then i.prompt else i.expected end) as text) x
     where h.user_id = uid and h.battle_id = p_battle_id and u.state > 0 and x.text is not null
     order by (i.kind = 'sentence') desc, u.state desc, i.failed_at desc nulls last, i.item_key limit 1);
end;
$$;

revoke all on function public.record_battle_hits(uuid, uuid, text, text, jsonb) from public, anon, authenticated;
grant execute on function public.record_battle_hits(uuid, uuid, text, text, jsonb) to service_role;
revoke all on function public.coach_battle_hit(uuid, text) from public, anon;
grant execute on function public.coach_battle_hit(uuid, text) to authenticated;
