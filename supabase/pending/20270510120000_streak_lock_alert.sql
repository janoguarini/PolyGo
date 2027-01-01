-- =====================================================================
-- «Salva tu racha» en la pantalla de bloqueo del iPhone, arrancada por el servidor (docs/STREAK_LOCK_ALERT.md).
--
-- ESTADO: APLICADA en producción el 2027-01-01 (historial 355), prendida para todos ese mismo día. Reemplaza a 20270120120000_live_activity_tokens, que nunca se aplicó.
--
-- Partes:
--   1. streak_state(): la cuenta de la racha, sacada de get_learning_summary, que responde lo mismo.
--   2. Teléfonos (streak_alert_devices) y registro de cada noche (streak_alert_nights): uno por teléfono y
--      por noche, garantizado por la clave.
--   3. Lo que llama la app. Con la app despertada por el sistema y el iPhone bloqueado no hay sesión (el
--      llavero está cerrado): guardar el token de cierre y olvidar el teléfono van sólo con el identificador
--      del teléfono, que es secreto (uuid al azar) y no deja leer ni tocar nada más.
--   4. Lo que llama push-worker, y su lugar en push_work_pending().
--   5. Interruptor streak_lock_alert, apagado.
--
-- Compatibilidad: las 1.0.x llaman a register_live_activity_token, que sigue sin existir.
-- Vuelta atrás: supabase/rollback/20270510120000_streak_lock_alert.down.sql
-- =====================================================================

insert into public.feature_switches (key) values ('streak_lock_alert') on conflict do nothing;

-- ---------- 1. la racha ----------
/**
 * Racha de una persona en su día local. Es security invoker: la app sólo ve la propia (RLS) y el servidor,
 * la de cualquiera. Un día cubierto por un protector no suma pero no corta.
 */
create or replace function public.streak_state(p_user uuid, p_today date)
returns table (streak_days integer, active_today boolean, streak_freezes integer, freeze_pending integer)
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  cursor_day date;
  last_day date;
begin
  streak_days := 0;
  freeze_pending := 0;
  streak_freezes := coalesce((select f.available from public.user_streak_freezes f where f.user_id = p_user), 0);
  active_today := exists (select 1 from public.user_daily_activity a
                           where a.user_id = p_user and a.activity_date = p_today);

  -- Días con estudio, terminando hoy (o ayer si hoy todavía no hubo).
  cursor_day := case when active_today then p_today else p_today - 1 end;
  -- Días que faltan desde la última actividad hasta ayer: si los protectores alcanzan, se van a
  -- gastar cuando vuelva a estudiar (trigger apply_streak_freezes), así que la racha sigue viva.
  if not exists (select 1 from public.user_daily_activity a where a.user_id = p_user and a.activity_date = cursor_day)
     and not exists (select 1 from public.user_frozen_days z where z.user_id = p_user and z.frozen_date = cursor_day) then
    select greatest(
      (select max(a.activity_date) from public.user_daily_activity a where a.user_id = p_user and a.activity_date < p_today),
      (select max(z.frozen_date) from public.user_frozen_days z where z.user_id = p_user and z.frozen_date < p_today))
    into last_day;
    if last_day is not null and cursor_day - last_day <= streak_freezes then
      freeze_pending := cursor_day - last_day;
      cursor_day := last_day;
    end if;
  end if;
  loop
    if exists (select 1 from public.user_daily_activity a where a.user_id = p_user and a.activity_date = cursor_day) then
      streak_days := streak_days + 1;
    elsif not exists (select 1 from public.user_frozen_days z where z.user_id = p_user and z.frozen_date = cursor_day) then
      exit;
    end if;
    cursor_day := cursor_day - 1;
  end loop;
  return next;
end;
$$;

