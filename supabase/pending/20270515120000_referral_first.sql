-- =====================================================================
-- Invitaciones: 100 Polys por el primer amigo que cuenta.
--
-- ESTADO: APLICADA en producción el 2027-01-01 (historial 359), interruptor en off. Va después de 20270429120000_ad_gift (feature_switches). Rollback:
-- supabase/rollback/20270515120000_referral_first.down.sql.
--
--   * Sale apagado: feature_switches.referral_first = off. Se mira sobre quien invita. Apagado no paga.
--   * El valor está en referral_config().first, copia de shared/referrals.ts (una prueba los compara).
--   * Una sola vez por cuenta: la fila (user_id, 1) de referral_rewards, dentro del bloqueo de siempre.
--   * Quien ya tenía un amigo que cuenta lo cobra la próxima vez que se consulta su estado.
--
-- Compatibilidad: las apps 1.0.x recorren `milestones` y leen el nombre de la insignia de cada uno; un hito
-- sin insignia las rompe. Por eso el primer premio va aparte, en `first`, y no aparece ni en `milestones`
-- ni en `just_granted`.
-- =====================================================================

insert into public.feature_switches (key) values ('referral_first') on conflict do nothing;

alter table public.referral_rewards drop constraint referral_rewards_milestone_check;
alter table public.referral_rewards add constraint referral_rewards_milestone_check
  check (milestone in (1, 3, 5, 10));

-- ---------- configuración (espejo de shared/referrals.ts) ----------
create or replace function public.referral_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'attributionWindowDays', 7,
    'first', jsonb_build_object('at', 1, 'polys', 100),
    'milestones', jsonb_build_array(
      jsonb_build_object('at', 3, 'polys', 0, 'plus_days', 7, 'badge', 'recruiter',
        'items', jsonb_build_array()),
      jsonb_build_object('at', 5, 'polys', 750, 'plus_days', 0, 'badge', 'ambassador',
        'items', jsonb_build_array('skin-social-explorer')),
      jsonb_build_object('at', 10, 'polys', 0, 'plus_days', 30, 'badge', 'elite_inviter',
        'items', jsonb_build_array('skin-team-legend', 'frame_referral_legend'))));
$$;

-- ---------- entrega ----------
create or replace function public.refresh_referrals(p_referrer uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  cfg jsonb := public.referral_config();
  m jsonb;
  qualified integer;
  granted jsonb := '[]'::jsonb;
  inserted integer;
  item text;
begin
  -- Serializa entregas simultáneas del mismo referente (dos dispositivos, referente e invitado a la
  -- vez...). Se libera sola al terminar la transacción.
  perform pg_advisory_xact_lock(hashtextextended('referrals:' || p_referrer::text, 0));

  update public.referral_attributions a set status = 'qualified', qualified_at = now()
  where a.referrer_id = p_referrer and a.status = 'pending'
    and public.referral_missing_step(public.referral_invitee_state(a.invitee_id)) is null;

  select count(*) into qualified from public.referral_attributions
  where referrer_id = p_referrer and status = 'qualified';

  -- El primer amigo: sólo Polys, una vez por cuenta. Sin insignia y fuera de lo que devuelve, que es la
  -- lista de hitos de las apps publicadas.
  if qualified >= (cfg -> 'first' ->> 'at')::int and public.feature_on('referral_first', p_referrer) then
    insert into public.referral_rewards (user_id, milestone, polys)
    values (p_referrer, (cfg -> 'first' ->> 'at')::smallint, (cfg -> 'first' ->> 'polys')::int)
    on conflict do nothing;
    get diagnostics inserted = row_count;
    if inserted > 0 then
      perform public.poly_credit(p_referrer, (cfg -> 'first' ->> 'polys')::int, 'referral',
        'milestone:' || (cfg -> 'first' ->> 'at'));
    end if;
  end if;

  for m in select * from jsonb_array_elements(cfg -> 'milestones') loop
    continue when qualified < (m ->> 'at')::int;
    insert into public.referral_rewards (user_id, milestone, polys, plus_days)
    values (p_referrer, (m ->> 'at')::smallint, (m ->> 'polys')::int, (m ->> 'plus_days')::int)
    on conflict do nothing;
    get diagnostics inserted = row_count;
    continue when inserted = 0;

    if (m ->> 'polys')::int > 0 then
      perform public.poly_credit(p_referrer, (m ->> 'polys')::int, 'referral',
        'milestone:' || (m ->> 'at'));
    end if;
    perform public.grant_plus_days(p_referrer, (m ->> 'plus_days')::int);
    insert into public.user_badges (user_id, badge_id, source)
    values (p_referrer, m ->> 'badge', 'referral') on conflict do nothing;
    for item in select jsonb_array_elements_text(m -> 'items') loop
      insert into public.user_cosmetics (user_id, item_id, source)
      values (p_referrer, item, 'referral') on conflict do nothing;
    end loop;
    granted := granted || jsonb_build_object('milestone', (m ->> 'at')::int,
      'polys', (m ->> 'polys')::int, 'plus_days', (m ->> 'plus_days')::int,
      'badge', m ->> 'badge', 'items', m -> 'items');
  end loop;
  return granted;
end;
$$;

-- ---------- estado (agrega first) ----------
create or replace function public.get_referral_status()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  granted jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  granted := public.refresh_referrals(uid);
  return jsonb_build_object(
    'code', (select public_code from public.profiles where id = uid),
    'qualified', (select count(*) from public.referral_attributions
                  where referrer_id = uid and status = 'qualified'),
    'pending', (select count(*) from public.referral_attributions
                where referrer_id = uid and status = 'pending'),
    'just_granted', granted,
    -- null = apagado para esta cuenta.
    'first', case when public.feature_on('referral_first', uid) then
               (select (public.referral_config() -> 'first') || jsonb_build_object('granted_at',
                  (select r.granted_at from public.referral_rewards r
                   where r.user_id = uid and r.milestone = (public.referral_config() -> 'first' ->> 'at')::int)))
             end,
    'milestones', (select jsonb_agg(jsonb_build_object(
                      'at', (m ->> 'at')::int,
                      'polys', (m ->> 'polys')::int,
                      'plus_days', (m ->> 'plus_days')::int,
                      'badge', m ->> 'badge',
                      'items', m -> 'items',
                      'granted_at', r.granted_at) order by (m ->> 'at')::int)
                   from jsonb_array_elements(public.referral_config() -> 'milestones') m
                   left join public.referral_rewards r
                     on r.user_id = uid and r.milestone = (m ->> 'at')::int),
    'invites', (select coalesce(jsonb_agg(jsonb_build_object(
                   'username', p.username,
                   'status', a.status,
                   'joined_at', a.created_at,
                   'qualified_at', a.qualified_at,
                   'missing', case when a.status = 'pending' then
                     public.referral_missing_step(public.referral_invitee_state(a.invitee_id)) end)
                   order by a.created_at desc), '[]'::jsonb)
                from (select * from public.referral_attributions
                      where referrer_id = uid order by created_at desc limit 50) a
                join public.profiles p on p.id = a.invitee_id));
end;
$$;
