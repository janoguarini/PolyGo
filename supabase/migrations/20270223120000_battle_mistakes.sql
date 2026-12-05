-- Análisis post-partida de Ranked: los errores de cada partida y quién puede verlos.
--
-- - battle_mistakes: un error por fila (formato + palabra/frase), con los textos que vio el jugador.
--   Lo escribe sólo el servidor de batallas (record_battle_mistakes, service_role) al cerrar la partida,
--   también contra bots. No tiene FK a battles: las partidas sin ELO contra bots no se guardan ahí.
-- - battle_analyses: qué análisis abrió cada jugador y con qué acceso.
--     · Plus: todo, siempre.
--     · Gratis: el primer análisis que abre en su día local es completo ('free'); los siguientes de ese
--       día, parciales ('partial': el primer error a la vista, el resto bloqueado). Reabrir una partida
--       mantiene el acceso con que se abrió la primera vez (o completo si ahora es Plus).
-- - La app no lee las tablas: sólo get_battle_analysis, que decide en la base qué textos devuelve. Así
--   el límite diario no se puede saltear desde el teléfono.
--
-- Rollback: supabase/rollback/20270223120000_battle_mistakes.down.sql
-- ESTADO: APLICADA en producción 2026-12-05 (apply_migration battle_mistakes, historial 225).

create table if not exists public.battle_mistakes (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  battle_id uuid not null,
  language_code text not null,
  opponent_name text,
  kind text not null check (kind in ('swipe', 'audio', 'connect', 'sentence', 'picture')),
  item_id text not null,
  prompt text not null,
  expected text not null,
  given text,
  created_at timestamptz not null default now(),
  unique (user_id, battle_id, kind, item_id)
);

create index if not exists battle_mistakes_user_created_idx
  on public.battle_mistakes (user_id, created_at desc);

alter table public.battle_mistakes enable row level security;
revoke all on public.battle_mistakes from anon, authenticated;

create table if not exists public.battle_analyses (
  user_id uuid not null references public.profiles (id) on delete cascade,
  battle_id uuid not null,
  access text not null check (access in ('plus', 'free', 'partial')),
  local_date date not null,
  opened_at timestamptz not null default now(),
  primary key (user_id, battle_id)
);

create index if not exists battle_analyses_user_date_idx
  on public.battle_analyses (user_id, local_date);

alter table public.battle_analyses enable row level security;
revoke all on public.battle_analyses from anon, authenticated;

-- ---------- escritura: servidor de batallas ----------
create or replace function public.record_battle_mistakes(
  p_user_id uuid,
  p_battle_id uuid,
  p_language_code text,
  p_opponent_name text,
  p_mistakes jsonb
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
begin
  if jsonb_typeof(p_mistakes) is distinct from 'array' then
    return 0;
  end if;

  insert into public.battle_mistakes
    (user_id, battle_id, language_code, opponent_name, kind, item_id, prompt, expected, given)
  select p_user_id, p_battle_id, left(p_language_code, 10), left(p_opponent_name, 60),
         m->>'kind', left(m->>'item_id', 120), left(m->>'prompt', 300), left(m->>'expected', 300),
         left(m->>'given', 300)
  from (select m from jsonb_array_elements(p_mistakes) with ordinality as t(m, n)
        order by n limit 30) as x
  where m->>'kind' in ('swipe', 'audio', 'connect', 'sentence', 'picture')
    and coalesce(m->>'item_id', '') <> ''
    and coalesce(m->>'prompt', '') <> ''
    and coalesce(m->>'expected', '') <> ''
    and exists (select 1 from public.profiles p where p.id = p_user_id)
  on conflict (user_id, battle_id, kind, item_id) do nothing;

  select count(*) into v_count from public.battle_mistakes
  where user_id = p_user_id and battle_id = p_battle_id;
  return v_count;
end;
$$;

revoke all on function public.record_battle_mistakes(uuid, uuid, text, text, jsonb)
  from public, anon, authenticated;
grant execute on function public.record_battle_mistakes(uuid, uuid, text, text, jsonb) to service_role;

-- ---------- lectura: la app ----------
-- Devuelve { plus, access, opponent, total, mistakes: [{kind, prompt, expected, given}], locked: [kind] }.
-- access: 'plus' | 'free' | 'partial' | 'none' (sin errores guardados de esa partida).
create or replace function public.get_battle_analysis(p_battle_id uuid, p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_plus boolean;
  v_today date;
  v_access text;
  v_total integer;
  v_opponent text;
  v_visible integer;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  select count(*), max(opponent_name) into v_total, v_opponent
  from public.battle_mistakes where user_id = uid and battle_id = p_battle_id;

  v_plus := public.has_plus(uid);
  if v_total = 0 then
    return jsonb_build_object('plus', v_plus, 'access', 'none', 'opponent', null, 'total', 0,
                              'mistakes', '[]'::jsonb, 'locked', '[]'::jsonb);
  end if;

  -- Dos aperturas a la vez no pueden gastar dos veces el análisis gratis del día.
  perform pg_advisory_xact_lock(hashtextextended('battle_analysis:' || uid::text, 0));

  v_today := (now() at time zone public.safe_time_zone(p_time_zone))::date;
  select a.access into v_access from public.battle_analyses a
  where a.user_id = uid and a.battle_id = p_battle_id;

  if v_plus then
    if v_access is null then
      insert into public.battle_analyses (user_id, battle_id, access, local_date)
      values (uid, p_battle_id, 'plus', v_today);
    end if;
    v_access := 'plus';
  elsif v_access is null then
    v_access := case
      when exists (select 1 from public.battle_analyses a
                   where a.user_id = uid and a.local_date = v_today and a.access = 'free')
        then 'partial'
      else 'free'
    end;
    insert into public.battle_analyses (user_id, battle_id, access, local_date)
    values (uid, p_battle_id, v_access, v_today);
  end if;

  v_visible := case when v_access = 'partial' then 1 else v_total end;

  return jsonb_build_object(
    'plus', v_plus,
    'access', v_access,
    'opponent', v_opponent,
    'total', v_total,
    'mistakes', coalesce((
      select jsonb_agg(jsonb_build_object('kind', m.kind, 'prompt', m.prompt,
                                          'expected', m.expected, 'given', m.given) order by m.id)
      from (select * from public.battle_mistakes
            where user_id = uid and battle_id = p_battle_id order by id limit v_visible) m
    ), '[]'::jsonb),
    'locked', coalesce((
      select jsonb_agg(m.kind order by m.id)
      from (select * from public.battle_mistakes
            where user_id = uid and battle_id = p_battle_id order by id offset v_visible) m
    ), '[]'::jsonb)
  );
end;
$$;

revoke all on function public.get_battle_analysis(uuid, text) from public, anon;
grant execute on function public.get_battle_analysis(uuid, text) to authenticated;
