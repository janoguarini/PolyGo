-- Historias de logros: 20 Polys también por los 3 días, cada 50, cada año y la primera victoria de Ranked.
--
-- claim_share_reward ya cambió después de escribirse (20270116120000): en vez de copiar el cuerpo se toma la
-- definición viva y se reemplazan sólo tres partes, exigiendo que cada una aparezca exactamente una vez (si
-- no, la migración aborta entera). Volver a correrla no cambia nada.
--
--   · racha: share_streak_milestone(), la misma regla que isStreakShareMilestone (shared/share.ts). Todo lo
--     que hoy paga sigue pagando: 7, 14, 30, cada 50 hasta 300, 365 y cada 100.
--   · el número de la racha va sin ceros adelante: streak:7, streak:07 y streak:007 son el mismo logro y hasta
--     acá cada uno se cobraba aparte (llamando a mano a la base).
--   · victoria: tipo win, ref win:first, una vez por cuenta y no por idioma. Se comprueba con las partidas
--     guardadas que movieron el rating (rating_history): un amistoso o una práctica no lo mueven.
--   · share_reward_open(): si ese logro todavía puede pagar. La app nueva sólo promete +20 en lo nuevo si
--     esta función existe; las 1.0.x no la conocen y reciben lo mismo que hoy.
--
-- Vuelta atrás: supabase/rollback/20270501120000_share_stories.down.sql

create or replace function public.share_streak_milestone(p_days integer)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select p_days in (3, 7, 14, 30) or (p_days > 30 and (p_days % 50 = 0 or p_days % 365 = 0));
$$;
revoke all on function public.share_streak_milestone(integer) from public, anon, authenticated;

create or replace function public.share_reward_open(p_kind text, p_ref text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null
    and (p_kind in ('rank', 'level')
         or (p_kind = 'win' and p_ref = 'win:first')
         or (p_kind = 'streak' and p_ref ~ '^streak:[1-9][0-9]{0,4}$'
             and public.share_streak_milestone(split_part(p_ref, ':', 2)::integer)))
    and not exists (select 1 from public.poly_transactions t
                    where t.user_id = auth.uid() and t.reason = 'share' and t.ref = p_ref);
$$;
revoke all on function public.share_reward_open(text, text) from public, anon;
grant execute on function public.share_reward_open(text, text) to authenticated;

do $migration$
declare
  fn constant regprocedure := 'public.claim_share_reward(text,text)'::regprocedure;
  def text := pg_get_functiondef(fn);
  days_re constant text :=
    $re$\(days in \(7, 14, 30, 50, 100, 150, 200, 250, 300, 365\)\s+or \(days > 365 and days % 100 = 0\)\)$re$;
  ref_old constant text := $ref$'^streak:([0-9]{1,5})$'$ref$;
  ref_new constant text := $ref$'^streak:([1-9][0-9]{0,4})$'$ref$;
  else_re constant text := $re$\n  else\n    raise exception 'invalid_share' using errcode = '22023';\n  end if;\n$re$;
  win constant text := $win$
  elsif p_kind = 'win' then
    if p_ref is distinct from 'win:first' then
      raise exception 'invalid_share' using errcode = '22023';
    end if;
    select exists (
      select 1
      from public.rating_history h
      join public.battle_players p on p.battle_id = h.battle_id and p.user_id = h.user_id
      where h.user_id = uid and h.reason = 'battle' and p.result = 'win'
    ) into ok;
$win$;
begin
  if strpos(def, 'public.share_streak_milestone(days)') > 0 and strpos(def, win) > 0
     and strpos(def, ref_new) > 0 then
    return; -- ya aplicada
  end if;
  if regexp_count(def, days_re) <> 1 or regexp_count(def, else_re) <> 1
     or array_length(string_to_array(def, ref_old), 1) <> 2 then
    raise exception 'share_stories: claim_share_reward no es la que se esperaba';
  end if;
  def := regexp_replace(def, days_re, 'public.share_streak_milestone(days)');
  def := replace(def, ref_old, ref_new);
  def := regexp_replace(def, else_re, win || '\&');
  execute def;
end;
$migration$;