create or replace function public.get_learning_summary(p_time_zone text)
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  today date := (now() at time zone public.safe_time_zone(p_time_zone))::date;
  st record;
  mastered_stage int := (public.srs_config() ->> 'masteredStage')::int;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  select * into st from public.streak_state(uid, today);

  return jsonb_build_object(
    'streak_days', st.streak_days,
    'active_today', st.active_today,
    'streak_freezes', st.streak_freezes,
    'freeze_pending', st.freeze_pending,
    'frozen_dates', (select coalesce(jsonb_agg(frozen_date order by frozen_date), '[]'::jsonb)
                     from public.user_frozen_days where user_id = uid and frozen_date > today - 7),
    'lessons_completed', (select count(*) from public.user_lesson_progress where user_id = uid and times_completed > 0),
    'words_seen', (select count(*) from public.user_word_progress where user_id = uid and seen_count > 0),
    'words_mastered', (select count(*) from public.user_word_progress where user_id = uid and stage >= mastered_stage),
    'words_due', (select count(*) from public.user_word_progress where user_id = uid and next_review_at <= now()),
    'seconds_learning', (select coalesce(sum(seconds_spent), 0) from public.user_daily_activity where user_id = uid),
    'today_seconds', (select coalesce(sum(seconds_spent), 0) from public.user_daily_activity where user_id = uid and activity_date = today),
    'skills', (
      select coalesce(jsonb_agg(jsonb_build_object('skill', skill, 'answers', answers, 'correct', correct) order by skill), '[]'::jsonb)
      from (
        select skill, count(*) as answers, count(*) filter (where is_correct) as correct
        from public.exercise_attempts
        where user_id = uid and is_first_try
        group by skill
      ) s
    ),
    'frequent_mistakes', (
      select coalesce(jsonb_agg(jsonb_build_object('word_id', id, 'text', text, 'translation', translation_es, 'incorrect', incorrect_count) order by incorrect_count desc), '[]'::jsonb)
      from (
        select w.id, w.text, w.translation_es, p.incorrect_count
        from public.user_word_progress p join public.words w on w.id = p.word_id
        where p.user_id = uid and p.incorrect_count > 0
        order by p.incorrect_count desc, p.last_reviewed_at desc
        limit 5
      ) m
    )
  );
end;
$$;

-- ---------- 2. teléfonos y noches ----------
create table if not exists public.streak_alert_devices (
  -- Lo inventa la app en cada instalación. Es secreto: con él se guarda el token de cierre sin sesión.
  device_id uuid primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  -- Token push-to-start de Apple.
  token text not null unique,
  time_zone text not null,
  environment text not null check (environment in ('development', 'production')),
  -- Dónde están las ilustraciones en ese teléfono: {nombre: 'file://…'}.
  images jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
create index if not exists streak_alert_devices_user_idx on public.streak_alert_devices (user_id);

create table if not exists public.streak_alert_nights (
  -- Sin clave foránea al teléfono: apagar y prender los recordatorios no da otro aviso la misma noche.
  device_id uuid not null,
  night date not null,
  user_id uuid not null references public.profiles (id) on delete cascade,
  environment text not null,
  source text not null check (source in ('app', 'server')),
  -- sending: tomado por el servidor · retry: Apple no respondió, se puede volver a tomar · shown · failed
  state text not null check (state in ('sending', 'retry', 'shown', 'failed')),
  days integer not null,
  starts_at timestamptz not null,
  deadline timestamptz not null,
  tries integer not null default 0,
  sent_at timestamptz not null default now(),
  -- Token de esa actividad, para cerrarla. Se borra al cerrarla.
  update_token text,
  close_claimed_at timestamptz,
  closed_at timestamptz,
  primary key (device_id, night)
);
create index if not exists streak_alert_nights_open_idx on public.streak_alert_nights (deadline)
  where update_token is not null and closed_at is null;
create index if not exists streak_alert_nights_user_idx on public.streak_alert_nights (user_id);

-- El permiso firmado que pide Apple. Apple no deja renovarlo antes de 20 minutos ni usarlo pasada una hora, y
-- cada corrida de la función empieza sin memoria: se guarda acá. No es la clave: vence solo.
create table if not exists public.apns_token (
  id boolean primary key default true check (id),
  -- Con qué clave se firmó (sus identificadores, no la clave).
  signer text not null,
  token text not null,
  issued_at timestamptz not null
);
alter table public.streak_alert_devices enable row level security;
alter table public.streak_alert_nights enable row level security;
alter table public.apns_token enable row level security;
revoke all on public.streak_alert_devices, public.streak_alert_nights, public.apns_token
  from public, anon, authenticated;

/** El día local, sus 22:00 y la medianoche real (la primera, si esa noche se atrasa el reloj). */
create or replace function public.streak_alert_night(p_time_zone text, p_now timestamptz)
returns table (night date, starts_at timestamptz, deadline timestamptz)
language sql
stable
set search_path = ''
as $$
  select l.d, (l.d + time '22:00') at time zone p_time_zone,
         case when ((m.t - interval '1 hour') at time zone p_time_zone)::date > l.d
              then m.t - interval '1 hour' else m.t end
    from (select (p_now at time zone p_time_zone)::date as d) l
   cross join lateral (select (l.d + 1)::timestamp at time zone p_time_zone as t) m
$$;

/** ¿El interruptor está prendido para alguien? Apagado no se consulta nada más. */
create or replace function public.streak_alerts_live()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.feature_switches where key = 'streak_lock_alert' and mode <> 'off')
$$;

