-- Los errores de Ranked alimentan al Coach (capa 3 del análisis post-partida).
--
-- - battle_mistakes.trained_at: cuándo se entrenó ese error en una sesión del Coach. Pendiente =
--   trained_at nulo y de los últimos 30 días.
-- - coach_ranked_mistakes(p_session_id): los pendientes del idioma de esa sesión del Coach (los más
--   recientes primero, hasta 12). Sólo con una sesión del Coach ya contada (coach_sessions, de las
--   últimas 3 h): Plus o una de las pruebas. Así no sirve para saltear el límite del análisis gratis.
-- - mark_ranked_mistakes_trained(p_ids): al terminar la sesión, los que practicó quedan entrenados.
-- - ranked_mistakes_pending_count(p_language_code): sólo el número (aviso «N errores de Ranked sin
--   entrenar»), sin textos: lo puede pedir cualquiera.
-- No toca el repaso espaciado (user_word_progress) ni ninguna función existente.
--
-- Rollback: supabase/rollback/20270224120000_ranked_mistakes_coach.down.sql
-- ESTADO: APLICADA en producción 2026-12-05 (apply_migration ranked_mistakes_coach, historial 226).

alter table public.battle_mistakes add column if not exists trained_at timestamptz;

create index if not exists battle_mistakes_pending_idx
  on public.battle_mistakes (user_id, language_code, created_at desc)
  where trained_at is null;

create or replace function public.coach_ranked_mistakes(p_session_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_lang text;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  select s.language_code into v_lang from public.coach_sessions s
  where s.session_id = p_session_id and s.user_id = uid
    and s.created_at > now() - interval '3 hours';
  if v_lang is null then
    return '[]'::jsonb;
  end if;

  return coalesce((
    select jsonb_agg(jsonb_build_object('id', m.id, 'kind', m.kind, 'prompt', m.prompt,
                                        'expected', m.expected, 'given', m.given,
                                        'opponent', m.opponent_name)
                     order by m.created_at desc, m.id)
    from (select * from public.battle_mistakes
          where user_id = uid and language_code = v_lang and trained_at is null
            and created_at > now() - interval '30 days'
          order by created_at desc, id
          limit 12) m
  ), '[]'::jsonb);
end;
$$;

revoke all on function public.coach_ranked_mistakes(uuid) from public, anon;
grant execute on function public.coach_ranked_mistakes(uuid) to authenticated;

create or replace function public.mark_ranked_mistakes_trained(p_ids bigint[])
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  v_count integer;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  update public.battle_mistakes set trained_at = now()
  where user_id = uid and id = any (coalesce(p_ids, '{}')) and trained_at is null;
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

revoke all on function public.mark_ranked_mistakes_trained(bigint[]) from public, anon;
grant execute on function public.mark_ranked_mistakes_trained(bigint[]) to authenticated;

create or replace function public.ranked_mistakes_pending_count(p_language_code text)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::integer from public.battle_mistakes
  where user_id = (select auth.uid()) and language_code = p_language_code and trained_at is null
    and created_at > now() - interval '30 days'
$$;

revoke all on function public.ranked_mistakes_pending_count(text) from public, anon;
grant execute on function public.ranked_mistakes_pending_count(text) to authenticated;
