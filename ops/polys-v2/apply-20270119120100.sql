-- Aplicación en producción de 20270119120100_polys_economy_metrics (guardia + migración + historial).
-- GENERADO por ops/polys-v2/build.mjs: no editar a mano. Requiere 20270119120000 aplicada.
begin;
do $guard$ begin
  if not exists (select 1 from supabase_migrations.schema_migrations where version = '20270119120000')
     or to_regprocedure('public.poly_daily_config()') is null then
    raise exception 'guardia: primero hay que aplicar 20270119120000';
  end if;
  if to_regprocedure('admin.assert_superadmin(text, jsonb)') is null
     or to_regprocedure('admin.filtered_users(jsonb, boolean)') is null then
    raise exception 'guardia: falta el panel Superadmin';
  end if;
  if to_regprocedure('public.admin_economy(date, date, jsonb)') is not null then
    raise exception 'guardia: admin_economy ya existe';
  end if;
  if exists (select 1 from supabase_migrations.schema_migrations where version = '20270119120100') then
    raise exception 'guardia: versión 20270119120100 ya registrada';
  end if;
end $guard$;

-- =====================================================================
-- Métricas de la economía de Polys v2 para el panel Superadmin (docs/POLYS_ECONOMY_V2_DESIGN.md §9).
--
-- ESTADO: PREPARADA, NO APLICADA. Requiere 20270119120000_polys_economy_v2 (pending) y el panel
-- Superadmin (20270101120000 + 20270102120000).
--
-- public.admin_economy(p_from, p_to, p_filters): sólo lectura, misma guardia y auditoría que el resto
-- de public.admin_* (admin.assert_superadmin), mismos filtros (admin.filtered_users: sin cuentas
-- internas).
--
-- «Día económico» = poly_transactions.day (el día local del usuario con el que se acreditó: el mismo
-- que ve en la app). Un usuario está activo en la economía un día si tiene alguna fila con presupuesto
-- ese día (también las de 0: lección, repaso o Ranked válida que no entró en el tope). Lo que está
-- fuera de los presupuestos (cofre, hitos, gastos) no tiene día económico: se agrupa por su fecha en
-- admin.tz(), como el resto del panel.
--
-- Rollback: drop function if exists public.admin_economy(date, date, jsonb);
--
-- Al pasar a supabase/migrations/: en adminPanel.test.mjs, dejar sin condición la línea de
-- admin_economy en rpcs() (hoy sólo entra con POLYGO_TEST_EXTRA_PENDING).
-- =====================================================================