/**
 * Teléfonos a los que les toca ahora: entre las 22:00 y las 22:45 de su reloj, con racha, sin la lección de
 * hoy y sin protector que cubra el día (la misma regla que atRisk en shared/streakAlert.ts).
 */
create or replace function public.streak_alerts_due(p_now timestamptz)
returns table (device_id uuid, user_id uuid, night date, starts_at timestamptz, deadline timestamptz, days integer)
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  if not public.streak_alerts_live() then
    return;
  end if;
  return query
    with here as materialized (
      select d.device_id, d.user_id, n.night, n.starts_at, n.deadline
        from public.streak_alert_devices d
       cross join lateral public.streak_alert_night(d.time_zone, p_now) n
       where (p_now at time zone d.time_zone)::time >= time '22:00'
         and (p_now at time zone d.time_zone)::time < time '22:46'
         and public.feature_on('streak_lock_alert', d.user_id)
         and not exists (select 1 from public.streak_alert_nights x
                          where x.device_id = d.device_id and x.night = n.night and x.state <> 'retry'))
    select h.device_id, h.user_id, h.night, h.starts_at, h.deadline, s.streak_days
      from here h
     cross join lateral public.streak_state(h.user_id, h.night) s
     where s.streak_days > 0 and not s.active_today and s.freeze_pending + 1 > s.streak_freezes;
end;
$$;

/** Actividades por cerrar: hizo la lección en otro lado o ya pasó la medianoche. Hasta dos horas después. */
create or replace function public.streak_alerts_ending(p_now timestamptz)
returns table (device_id uuid, night date)
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  if not public.streak_alerts_live() then
    return;
  end if;
  return query
    select x.device_id, x.night
      from public.streak_alert_nights x
     where x.update_token is not null and x.closed_at is null
       and x.deadline > p_now - interval '2 hours'
       and (x.close_claimed_at is null or x.close_claimed_at <= p_now - interval '10 minutes')
       and (p_now >= x.deadline
            or exists (select 1 from public.user_daily_activity a
                        where a.user_id = x.user_id and a.activity_date = x.night));
end;
$$;

