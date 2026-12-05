-- Trazabilidad de los errores de Ranked (pantalla «Entrena tus errores de Ranked»).
--
-- ranked_mistakes_trace(p_language_code): los errores PENDIENTES (sin entrenar, últimos 30 días) de
-- un idioma, agrupados por palabra/frase, con de dónde salen: contra quién, cuándo, en qué formato,
-- cuántas veces la falló (en 30 días, entrenada o no) y en cuántas partidas.
--
-- Mismo límite que el análisis post-partida: el texto de un error sólo llega si ese error ya se le
-- mostró (Plus; el análisis gratis del día de esa partida; o el primer error de un análisis parcial).
-- El resto llega bloqueado: formato, rival, cuándo y cuántas veces, sin textos.
-- Sólo lectura: no toca battle_analyses (abrir esta pantalla no gasta el análisis gratis).
--
-- ranked_training_mistakes: ver abajo (el entrenamiento, después de contar la sesión).
--
-- Rollback: supabase/rollback/20270226120000_ranked_mistakes_trace.down.sql
-- ESTADO: APLICADA en producción 2026-12-05 (apply_migration ranked_mistakes_trace, historial 228).

create or replace function public.ranked_mistakes_trace(p_language_code text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_plus boolean;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  v_plus := public.has_plus(uid);

  return (
    with recent as (
      select m.*
      from public.battle_mistakes m
      where m.user_id = uid and m.language_code = p_language_code
        and m.created_at > now() - interval '30 days'
    ),
    seen as (
      -- Qué errores ya se le mostraron (misma regla que get_battle_analysis).
      select r.id,
             coalesce(v_plus
                      or a.access in ('plus', 'free')
                      or (a.access = 'partial'
                          and r.id = (select min(x.id) from public.battle_mistakes x
                                      where x.user_id = uid and x.battle_id = r.battle_id)),
                      false) as visible
      from recent r
      left join public.battle_analyses a on a.user_id = uid and a.battle_id = r.battle_id
    ),
    items as (
      select r.kind, r.item_id,
             count(*) as times,
             count(distinct r.battle_id) as battles,
             count(*) filter (where r.trained_at is null) as pending,
             max(r.created_at) as last_at,
             min(r.created_at) as first_at,
             bool_or(s.visible) as visible,
             (array_agg(r.prompt order by r.created_at desc))[1] as prompt,
             (array_agg(r.expected order by r.created_at desc))[1] as expected,
             (array_agg(r.given order by r.created_at desc))[1] as given,
             (array_agg(r.opponent_name order by r.created_at desc))[1] as opponent
      from recent r join seen s on s.id = r.id
      group by r.kind, r.item_id
      having count(*) filter (where r.trained_at is null) > 0
    ),
    top as (
      select * from items order by times desc, last_at desc limit 30
    )
    select jsonb_build_object(
      'plus', v_plus,
      'pending', coalesce((select sum(i.pending) from items i), 0)::integer,
      'items_total', (select count(*) from items)::integer,
      'battles', (select count(distinct r.battle_id) from recent r where r.trained_at is null)::integer,
      'opponents', (select count(distinct r.opponent_name) from recent r
                    where r.trained_at is null)::integer,
      'trained', (select count(*) from recent r where r.trained_at is not null)::integer,
      'items', coalesce((
        select jsonb_agg(jsonb_build_object(
                 'kind', t.kind,
                 'times', t.times,
                 'battles', t.battles,
                 'last_at', t.last_at,
                 'first_at', t.first_at,
                 'opponent', t.opponent,
                 'locked', not t.visible,
                 'prompt', case when t.visible then t.prompt end,
                 'expected', case when t.visible then t.expected end,
                 'given', case when t.visible then t.given end)
               order by t.times desc, t.last_at desc)
        from top t), '[]'::jsonb)
    )
  );
end;
$$;

revoke all on function public.ranked_mistakes_trace(text) from public, anon;
grant execute on function public.ranked_mistakes_trace(text) to authenticated;

-- ranked_training_mistakes(p_session_id, p_language_code): los pendientes de ese idioma para el
-- entrenamiento (los más repetidos y recientes primero, hasta 12). Igual que coach_ranked_mistakes
-- exige una sesión del Coach ya contada (Plus o una prueba, <3 h), pero el idioma lo dice la app (el
-- de la pantalla), no el que el Coach guardó al contarla.
create or replace function public.ranked_training_mistakes(p_session_id uuid, p_language_code text)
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

  if not exists (select 1 from public.coach_sessions s
                 where s.session_id = p_session_id and s.user_id = uid
                   and s.created_at > now() - interval '3 hours') then
    return '[]'::jsonb;
  end if;

  return coalesce((
    select jsonb_agg(jsonb_build_object('id', m.id, 'kind', m.kind, 'prompt', m.prompt,
                                        'expected', m.expected, 'given', m.given,
                                        'opponent', m.opponent_name)
                     order by m.times desc, m.created_at desc, m.id)
    from (select b.*, count(*) over (partition by b.kind, b.item_id) as times
          from public.battle_mistakes b
          where b.user_id = uid and b.language_code = p_language_code and b.trained_at is null
            and b.created_at > now() - interval '30 days'
          order by times desc, b.created_at desc, b.id
          limit 12) m
  ), '[]'::jsonb);
end;
$$;

revoke all on function public.ranked_training_mistakes(uuid, text) from public, anon;
grant execute on function public.ranked_training_mistakes(uuid, text) to authenticated;