create or replace function public.admin_economy(p_from date, p_to date, p_filters jsonb default '{}'::jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform admin.assert_superadmin('economy', jsonb_build_object('from', p_from, 'to', p_to, 'filters', p_filters));
  perform admin.check_range(p_from, p_to);
  return (
    with u as (select f.user_id from admin.filtered_users(coalesce(p_filters, '{}')) f),
    caps as (select public.poly_daily_config() -> 'caps' as c),
    -- Movimientos con presupuesto del período (día económico).
    b as (
      select t.user_id, t.day, t.bucket, t.reason, t.ref, t.amount, t.requested
      from public.poly_transactions t
      where t.bucket is not null and t.day between p_from and p_to
        and t.user_id in (select u.user_id from u)
    ),
    -- Un registro por usuario y día económico.
    ud as (
      select b.user_id, b.day,
        coalesce(sum(b.amount) filter (where b.bucket = 'lessons'), 0)::int as lessons,
        coalesce(sum(b.amount) filter (where b.bucket = 'ranked'), 0)::int as ranked,
        coalesce(sum(b.amount) filter (where b.bucket = 'missions'), 0)::int as missions,
        bool_or(b.reason in ('lesson', 'review')) as learned,
        bool_or(b.reason = 'ranked_match') as played,
        bool_or(b.reason = 'mission' and b.ref like '%:combo:%' and b.amount > 0) as combo_done,
        coalesce(sum(b.requested - b.amount), 0)::int as clipped
      from b group by b.user_id, b.day
    ),
    udp as (
      select ud.*, ud.lessons + ud.ranked + ud.missions as total,
        case when ud.learned and ud.played then 'both'
             when ud.learned then 'lessons_only'
             when ud.played then 'ranked_only'
             else 'missions_only' end as profile
      from ud
    ),
    -- Todos los movimientos del período por fecha (admin.tz()): para fuentes y gastos.
    allm as (
      select t.user_id, admin.local_day(t.created_at) as d, t.reason, t.amount, t.bucket
      from public.poly_transactions t
      where t.created_at >= admin.ts(p_from) and t.created_at < admin.ts(p_to + 1)
        and t.user_id in (select u.user_id from u)
    ),
    days as (select g::date as d from generate_series(p_from, p_to, interval '1 day') g)
    select jsonb_build_object(
      'active', public.poly_v2_active(),
      'v2_from', public.poly_v2_from(),
      'caps', (select c from caps),
      -- Totales del período (días económicos).
      'summary', (
        select jsonb_build_object(
          'user_days', count(*),
          'users', count(distinct udp.user_id),
          'avg_per_user_day', round(avg(udp.total), 1),
          'median_per_user_day', percentile_cont(0.5) within group (order by udp.total),
          'pct_cap', jsonb_build_object(
            'lessons', admin.pct(count(*) filter (where udp.lessons >= ((select c from caps) ->> 'lessons')::int), count(*)),
            'ranked', admin.pct(count(*) filter (where udp.ranked >= ((select c from caps) ->> 'ranked')::int), count(*)),
            'missions', admin.pct(count(*) filter (where udp.missions >= ((select c from caps) ->> 'missions')::int), count(*)),
            'total', admin.pct(count(*) filter (where udp.total >= ((select c from caps) ->> 'total')::int), count(*))),
          'pct_both_modes', admin.pct(count(*) filter (where udp.profile = 'both'), count(*)),
          'pct_combo_done', admin.pct(count(*) filter (where udp.combo_done), count(*)),
          'clipped_polys', coalesce(sum(udp.clipped), 0))
        from udp),
      -- Los tres perfiles del diseño (y quien sólo cumplió misiones, p. ej. con minutos).
      'profiles', (
        select coalesce(jsonb_agg(jsonb_build_object(
            'profile', x.profile, 'user_days', x.n, 'avg_total', x.avg_total,
            'avg_lessons', x.avg_l, 'avg_ranked', x.avg_r, 'avg_missions', x.avg_m)
            order by x.profile), '[]'::jsonb)
        from (
          select udp.profile, count(*) as n, round(avg(udp.total), 1) as avg_total,
            round(avg(udp.lessons), 1) as avg_l, round(avg(udp.ranked), 1) as avg_r,
            round(avg(udp.missions), 1) as avg_m
          from udp group by udp.profile
        ) x),
      -- Serie diaria: con presupuesto (día económico) y fuera de presupuesto / gastos (admin.tz()).
      'daily', (
        select coalesce(jsonb_agg(jsonb_build_object(
            'day', days.d,
            'users', coalesce(e.users, 0),
            'avg_per_user', e.avg_total,
            'lessons', coalesce(e.lessons, 0), 'ranked', coalesce(e.ranked, 0),
            'missions', coalesce(e.missions, 0),
            'outside_budgets', coalesce(o.outside, 0),
            'spent', coalesce(o.spent, 0)) order by days.d), '[]'::jsonb)
        from days
        left join (
          select udp.day, count(*) as users, round(avg(udp.total), 1) as avg_total,
            sum(udp.lessons) as lessons, sum(udp.ranked) as ranked, sum(udp.missions) as missions
          from udp group by udp.day
        ) e on e.day = days.d
        left join (
          select allm.d,
            sum(allm.amount) filter (where allm.amount > 0 and allm.bucket is null) as outside,
            -sum(allm.amount) filter (where allm.amount < 0) as spent
          from allm group by allm.d
        ) o on o.d = days.d),
      -- Generado vs. gastado en el período, y por motivo.
      'flow', (
        select jsonb_build_object(
          'generated', coalesce(sum(allm.amount) filter (where allm.amount > 0), 0),
          'generated_budgets', coalesce(sum(allm.amount) filter (where allm.amount > 0 and allm.bucket is not null), 0),
          'generated_outside', coalesce(sum(allm.amount) filter (where allm.amount > 0 and allm.bucket is null), 0),
          'spent', coalesce(-sum(allm.amount) filter (where allm.amount < 0), 0),
          'spent_over_generated', case
            when coalesce(sum(allm.amount) filter (where allm.amount > 0), 0) = 0 then null
            else round(coalesce(-sum(allm.amount) filter (where allm.amount < 0), 0)::numeric
                       / sum(allm.amount) filter (where allm.amount > 0), 2) end,
          'by_reason', (
            select coalesce(jsonb_agg(jsonb_build_object('reason', r.reason, 'polys', r.polys, 'rows', r.n)
                order by abs(r.polys) desc), '[]'::jsonb)
            from (select a.reason, sum(a.amount)::int as polys, count(*) as n from allm a group by a.reason) r))
        from allm),
      -- Saldo de las billeteras hoy y su evolución (mediana y promedio al cierre de cada día).
      'balance', jsonb_build_object(
        'now', (
          select jsonb_build_object(
            'wallets', count(*),
            'mean', round(avg(w.balance), 1),
            'median', percentile_cont(0.5) within group (order by w.balance),
            'p90', percentile_cont(0.9) within group (order by w.balance),
            'p99', percentile_cont(0.99) within group (order by w.balance))
          from public.poly_wallets w where w.user_id in (select u.user_id from u)),
        'series', (
          select coalesce(jsonb_agg(jsonb_build_object('day', s.d, 'median', s.median, 'mean', s.mean)
              order by s.d), '[]'::jsonb)
          from (
            select days.d,
              percentile_cont(0.5) within group (order by bal.v) as median,
              round(avg(bal.v), 1) as mean
            from days
            cross join lateral (
              select t.user_id, sum(t.amount) as v
              from public.poly_transactions t
              where t.created_at < admin.ts(days.d + 1) and t.user_id in (select u.user_id from u)
              group by t.user_id
            ) bal
            group by days.d
          ) s)),
      -- Polys por minuto de cada modo (para ver si Ranked rinde mucho más que lecciones).
      'per_minute', (
        select jsonb_build_object(
          'lessons', case when lm.minutes > 0 then round(lp.polys / lm.minutes, 2) end,
          'ranked', case when rm.minutes > 0 then round(rp.polys / rm.minutes, 2) end,
          'lesson_minutes', round(lm.minutes, 1),
          'ranked_minutes', round(rm.minutes, 1))
        from
          (select coalesce(sum(b.amount), 0)::numeric as polys from b where b.bucket = 'lessons') lp,
          (select coalesce(sum(b.amount), 0)::numeric as polys from b where b.bucket = 'ranked') rp,
          (select coalesce(sum(s.duration_seconds), 0) / 60.0 as minutes
           from public.learning_sessions s
           where s.user_id in (select u.user_id from u) and s.local_date between p_from and p_to
             and s.completed_at >= coalesce(public.poly_v2_from(), 'infinity'::timestamptz)) lm,
          (select coalesce(sum(extract(epoch from (bt.ended_at - coalesce(bt.started_at, bt.created_at)))), 0) / 60.0 as minutes
           from public.battles bt
           join public.battle_players bp on bp.battle_id = bt.id
           where bp.user_id in (select u.user_id from u) and bt.is_ranked and bt.ended_at is not null
             and bt.ended_at >= greatest(admin.ts(p_from), coalesce(public.poly_v2_from(), 'infinity'::timestamptz))
             and bt.ended_at < admin.ts(p_to + 1)) rm),
      'notes', jsonb_build_object(
        'day', 'Con presupuesto: día local del usuario (el que ve en la app). Fuera de presupuesto y gastos: fecha en America/Argentina/Buenos_Aires.',
        'both_modes', 'Ambos modos = lección o repaso y una partida Ranked válida el mismo día económico.',
        'clipped', 'Polys que correspondían pero no entraron por los topes (requested − amount).',
        'balance_series', 'Saldo reconstruido sumando el registro hasta el cierre de cada día.')
    )
  );
end;
$$;

revoke all on function public.admin_economy(date, date, jsonb) from public, anon;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    revoke all on function public.admin_economy(date, date, jsonb) from service_role;
  end if;
end $$;
grant execute on function public.admin_economy(date, date, jsonb) to authenticated;

insert into supabase_migrations.schema_migrations (version, name) values ('20270119120100', 'polys_economy_metrics');
commit;