-- ---------- 3. lo que llama la app ----------
/** Este teléfono deja de recibirlo (cerró sesión o apagó los recordatorios). Sin sesión: ver arriba. */
create or replace function public.forget_streak_alert_device(p_device uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.streak_alert_devices where device_id = p_device;
  update public.streak_alert_nights set update_token = null where device_id = p_device and update_token is not null;
end;
$$;

/** Registra el teléfono en esta cuenta. Responde si el aviso está prendido para ella. */
create or replace function public.register_streak_alert_device(
  p_device uuid, p_token text, p_time_zone text, p_environment text, p_images jsonb)
returns boolean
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
  if p_device is null or p_token is null or p_token !~ '^[0-9a-fA-F]+$' or length(p_token) not between 32 and 1024
     or p_environment is null or p_environment not in ('development', 'production') then
    raise exception 'invalid_device' using errcode = '22023';
  end if;
  if p_images is null or jsonb_typeof(p_images) <> 'object' or pg_column_size(p_images) > 4000
     or exists (select 1 from jsonb_each(p_images) i
                 where jsonb_typeof(i.value) <> 'string' or i.value #>> '{}' !~ '^file://') then
    raise exception 'invalid_images' using errcode = '22023';
  end if;
  -- Sin saber su hora no se le puede mandar a las 22.
  if public.safe_time_zone(p_time_zone) is distinct from p_time_zone then
    perform public.forget_streak_alert_device(p_device);
    return false;
  end if;
  -- Reinstaló: el mismo token con otro identificador.
  delete from public.streak_alert_devices where token = p_token and device_id <> p_device;
  insert into public.streak_alert_devices as d (device_id, user_id, token, time_zone, environment, images)
  values (p_device, uid, p_token, p_time_zone, p_environment, p_images)
  on conflict (device_id) do update
    set user_id = excluded.user_id, token = excluded.token, time_zone = excluded.time_zone,
        environment = excluded.environment, images = excluded.images, updated_at = now();
  return public.feature_on('streak_lock_alert', uid);
end;
$$;

/**
 * La app está por mostrarlo ella. true: adelante, y el servidor ya no lo manda. false: esa noche ya salió en
 * este teléfono (lo mandó el servidor o ya se mostró y lo cerró).
 */
create or replace function public.claim_streak_alert(p_device uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  d public.streak_alert_devices;
  n record;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into d from public.streak_alert_devices where device_id = p_device and user_id = uid;
  if d.device_id is null or not public.feature_on('streak_lock_alert', uid) then
    return true;
  end if;
  select * into n from public.streak_alert_night(d.time_zone, now());
  insert into public.streak_alert_nights as x
    (device_id, night, user_id, environment, source, state, days, starts_at, deadline)
  values (p_device, n.night, uid, d.environment, 'app', 'shown',
          (select s.streak_days from public.streak_state(uid, n.night) s), n.starts_at, n.deadline)
  on conflict (device_id, night) do update
    set user_id = excluded.user_id, source = 'app', state = 'shown', days = excluded.days, sent_at = now()
    where x.state in ('retry', 'failed');
  return found;
end;
$$;

/**
 * El token para cerrar la actividad en curso (nulo: la app ya la cerró). La puede llamar la app despertada
 * por el sistema, sin sesión: el identificador del teléfono alcanza.
 */
create or replace function public.save_streak_alert_activity(p_device uuid, p_token text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_token !~ '^[0-9a-fA-F]+$' or length(p_token) not between 32 and 1024 then
    raise exception 'invalid_token' using errcode = '22023';
  end if;
  update public.streak_alert_nights x set
    update_token = p_token,
    closed_at = case when p_token is null then now() end
  where x.device_id = p_device and x.closed_at is null and x.deadline > now() - interval '2 hours'
    and x.night = (select max(y.night) from public.streak_alert_nights y where y.device_id = p_device);
end;
$$;

-- ---------- 4. lo que llama push-worker ----------
create or replace function public.push_apns_token(p_signer text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object('token', t.token, 'issued_at', extract(epoch from t.issued_at)::bigint)
    from public.apns_token t where t.signer = p_signer
$$;

/** Guarda el permiso nuevo, o lo borra (token nulo) si Apple lo rechazó. */
create or replace function public.push_save_apns_token(p_signer text, p_token text, p_issued_at bigint)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_token is null then
    delete from public.apns_token where signer = p_signer;
    return;
  end if;
  insert into public.apns_token (signer, token, issued_at) values (p_signer, p_token, to_timestamp(p_issued_at))
  on conflict (id) do update set signer = excluded.signer, token = excluded.token, issued_at = excluded.issued_at;
end;
$$;

/** Falta alguno de los secretos de Apple: si había algo para mandar, queda anotado en el panel. */
create or replace function public.push_note_missing_apns(p_now timestamptz default now())
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (select 1 from public.streak_alerts_due(p_now))
     and not exists (select 1 from public.streak_alerts_ending(p_now)) then
    return false;
  end if;
  perform public.push_note_error('', 'ios', 'ApnsNotConfigured',
    'Faltan APNS_KEY, APNS_KEY_ID o APNS_TEAM_ID en los secretos de las funciones', now());
  return true;
end;
$$;

/** Toma los que hay que mandar ahora. Lo tomado no lo toma nadie más, aunque corran dos a la vez. */
create or replace function public.push_claim_streak_alerts(p_limit integer default 100, p_now timestamptz default now())
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  r record;
  rows jsonb := '[]'::jsonb;
begin
  for r in
    select due.*, d.token, d.environment, d.images, p.interface_language, p.target_language
      from public.streak_alerts_due(p_now) due
      join public.streak_alert_devices d on d.device_id = due.device_id
      join public.profiles p on p.id = due.user_id
     order by due.device_id limit least(p_limit, 500)
  loop
    insert into public.streak_alert_nights as x
      (device_id, night, user_id, environment, source, state, days, starts_at, deadline, tries, sent_at)
    values (r.device_id, r.night, r.user_id, r.environment, 'server', 'sending', r.days, r.starts_at, r.deadline,
            1, p_now)
    on conflict (device_id, night) do update
      set user_id = excluded.user_id, environment = excluded.environment, state = 'sending', days = excluded.days,
          tries = x.tries + 1, sent_at = excluded.sent_at
      where x.state = 'retry';
    continue when not found;
    rows := rows || jsonb_build_object(
      'device', r.device_id, 'night', r.night, 'token', r.token, 'environment', r.environment,
      'images', r.images, 'days', r.days,
      'from', (extract(epoch from r.starts_at) * 1000)::bigint,
      'deadline', (extract(epoch from r.deadline) * 1000)::bigint,
      'interface_language', r.interface_language, 'language_code', r.target_language);
  end loop;
  -- El registro es para no repetir y para cerrar, no un historial.
  if public.streak_alerts_live() then
    delete from public.streak_alert_nights where deadline < p_now - interval '30 days';
    update public.streak_alert_nights set update_token = null
     where update_token is not null and deadline < p_now - interval '1 day';
  end if;
  return rows;
end;
$$;

/** Toma las actividades que hay que cerrar ahora. */
create or replace function public.push_claim_streak_alert_ends(p_limit integer default 100, p_now timestamptz default now())
returns jsonb
language sql
security definer
set search_path = ''
as $$
  with due as (
    select e.device_id, e.night from public.streak_alerts_ending(p_now) e limit least(p_limit, 500))
  , taken as (
    update public.streak_alert_nights x set close_claimed_at = p_now
      from due
     where x.device_id = due.device_id and x.night = due.night
       and x.update_token is not null and x.closed_at is null
       and (x.close_claimed_at is null or x.close_claimed_at <= p_now - interval '10 minutes')
    returning x.*)
  select coalesce(jsonb_agg(jsonb_build_object(
           'device', t.device_id, 'night', t.night, 'token', t.update_token, 'environment', t.environment,
           'images', '{}'::jsonb, 'days', t.days,
           'from', (extract(epoch from t.starts_at) * 1000)::bigint,
           'deadline', (extract(epoch from t.deadline) * 1000)::bigint,
           'interface_language', p.interface_language, 'language_code', p.target_language)), '[]'::jsonb)
    from taken t join public.profiles p on p.id = t.user_id
$$;

/**
 * Qué dijo Apple de cada uno: [{device, night, event: start|end, result, error, message}].
 *   sent: aceptado · dead: ese token ya no existe · retry: Apple no respondió · failed: no salió ni va a salir ·
 *   problem: igual que failed, por configuración (va al panel).
 */
create or replace function public.push_record_streak_alerts(p_rows jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  r record;
begin
  for r in select * from jsonb_to_recordset(p_rows)
             as x (device uuid, night date, event text, result text, error text, message text)
  loop
    -- Para el panel, sin el token ni la persona.
    insert into public.push_sends (kind, token, platform, status, error, checked_at)
    values (case when r.event = 'end' then 'streak_alert_end' else 'streak_alert' end, '', 'ios',
            case when r.result = 'sent' then 'delivered' else 'failed' end, left(r.error, 80), now());
    if r.result = 'problem' then
      perform public.push_note_error('', 'ios', r.error, r.message, now());
    end if;
    if r.event = 'end' then
      update public.streak_alert_nights x set
        close_claimed_at = case when r.result = 'retry' then null else x.close_claimed_at end,
        closed_at = case when r.result = 'retry' then null else now() end,
        update_token = case when r.result = 'retry' then x.update_token end
      where x.device_id = r.device and x.night = r.night and x.closed_at is null;
      continue;
    end if;
    if r.result = 'dead' then
      -- Si se volvió a registrar después del envío, está vivo.
      delete from public.streak_alert_devices d
       using public.streak_alert_nights x
       where d.device_id = r.device and x.device_id = r.device and x.night = r.night and d.updated_at <= x.sent_at;
    end if;
    update public.streak_alert_nights x set
      state = case r.result when 'sent' then 'shown' when 'retry' then 'retry' else 'failed' end
    where x.device_id = r.device and x.night = r.night and x.state = 'sending';
  end loop;
end;
$$;

create or replace function public.push_work_pending()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.push_sends
                  where status = 'sent' and created_at <= now() - interval '15 minutes')
      or exists (select 1 from public.friend_request_pushes where notified_at is null and due_at <= now())
      or exists (select 1 from public.streak_alerts_due(now()))
      or exists (select 1 from public.streak_alerts_ending(now()))
$$;

-- ---------- permisos ----------
do $do$
declare
  f regprocedure;
begin
  foreach f in array array[
    'public.streak_alert_night(text, timestamptz)', 'public.streak_alerts_live()',
    'public.streak_alerts_due(timestamptz)', 'public.streak_alerts_ending(timestamptz)',
    'public.push_work_pending()']::regprocedure[]
  loop
    execute format('revoke all on function %s from public, anon, authenticated, service_role', f);
  end loop;
  foreach f in array array[
    'public.push_apns_token(text)', 'public.push_save_apns_token(text, text, bigint)',
    'public.push_note_missing_apns(timestamptz)', 'public.push_claim_streak_alerts(integer, timestamptz)',
    'public.push_claim_streak_alert_ends(integer, timestamptz)',
    'public.push_record_streak_alerts(jsonb)']::regprocedure[]
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
    execute format('grant execute on function %s to service_role', f);
  end loop;
  foreach f in array array[
    'public.streak_state(uuid, date)', 'public.claim_streak_alert(uuid)',
    'public.register_streak_alert_device(uuid, text, text, text, jsonb)']::regprocedure[]
  loop
    execute format('revoke all on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
  foreach f in array array[
    'public.save_streak_alert_activity(uuid, text)', 'public.forget_streak_alert_device(uuid)']::regprocedure[]
  loop
    execute format('revoke all on function %s from public', f);
    execute format('grant execute on function %s to anon, authenticated', f);
  end loop;
end;
$do$;
