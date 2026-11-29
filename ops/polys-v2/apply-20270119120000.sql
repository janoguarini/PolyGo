-- Aplicación en producción de 20270119120000_polys_economy_v2 (guardia + migración + historial).
-- GENERADO por ops/polys-v2/build.mjs: no editar a mano. Ver ops/polys-v2/README.md.
-- Deja la economía v2 APAGADA (poly_economy_settings.v2_from = null): nadie nota el cambio.
begin;
do $guard$ begin
  if md5(pg_get_functiondef('public.poly_credit(uuid, integer, text, text)'::regprocedure)) not in ('e7fdfe09281bd81d22204842f596120f') then
    raise exception 'guardia: public.poly_credit(uuid, integer, text, text) cambió (no es la del repo ni la verificada): revisar antes de aplicar';
  end if;
  if md5(pg_get_functiondef('public.sync_polys(text)'::regprocedure)) not in ('7803f16b3f2cebd4716fdc16e4b391fd', '4ed2dee19dd5202d2519d8187860ad1d') then
    raise exception 'guardia: public.sync_polys(text) cambió (no es la del repo ni la verificada): revisar antes de aplicar';
  end if;
  if md5(pg_get_functiondef('public.get_daily_missions(text)'::regprocedure)) not in ('1ebb6ccedd459221be478cf61d9996bf') then
    raise exception 'guardia: public.get_daily_missions(text) cambió (no es la del repo ni la verificada): revisar antes de aplicar';
  end if;
  if md5(pg_get_functiondef('public.claim_mission_reward(text)'::regprocedure)) not in ('8df5fba40063f1d9b10c2202edf6f97c') then
    raise exception 'guardia: public.claim_mission_reward(text) cambió (no es la del repo ni la verificada): revisar antes de aplicar';
  end if;
  if md5(pg_get_functiondef('public.get_friend_daily_missions(text)'::regprocedure)) not in ('cb8988a637469f024275d591549009e4') then
    raise exception 'guardia: public.get_friend_daily_missions(text) cambió (no es la del repo ni la verificada): revisar antes de aplicar';
  end if;
  if md5(pg_get_functiondef('public.claim_friend_daily_mission(text, text)'::regprocedure)) not in ('0d2685d3ef53a59db09d89a780f5d1a7') then
    raise exception 'guardia: public.claim_friend_daily_mission(text, text) cambió (no es la del repo ni la verificada): revisar antes de aplicar';
  end if;
  if to_regclass('public.poly_economy_settings') is not null or to_regclass('public.poly_daily_earnings') is not null then
    raise exception 'guardia: la v2 ya está (al menos en parte) aplicada';
  end if;
  if exists (select 1 from information_schema.columns
             where table_schema = 'public' and table_name = 'poly_transactions' and column_name in ('bucket', 'day', 'requested')) then
    raise exception 'guardia: poly_transactions ya tiene columnas de la v2';
  end if;
  if (select count(*) from regexp_matches(pg_get_constraintdef((select oid from pg_constraint where conname = 'poly_transactions_reason_check')), '''[a-z_]+''::text', 'g')) <> 19
     and (select cardinality(string_to_array((regexp_match(pg_get_constraintdef((select oid from pg_constraint where conname = 'poly_transactions_reason_check')), '\{([a-z_,]+)\}'))[1], ','))) <> 19 then
    raise exception 'guardia: el check de motivos de Polys no tiene los 19 motivos esperados';
  end if;
  if exists (select 1 from supabase_migrations.schema_migrations where version = '20270119120000') then
    raise exception 'guardia: versión 20270119120000 ya registrada';
  end if;
  if to_regprocedure('public.friend_challenge_progress(uuid, text, timestamptz)') is null
     or to_regprocedure('public.local_day_start(text)') is null
     or to_regprocedure('public.safe_time_zone(text)') is null then
    raise exception 'guardia: falta una función de la que depende la v2';
  end if;
end $guard$;

-- =====================================================================
-- Polys v2: economía diaria 50 / 50 / 50 (docs/POLYS_ECONOMY_V2_DESIGN.md).
--
-- ESTADO: PREPARADA, NO APLICADA. Vive en supabase/pending/ para que nada la aplique sola.
-- Valores: shared/polysDaily.ts (poly_daily_config() los replica; supabase/tests/polysV2.test.mjs
-- compara ambos lados).
--
-- Apagada por defecto: aplicar esta migración NO cambia nada para nadie. Todo se comporta como hoy
-- (v1) hasta que se cargue la fecha de activación:
--   update public.poly_economy_settings set v2_from = '<instante>' , updated_at = now();
-- Apagar de nuevo (rollback inmediato, sin DDL):
--   update public.poly_economy_settings set v2_from = null, updated_at = now();
--
-- Con v2 encendida:
--   * Tres presupuestos por día: lecciones 50, Ranked 50, misiones 50; total 150. Cada ganancia de
--     esas fuentes pasa por poly_award(), que bloquea el contador del día y recorta lo que no entra.
--     Los CHECK de poly_daily_earnings hacen imposible pasarse aunque hubiera un error de código.
--   * Lecciones: 10 por lección nueva (primera vez), 5 por repaso (máx. 2/día). Repetir no paga.
--   * Ranked: 5 por partida válida + 1 si ganaste. Válida = ranked, terminada, no abandonaste,
--     ≥ 3 respuestas propias, ≥ 20 s, máx. 3 pagas por día contra el mismo rival humano.
--   * Misiones: aprender 10, competir 10, combinada 30; rotan por día (md5 de usuario y fecha); la
--     combinada domina a las otras (progreso compartido, nunca hay que repetir nada).
--   * Fuera de los presupuestos (no se muestra como tal en la app): cofre del día (sin cambios) y los
--     hitos únicos (unidad, rango, racha, logros, compartir, invitaciones, bienvenida).
--   * Dejan de acreditarse: misión v1 (5), lección 3★ (2), victoria ranked v1 (3), Polys de las
--     misiones de Amigos (siguen como progreso social, con 0). El bonus semanal da 1 protector.
--   * Lo anterior a la activación no paga con las reglas nuevas (sin premios retroactivos).
--
-- No toca: ELO, settle_battle, servidor de partidas, submit_learning_session, energía, XP, tienda,
-- saldos. Sin DROP.
--
-- Rollback: supabase/rollback/20270119120000_polys_economy_v2.down.sql
--
-- Al pasar a supabase/migrations/: shareRewards.test.mjs cuenta 19 motivos en el check; con esta
-- migración son 22 (lesson, review, ranked_match). Actualizar esas dos aserciones en el mismo cambio.
-- =====================================================================

-- ---------- interruptor ----------
create table public.poly_economy_settings (
  id boolean primary key default true check (id),
  -- null = v2 apagada. Desde este instante rigen las reglas nuevas.
  v2_from timestamptz,
  updated_at timestamptz not null default now()
);
insert into public.poly_economy_settings (id, v2_from) values (true, null);
alter table public.poly_economy_settings enable row level security;
revoke all on public.poly_economy_settings from anon, authenticated;

create or replace function public.poly_v2_from()
returns timestamptz
language sql
stable
security definer
set search_path = ''
as $$
  select s.v2_from from public.poly_economy_settings s where s.id;
$$;

create or replace function public.poly_v2_active()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(now() >= public.poly_v2_from(), false);
$$;

-- ---------- configuración (espejo de shared/polysDaily.ts) ----------
create or replace function public.poly_daily_config()
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'caps', jsonb_build_object('lessons', 50, 'ranked', 50, 'missions', 50, 'total', 150),
    'lessons', jsonb_build_object('newLesson', 10, 'review', 5, 'reviewsPerDay', 2),
    'ranked', jsonb_build_object('match', 5, 'winBonus', 1, 'minAnswers', 3, 'minSeconds', 20,
      'maxPerOpponentPerDay', 3),
    'lookbackDays', 7,
    'missions', jsonb_build_object(
      'rewards', jsonb_build_object('learn', 10, 'compete', 10, 'combo', 30),
      'learn', jsonb_build_array(
        jsonb_build_object('id', 'lessons_2', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'lessons', 'target', 2))),
        jsonb_build_object('id', 'lessons_3', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'lessons', 'target', 3))),
        jsonb_build_object('id', 'perfect_1', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'perfect', 'target', 1))),
        jsonb_build_object('id', 'review_1', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'review', 'target', 1))),
        jsonb_build_object('id', 'minutes_10', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'minutes', 'target', 10)))),
      'compete', jsonb_build_array(
        jsonb_build_object('id', 'ranked_2', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'ranked_play', 'target', 2))),
        jsonb_build_object('id', 'ranked_3', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'ranked_play', 'target', 3))),
        jsonb_build_object('id', 'ranked_win_1', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'ranked_win', 'target', 1)))),
      'combo', jsonb_build_array(
        jsonb_build_object('id', 'combo_2_2', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'lessons', 'target', 2),
          jsonb_build_object('metric', 'ranked_play', 'target', 2))),
        jsonb_build_object('id', 'combo_3_3', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'lessons', 'target', 3),
          jsonb_build_object('metric', 'ranked_play', 'target', 3))),
        jsonb_build_object('id', 'combo_2_3', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'lessons', 'target', 2),
          jsonb_build_object('metric', 'ranked_play', 'target', 3))),
        jsonb_build_object('id', 'combo_3_2', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'lessons', 'target', 3),
          jsonb_build_object('metric', 'ranked_play', 'target', 2))),
        jsonb_build_object('id', 'combo_perfect_2', 'goals', jsonb_build_array(
          jsonb_build_object('metric', 'perfect', 'target', 1),
          jsonb_build_object('metric', 'ranked_play', 'target', 2))))));
$$;

-- ---------- nuevos motivos (sin perder los que ya existan, como 20261231160000_share_rewards) ----------
do $migration$
declare
  v_def text;
  v_vals text[];
  v_new text[] := array['lesson', 'review', 'ranked_match'];
begin
  select pg_get_constraintdef(c.oid) into v_def
  from pg_constraint c
  where c.conname = 'poly_transactions_reason_check'
    and c.conrelid = 'public.poly_transactions'::regclass;
  if v_def is null then
    raise exception 'poly_transactions_reason_check no existe';
  end if;
  select array_agg(m[1] order by m[1]) into v_vals
  from regexp_matches(v_def, '''([a-z_]+)''::text', 'g') m;
  if v_vals is null then
    v_vals := string_to_array((regexp_match(v_def, '\{([a-z_,]+)\}'))[1], ',');
  end if;
  if v_vals is null or cardinality(v_vals) < 10 or not ('share' = any (v_vals)) then
    raise exception 'poly_transactions_reason_check: motivos inesperados (%)', v_def;
  end if;
  select array_agg(x) into v_new from unnest(v_new) x where not (x = any (v_vals));
  if v_new is null then
    return;
  end if;
  alter table public.poly_transactions drop constraint poly_transactions_reason_check;
  execute format(
    'alter table public.poly_transactions add constraint poly_transactions_reason_check check (reason = any (%L::text[]))',
    v_vals || v_new);
end;
$migration$;

-- ---------- registro: presupuesto y día de cada ganancia ----------
-- null = fuera de los presupuestos (hitos, cofre, gastos, todo lo anterior a v2).
alter table public.poly_transactions
  add column bucket text,
  add column day date,
  -- Lo que correspondía antes de recortar por el tope.
  add column requested integer;
alter table public.poly_transactions
  add constraint poly_transactions_bucket_check
    check (bucket is null or bucket in ('lessons', 'ranked', 'missions')),
  add constraint poly_transactions_bucket_day_check check ((bucket is null) = (day is null)),
  add constraint poly_transactions_requested_check
    check (requested is null or (bucket is not null and requested >= 0 and amount between 0 and requested));
create index poly_transactions_user_day_idx
  on public.poly_transactions (user_id, day, reason) where bucket is not null;

-- Contador del día: los CHECK son la última barrera (una transacción que se pase falla entera).
create table public.poly_daily_earnings (
  user_id uuid not null references public.profiles (id) on delete cascade,
  day date not null,
  lessons integer not null default 0 check (lessons between 0 and 50),
  ranked integer not null default 0 check (ranked between 0 and 50),
  missions integer not null default 0 check (missions between 0 and 50),
  updated_at timestamptz not null default now(),
  check (lessons + ranked + missions <= 150),
  primary key (user_id, day)
);
alter table public.poly_daily_earnings enable row level security;
revoke all on public.poly_daily_earnings from anon, authenticated;
grant select on public.poly_daily_earnings to authenticated;
create policy "daily earnings readable by owner" on public.poly_daily_earnings
  for select to authenticated using (user_id = (select auth.uid()));

-- ---------- acreditar ----------
/** Igual que siempre, pero los motivos con presupuesto sólo entran por poly_award. */
create or replace function public.poly_credit(p_user uuid, p_amount integer, p_reason text, p_ref text)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_reason in ('lesson', 'review', 'ranked_match')
     or (p_reason = 'mission' and public.poly_v2_active()) then
    raise exception 'budgeted_reason' using errcode = '22023';
  end if;
  insert into public.poly_transactions (user_id, amount, reason, ref)
  values (p_user, p_amount, p_reason, p_ref)
  on conflict (user_id, reason, ref) do nothing;
  if not found then
    return 0;
  end if;
  insert into public.poly_wallets as w (user_id, balance) values (p_user, p_amount)
  on conflict (user_id) do update set balance = w.balance + excluded.balance, updated_at = now();
  return p_amount;
end;
$$;

/**
 * Acredita una ganancia con presupuesto, una vez por (reason, ref): lo que entra en el presupuesto
 * de la fuente y en el total del día. Lo que no entra queda registrado con amount 0 (contado: no se
 * paga otro día). Devuelve lo acreditado.
 */
create or replace function public.poly_award(
  p_user uuid, p_bucket text, p_amount integer, p_reason text, p_ref text, p_day date
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  caps jsonb := public.poly_daily_config() -> 'caps';
  d public.poly_daily_earnings;
  used integer;
  granted integer;
begin
  if p_bucket is null or p_bucket not in ('lessons', 'ranked', 'missions')
     or p_amount is null or p_amount < 0 or p_day is null or p_ref is null then
    raise exception 'invalid_award' using errcode = '22023';
  end if;
  if exists (select 1 from public.poly_transactions t
             where t.user_id = p_user and t.reason = p_reason and t.ref = p_ref) then
    return 0;
  end if;
  insert into public.poly_daily_earnings (user_id, day) values (p_user, p_day) on conflict do nothing;
  -- Serializa todas las acreditaciones del usuario en ese día.
  select * into d from public.poly_daily_earnings where user_id = p_user and day = p_day for update;
  used := case p_bucket when 'lessons' then d.lessons when 'ranked' then d.ranked else d.missions end;
  granted := greatest(0, least(p_amount, (caps ->> p_bucket)::int - used,
    (caps ->> 'total')::int - (d.lessons + d.ranked + d.missions)));

  insert into public.poly_transactions (user_id, amount, reason, ref, bucket, day, requested)
  values (p_user, granted, p_reason, p_ref, p_bucket, p_day, p_amount)
  on conflict (user_id, reason, ref) do nothing;
  if not found then
    return 0;
  end if;
  if granted > 0 then
    update public.poly_daily_earnings set
      lessons = lessons + case when p_bucket = 'lessons' then granted else 0 end,
      ranked = ranked + case when p_bucket = 'ranked' then granted else 0 end,
      missions = missions + case when p_bucket = 'missions' then granted else 0 end,
      updated_at = now()
    where user_id = p_user and day = p_day;
    insert into public.poly_wallets as w (user_id, balance) values (p_user, granted)
    on conflict (user_id) do update set balance = w.balance + excluded.balance, updated_at = now();
  end if;
  return granted;
end;
$$;

-- ---------- Ranked: partidas válidas ----------
/**
 * Partidas ranked válidas para Polys terminadas desde p_from, con su día en p_tz. Sólo lee lo que
 * escribió el servidor de partidas. Contra el mismo rival humano, sólo las primeras N del día.
 */
create or replace function public.poly_ranked_valid(p_user uuid, p_from timestamptz, p_tz text)
returns table (battle_id uuid, ended_at timestamptz, won boolean, day date)
language sql
stable
security definer
set search_path = ''
as $$
  with cfg as (select public.poly_daily_config() -> 'ranked' as r),
  base as (
    select b.id, b.ended_at, bp.result = 'win' as won,
      (b.ended_at at time zone p_tz)::date as day,
      opp.user_id as opponent
    from public.battle_players bp
    join public.battles b on b.id = bp.battle_id
    left join public.battle_players opp on opp.battle_id = b.id and opp.slot <> bp.slot
    cross join cfg
    where bp.user_id = p_user
      and b.is_ranked
      and b.status in ('completed', 'forfeited')
      and b.ended_at is not null and b.ended_at >= p_from
      and bp.result is not null
      and not bp.forfeited
      and bp.total_answers >= (cfg.r ->> 'minAnswers')::int
      and b.ended_at - coalesce(b.started_at, b.created_at)
          >= make_interval(secs => (cfg.r ->> 'minSeconds')::int)
  )
  select x.id, x.ended_at, x.won, x.day
  from (
    select base.*,
      row_number() over (partition by base.day, base.opponent order by base.ended_at, base.id) as n
    from base
  ) x
  cross join cfg
  where x.opponent is null or x.n <= (cfg.r ->> 'maxPerOpponentPerDay')::int;
$$;

-- ---------- misiones ----------
/** ¿La combinada pide al menos lo mismo en cada métrica que comparte con la otra misión? */
create or replace function public.poly_combo_dominates(p_combo jsonb, p_other jsonb)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select not exists (
    select 1
    from jsonb_array_elements(p_other -> 'goals') g
    join jsonb_array_elements(p_combo -> 'goals') c on c ->> 'metric' = g ->> 'metric'
    where (c ->> 'target')::int < (g ->> 'target')::int);
$$;

/** Las 3 misiones del día: [{id, slot, reward, goals: [{metric, target}]}]. Determinista. */
create or replace function public.poly_daily_missions_for(p_user uuid, p_day date)
returns jsonb
language plpgsql
immutable
set search_path = ''
as $$
declare
  cfg jsonb := public.poly_daily_config() -> 'missions';
  b bytea := decode(md5('polys-v2:' || p_user::text || ':' || p_day::text), 'hex');
  learn jsonb;
  compete jsonb;
  combos jsonb;
  combo jsonb;
begin
  learn := (cfg -> 'learn') -> (get_byte(b, 0) % jsonb_array_length(cfg -> 'learn'));
  compete := (cfg -> 'compete') -> (get_byte(b, 1) % jsonb_array_length(cfg -> 'compete'));
  select jsonb_agg(c order by ord) into combos
  from jsonb_array_elements(cfg -> 'combo') with ordinality as e (c, ord)
  where public.poly_combo_dominates(c, learn) and public.poly_combo_dominates(c, compete);
  combo := combos -> (get_byte(b, 2) % jsonb_array_length(combos));
  return jsonb_build_array(
    jsonb_build_object('id', learn ->> 'id', 'slot', 'learn',
      'reward', (cfg -> 'rewards' ->> 'learn')::int, 'goals', learn -> 'goals'),
    jsonb_build_object('id', compete ->> 'id', 'slot', 'compete',
      'reward', (cfg -> 'rewards' ->> 'compete')::int, 'goals', compete -> 'goals'),
    jsonb_build_object('id', combo ->> 'id', 'slot', 'combo',
      'reward', (cfg -> 'rewards' ->> 'combo')::int, 'goals', combo -> 'goals'));
end;
$$;

/** Valor de una métrica de misión en el día local p_day. Cuentan también las lecciones repetidas. */
create or replace function public.poly_mission_metric(p_user uuid, p_metric text, p_day date, p_tz text)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select case p_metric
    when 'lessons' then (select count(*)::int from public.learning_sessions
                         where user_id = p_user and kind = 'lesson' and local_date = p_day)
    when 'perfect' then (select count(*)::int from public.learning_sessions
                         where user_id = p_user and kind = 'lesson' and local_date = p_day
                           and first_try_correct = first_try_total)
    when 'review' then (select count(*)::int from public.learning_sessions
                        where user_id = p_user and kind = 'review' and local_date = p_day)
    when 'minutes' then (select coalesce(sum(seconds_spent), 0)::int / 60 from public.user_daily_activity
                         where user_id = p_user and activity_date = p_day)
    when 'ranked_play' then (select count(*)::int
                             from public.poly_ranked_valid(p_user, (p_day::timestamp at time zone p_tz), p_tz) v
                             where v.day = p_day)
    when 'ranked_win' then (select count(*)::int
                            from public.poly_ranked_valid(p_user, (p_day::timestamp at time zone p_tz), p_tz) v
                            where v.day = p_day and v.won)
    else 0 end;
$$;

/**
 * Misiones del día con progreso: [{id, slot, reward, goals: [{metric, target, progress}], target,
 * progress, done}]. target/progress agregados (suma de metas) para listas simples.
 */
create or replace function public.poly_missions_state(p_user uuid, p_day date, p_tz text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(jsonb_agg(m || jsonb_build_object(
      'goals', g.goals, 'target', g.target, 'progress', g.progress, 'done', g.done) order by ord),
    '[]'::jsonb)
  from jsonb_array_elements(public.poly_daily_missions_for(p_user, p_day)) with ordinality as e (m, ord)
  cross join lateral (
    select jsonb_agg(goal || jsonb_build_object('progress', least(z.v, z.t)) order by gord) as goals,
      sum(z.t)::int as target,
      sum(least(z.v, z.t))::int as progress,
      bool_and(z.v >= z.t) as done
    from jsonb_array_elements(m -> 'goals') with ordinality as ge (goal, gord)
    cross join lateral (
      select (goal ->> 'target')::int as t,
        public.poly_mission_metric(p_user, goal ->> 'metric', p_day, p_tz) as v
    ) z
  ) g;
$$;

-- ---------- ganancias con presupuesto (lecciones y Ranked) ----------
/** Candidatas desde la activación (y dentro de lookbackDays): (reason, ref, amount, bucket, day, at). */
create or replace function public.poly_earnings_v2(p_user uuid, p_tz text)
returns table (reason text, ref text, amount integer, bucket text, day date, at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  with cfg as (select public.poly_daily_config() as c),
  since as (
    select greatest(public.poly_v2_from(),
      now() - make_interval(days => (cfg.c ->> 'lookbackDays')::int)) as t
    from cfg
  )
  -- lección nueva: la primera sesión de esa lección (repetir no paga)
  select 'lesson', s.lesson_id, (cfg.c -> 'lessons' ->> 'newLesson')::int, 'lessons', s.local_date,
    s.completed_at
  from public.learning_sessions s, cfg, since
  where s.user_id = p_user and s.kind = 'lesson' and s.completed_at >= since.t
    and not exists (
      select 1 from public.learning_sessions o
      where o.user_id = p_user and o.kind = 'lesson' and o.lesson_id = s.lesson_id
        and (o.completed_at, o.id) < (s.completed_at, s.id))
  union all
  -- repaso (el tope de repasos por día lo aplica sync_polys)
  select 'review', s.id::text, (cfg.c -> 'lessons' ->> 'review')::int, 'lessons', s.local_date,
    s.completed_at
  from public.learning_sessions s, cfg, since
  where s.user_id = p_user and s.kind = 'review' and s.completed_at >= since.t
  union all
  -- partida ranked válida (+ bonus si ganaste). La ventana arranca 2 días antes para que el tope por
  -- rival vea el día completo.
  select 'ranked_match', v.battle_id::text,
    (cfg.c -> 'ranked' ->> 'match')::int
      + case when v.won then (cfg.c -> 'ranked' ->> 'winBonus')::int else 0 end,
    'ranked', v.day, v.ended_at
  from cfg, since,
    lateral public.poly_ranked_valid(p_user, since.t - interval '2 days', p_tz) v
  where v.ended_at >= since.t;
$$;

/** {day, resets_at, lessons, ranked, missions: {earned, cap}, total: {earned, cap}}. */
create or replace function public.poly_daily_view(p_user uuid, p_day date, p_tz text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with caps as (select public.poly_daily_config() -> 'caps' as c),
  d as (
    select coalesce(max(e.lessons), 0) as lessons, coalesce(max(e.ranked), 0) as ranked,
      coalesce(max(e.missions), 0) as missions
    from public.poly_daily_earnings e where e.user_id = p_user and e.day = p_day
  )
  select jsonb_build_object(
    'day', p_day,
    'resets_at', floor(extract(epoch from ((p_day + 1)::timestamp at time zone p_tz)) * 1000)::bigint,
    'lessons', jsonb_build_object('earned', d.lessons, 'cap', (caps.c ->> 'lessons')::int),
    'ranked', jsonb_build_object('earned', d.ranked, 'cap', (caps.c ->> 'ranked')::int),
    'missions', jsonb_build_object('earned', d.missions, 'cap', (caps.c ->> 'missions')::int),
    'total', jsonb_build_object('earned', d.lessons + d.ranked + d.missions,
      'cap', (caps.c ->> 'total')::int))
  from d, caps;
$$;

-- ---------- sincronizar ----------
/**
 * v1 (apagada): exactamente como antes. v2: hitos como siempre; lecciones, Ranked y misiones con
 * presupuesto. Devuelve {balance, granted: [{reason, ref, amount}]} y, con v2, daily.
 */
create or replace function public.sync_polys(p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  tz text := public.safe_time_zone(p_time_zone);
  today date := (now() at time zone public.safe_time_zone(p_time_zone))::date;
  v2 boolean := public.poly_v2_active();
  milestones text[] := array['unit', 'rank', 'streak', 'achievement'];
  per_day integer := (public.poly_daily_config() -> 'lessons' ->> 'reviewsPerDay')::int;
  ready boolean;
  e record;
  m jsonb;
  amt integer;
  got integer;
  granted jsonb := '[]'::jsonb;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  insert into public.poly_wallets (user_id) values (uid) on conflict do nothing;
  -- El bloqueo serializa sincronizaciones simultáneas del mismo usuario.
  select initialized into ready from public.poly_wallets where user_id = uid for update;

  if not v2 then
    if not ready then
      insert into public.poly_transactions (user_id, amount, reason, ref)
      select uid, 0, x.reason, x.ref from public.poly_earnings(uid, tz) x
      on conflict do nothing;
      update public.poly_wallets set initialized = true where user_id = uid;
    else
      for e in select * from public.poly_earnings(uid, tz) loop
        got := public.poly_credit(uid, e.amount, e.reason, e.ref);
        if got > 0 then
          granted := granted || jsonb_build_object('reason', e.reason, 'ref', e.ref, 'amount', got);
        end if;
      end loop;
    end if;
    return jsonb_build_object(
      'balance', (select balance from public.poly_wallets where user_id = uid),
      'granted', granted);
  end if;

  if not ready then
    -- Primera vez: todo lo previo queda contado, sin premios retroactivos.
    insert into public.poly_transactions (user_id, amount, reason, ref)
    select uid, 0, x.reason, x.ref from public.poly_earnings(uid, tz) x
    where x.reason = any (milestones)
    on conflict do nothing;
    insert into public.poly_transactions (user_id, amount, reason, ref, bucket, day, requested)
    select uid, 0, x.reason, x.ref, x.bucket, x.day, 0 from public.poly_earnings_v2(uid, tz) x
    on conflict do nothing;
    insert into public.poly_transactions (user_id, amount, reason, ref, bucket, day, requested)
    select uid, 0, 'mission', today::text || ':' || (s ->> 'slot') || ':' || (s ->> 'id'), 'missions', today, 0
    from jsonb_array_elements(public.poly_missions_state(uid, today, tz)) s
    where (s ->> 'done')::boolean
    on conflict do nothing;
    update public.poly_wallets set initialized = true where user_id = uid;
  else
    -- Hitos (fuera de los presupuestos).
    for e in select x.reason, x.ref, x.amount from public.poly_earnings(uid, tz) x
             where x.reason = any (milestones) loop
      got := public.poly_credit(uid, e.amount, e.reason, e.ref);
      if got > 0 then
        granted := granted || jsonb_build_object('reason', e.reason, 'ref', e.ref, 'amount', got);
      end if;
    end loop;
    -- Lecciones y Ranked, en orden cronológico.
    for e in select x.* from public.poly_earnings_v2(uid, tz) x order by x.at, x.ref loop
      amt := e.amount;
      if e.reason = 'review' and (
        select count(*) from public.poly_transactions t
        where t.user_id = uid and t.reason = 'review' and t.day = e.day) >= per_day then
        amt := 0;
      end if;
      got := public.poly_award(uid, e.bucket, amt, e.reason, e.ref, e.day);
      if got > 0 then
        granted := granted || jsonb_build_object('reason', e.reason, 'ref', e.ref, 'amount', got);
      end if;
    end loop;
    -- Misiones de hoy cumplidas.
    for m in select s from jsonb_array_elements(public.poly_missions_state(uid, today, tz)) s
             where (s ->> 'done')::boolean loop
      got := public.poly_award(uid, 'missions', (m ->> 'reward')::int, 'mission',
        today::text || ':' || (m ->> 'slot') || ':' || (m ->> 'id'), today);
      if got > 0 then
        granted := granted || jsonb_build_object('reason', 'mission',
          'ref', today::text || ':' || (m ->> 'slot') || ':' || (m ->> 'id'), 'amount', got);
      end if;
    end loop;
  end if;

  return jsonb_build_object(
    'balance', (select balance from public.poly_wallets where user_id = uid),
    'granted', granted,
    'daily', public.poly_daily_view(uid, today, tz));
end;
$$;

-- ---------- lectura para la app ----------
/** {active, ...poly_daily_view, mission_list}. Con v2 apagada: {active: false}. */
create or replace function public.get_poly_daily(p_time_zone text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  tz text := public.safe_time_zone(p_time_zone);
  today date := (now() at time zone public.safe_time_zone(p_time_zone))::date;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if not public.poly_v2_active() then
    return jsonb_build_object('active', false);
  end if;
  return jsonb_build_object('active', true)
    || public.poly_daily_view(uid, today, tz)
    || jsonb_build_object('mission_list', public.poly_missions_state(uid, today, tz));
end;
$$;

/** v1: como antes. v2: misiones A/B/C (con goals, slot, reward) y version = 2. */
create or replace function public.get_daily_missions(p_time_zone text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  tz text := public.safe_time_zone(p_time_zone);
  today date := (now() at time zone public.safe_time_zone(p_time_zone))::date;
  missions jsonb;
  v2 boolean := public.poly_v2_active();
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if v2 then
    missions := public.poly_missions_state(uid, today, tz);
  else
    select jsonb_agg(m || jsonb_build_object(
             'progress', least(p.v, (m ->> 'target')::int),
             'done', p.v >= (m ->> 'target')::int) order by ord)
    into missions
    from jsonb_array_elements(public.daily_missions_for(uid, today)) with ordinality as e (m, ord)
    cross join lateral (select public.mission_progress(uid, m ->> 'id', today, tz) as v) p;
  end if;

  return jsonb_build_object(
    'date', today,
    'missions', missions,
    'all_done', not exists (select 1 from jsonb_array_elements(missions) x where not (x ->> 'done')::boolean),
    'claimed', exists (select 1 from public.user_mission_rewards where user_id = uid and mission_date = today),
    'freezes', coalesce((select available from public.user_streak_freezes where user_id = uid), 0),
    'max_freezes', 2,
    'version', case when v2 then 2 else 1 end);
end;
$$;

/**
 * Cofre del día: igual que siempre (fuera de los presupuestos). Con v2, el 5.º cofre de la semana da
 * 1 protector de racha (si hay lugar) en vez de 50 Polys. Agrega weekly_freeze a la respuesta.
 */
create or replace function public.claim_mission_reward(p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  state jsonb;
  today date;
  cfg jsonb := public.poly_config();
  roll double precision := random();
  prize integer;
  weekly integer := 0;
  weekly_freeze boolean := false;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  state := public.get_daily_missions(p_time_zone);
  if not (state ->> 'all_done')::boolean then
    raise exception 'missions_incomplete' using errcode = '22023';
  end if;
  today := (state ->> 'date')::date;
  insert into public.user_mission_rewards (user_id, mission_date)
  values (uid, today)
  on conflict do nothing;
  if not found then
    raise exception 'already_claimed' using errcode = '22023';
  end if;

  prize := case
    when roll < (cfg -> 'chest' ->> 'jackpotChance')::float then (cfg -> 'chest' ->> 'jackpot')::int
    else (cfg -> 'chest' ->> 'min')::int
      + floor(random() * ((cfg -> 'chest' ->> 'max')::int - (cfg -> 'chest' ->> 'min')::int + 1))::int
  end;
  perform public.poly_credit(uid, prize, 'chest', today::text);

  if (select count(*) from public.user_mission_rewards
      where user_id = uid and date_trunc('week', mission_date) = date_trunc('week', today))
     >= (cfg -> 'weekly' ->> 'days')::int then
    if public.poly_v2_active() then
      -- Una vez por semana (marca en el registro con 0 Polys) y sin pasar de 2 protectores.
      insert into public.poly_transactions (user_id, amount, reason, ref)
      values (uid, 0, 'weekly', to_char(today, 'IYYY-IW'))
      on conflict do nothing;
      if found then
        insert into public.user_streak_freezes (user_id, available) values (uid, 0)
        on conflict (user_id) do nothing;
        update public.user_streak_freezes set available = available + 1, updated_at = now()
        where user_id = uid and available < 2;
        weekly_freeze := found;
      end if;
    else
      weekly := public.poly_credit(uid, (cfg -> 'weekly' ->> 'bonus')::int, 'weekly',
        to_char(today, 'IYYY-IW'));
    end if;
  end if;

  return jsonb_build_object(
    'polys', prize,
    'jackpot', prize = (cfg -> 'chest' ->> 'jackpot')::int,
    'weekly_bonus', weekly,
    'weekly_freeze', weekly_freeze,
    'balance', (select balance from public.poly_wallets where user_id = uid),
    'freezes', coalesce((select available from public.user_streak_freezes where user_id = uid), 0));
end;
$$;

-- ---------- misiones de Amigos: con v2 siguen, sin Polys ----------
create or replace function public.get_friend_daily_missions(p_time_zone text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  day_start timestamptz := public.local_day_start(p_time_zone);
  day_ref text := to_char(now() at time zone public.safe_time_zone(p_time_zone), 'YYYY-MM-DD');
  v2 boolean := public.poly_v2_active();
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  return jsonb_build_object(
    'date', day_ref,
    'ends_at', floor(extract(epoch from day_start + interval '1 day') * 1000)::bigint,
    'challenges', (
      select jsonb_agg(jsonb_build_object(
          'id', cfg ->> 'id',
          'target', (cfg ->> 'target')::int,
          'reward', case when v2 then 0 else (cfg ->> 'reward')::int end,
          'progress', least(public.friend_challenge_progress(uid, cfg ->> 'id', day_start),
                            (cfg ->> 'target')::int),
          'claimed', exists (select 1 from public.poly_transactions t
                             where t.user_id = uid and t.reason = 'friend_challenge'
                               and t.ref = (cfg ->> 'id') || ':' || day_ref),
          'friends_done', done.total,
          'friends', done.sample) order by ord)
      from jsonb_array_elements(public.friend_daily_config()) with ordinality as x (cfg, ord)
      cross join lateral (
        select count(*)::int as total,
          coalesce(jsonb_path_query_array(
            jsonb_agg(jsonb_build_object('user_id', p.id, 'username', p.username,
              'avatar_id', p.avatar_id, 'avatar_path', p.avatar_path) order by p.username),
            '$[0 to 4]'), '[]'::jsonb) as sample
        from public.friend_ids(uid) fr
        join public.profiles p on p.id = fr.friend_id
        where fr.open_stats
          and public.friend_challenge_progress(fr.friend_id, cfg ->> 'id', day_start)
              >= (cfg ->> 'target')::int
      ) done));
end;
$$;

create or replace function public.claim_friend_daily_mission(p_id text, p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  cfg jsonb;
  credited integer;
  v_ref text;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select c into cfg from jsonb_array_elements(public.friend_daily_config()) c where c ->> 'id' = p_id;
  if cfg is null then
    raise exception 'challenge_not_found' using errcode = 'P0002';
  end if;
  if public.friend_challenge_progress(uid, p_id, public.local_day_start(p_time_zone))
     < (cfg ->> 'target')::int then
    raise exception 'challenge_incomplete' using errcode = '22023';
  end if;
  v_ref := p_id || ':' || to_char(now() at time zone public.safe_time_zone(p_time_zone), 'YYYY-MM-DD');
  if public.poly_v2_active() then
    -- Queda cumplida (la marca es la fila del registro), sin Polys.
    insert into public.poly_transactions (user_id, amount, reason, ref)
    values (uid, 0, 'friend_challenge', v_ref)
    on conflict do nothing;
    if not found then
      raise exception 'already_claimed' using errcode = '22023';
    end if;
    credited := 0;
  else
    credited := public.poly_credit(uid, (cfg ->> 'reward')::int, 'friend_challenge', v_ref);
    if credited = 0 then
      raise exception 'already_claimed' using errcode = '22023';
    end if;
  end if;
  return jsonb_build_object('polys', credited,
    'balance', coalesce((select balance from public.poly_wallets where user_id = uid), 0));
end;
$$;

-- ---------- permisos ----------
revoke all on function public.poly_v2_from() from public, anon, authenticated;
revoke all on function public.poly_v2_active() from public, anon, authenticated;
revoke all on function public.poly_daily_config() from public, anon;
grant execute on function public.poly_daily_config() to authenticated;
revoke all on function public.poly_credit(uuid, integer, text, text) from public, anon, authenticated;
revoke all on function public.poly_award(uuid, text, integer, text, text, date) from public, anon, authenticated;
revoke all on function public.poly_ranked_valid(uuid, timestamptz, text) from public, anon, authenticated;
revoke all on function public.poly_combo_dominates(jsonb, jsonb) from public, anon, authenticated;
revoke all on function public.poly_daily_missions_for(uuid, date) from public, anon, authenticated;
revoke all on function public.poly_mission_metric(uuid, text, date, text) from public, anon, authenticated;
revoke all on function public.poly_missions_state(uuid, date, text) from public, anon, authenticated;
revoke all on function public.poly_earnings_v2(uuid, text) from public, anon, authenticated;
revoke all on function public.poly_daily_view(uuid, date, text) from public, anon, authenticated;
revoke all on function public.sync_polys(text) from public, anon;
grant execute on function public.sync_polys(text) to authenticated;
revoke all on function public.get_poly_daily(text) from public, anon;
grant execute on function public.get_poly_daily(text) to authenticated;
revoke all on function public.get_daily_missions(text) from public, anon;
grant execute on function public.get_daily_missions(text) to authenticated;
revoke all on function public.claim_mission_reward(text) from public, anon;
grant execute on function public.claim_mission_reward(text) to authenticated;
revoke all on function public.get_friend_daily_missions(text) from public, anon;
grant execute on function public.get_friend_daily_missions(text) to authenticated;
revoke all on function public.claim_friend_daily_mission(text, text) from public, anon;
grant execute on function public.claim_friend_daily_mission(text, text) to authenticated;

insert into supabase_migrations.schema_migrations (version, name) values ('20270119120000', 'polys_economy_v2');
commit;
