-- Las partidas (Ranked y desafíos a amigos) también cuentan para la racha, no sólo lecciones y repasos.
--
-- La racha es «hubo una fila en user_daily_activity ese día local» (streak_ending, get_learning_summary,
-- protectores, widgets y avisos leen sólo eso). El servidor de batallas no sabe la zona horaria del
-- jugador, así que la app, al recibir el resultado, llama a record_battle_streak con la suya; la base
-- comprueba que la partida exista, esté liquidada, sea reciente y que el jugador haya respondido algo.
--
-- La fila se crea con contadores en 0: no toca sesiones (referidos), respuestas, aciertos ni minutos
-- (misiones, objetivo diario, logros). Si ya había actividad ese día, no cambia nada. El trigger de
-- protectores (apply_streak_freezes) corre igual que con una lección porque es un insert real.

create or replace function public.record_battle_streak(p_battle_id uuid, p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  b public.battles;
  v_day date;
  v_new boolean;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  select * into b from public.battles where id = p_battle_id;
  -- Sólo partidas liquidadas en las últimas 12 h en las que el jugador respondió al menos una vez.
  if b.id is null
     or b.status not in ('completed', 'forfeited')
     or b.ended_at is null
     or b.ended_at < now() - interval '12 hours'
     or not exists (select 1 from public.battle_players bp
                    where bp.battle_id = p_battle_id and bp.user_id = uid
                      and coalesce(bp.total_answers, 0) > 0) then
    return jsonb_build_object('counted', false);
  end if;

  v_day := (b.ended_at at time zone public.safe_time_zone(p_time_zone))::date;

  insert into public.user_daily_activity (user_id, activity_date)
  values (uid, v_day)
  on conflict (user_id, activity_date) do nothing;
  v_new := found;

  return jsonb_build_object('counted', true, 'activity_date', v_day, 'new_day', v_new);
end;
$$;

revoke all on function public.record_battle_streak(uuid, text) from public, anon;
grant execute on function public.record_battle_streak(uuid, text) to authenticated;
