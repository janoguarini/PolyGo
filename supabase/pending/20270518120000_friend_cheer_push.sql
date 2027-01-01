-- =====================================================================
-- Aviso al teléfono: «Sofi y 2 más te felicitaron».
--
-- ESTADO: APLICADA en producción 2027-01-01 (historial 362), prendida para todos. Vuelta atrás: supabase/rollback/20270518120000_friend_cheer_push.down.sql
--
-- Es el último de la fila: nunca compite con los otros avisos.
--   · Sólo un día en que la persona ya practicó: ese día los del teléfono (racha, misión, rango, Coach) no suenan.
--   · Ni el día en que ya le sonó un desafío, una sala o una solicitud de amistad.
--   · A las 19 de su zona, todas las felicitaciones juntas, y como mucho uno cada 7 días.
--   · Sólo por subir de rango (Plata, Oro…; no por una división) o por 7, 30, 100 o 365 días de racha.
--   · Si ya las vio en la app, no suena. Si en 3 días no encontró lugar, no sale.
--   · Dos seguidos sin entrar a la app en las 2 horas siguientes: un mes sin este aviso.
--   · Sólo a quien tiene una app que muestra las felicitaciones: la que llama a get_received_cheers().
--
-- Partes:
--   1. Interruptor friend_cheer_push (feature_switches): off, testers u on. Necesita friend_cheers prendido.
--   2. friend_cheer_pushes: una fila por persona, con lo que ya vio y cuándo le toca.
--   3. get_received_cheers() anota lo que mostró (antes sólo leía). Devuelve lo mismo.
--   4. Lo que llama push-worker, y su lugar en push_work_pending().
--
-- Compatibilidad: las apps 1.0.x no llaman a nada de esto. push-worker sin desplegar: no sale ningún aviso.
-- Requiere 20270430120000_push_delivery, 20270510120000_streak_lock_alert y 20270516120000_friend_cheers.
-- =====================================================================

-- ---------- 1. interruptor ----------
insert into public.feature_switches (key) values ('friend_cheer_push') on conflict do nothing;

-- ---------- 2. una fila por persona ----------
create table if not exists public.friend_cheer_pushes (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  -- Última felicitación que le mostró la app.
  seen_id bigint not null default 0,
  -- Próxima vez que se mira si puede sonar. Nula: nada que avisar.
  due_at timestamptz,
  last_sent_at timestamptz,
  opened_at timestamptz,
  -- Seguidos sin entrar a la app, sin contar el último enviado.
  ignored integer not null default 0,
  tries integer not null default 0
);
create index if not exists friend_cheer_pushes_due_idx on public.friend_cheer_pushes (due_at)
  where due_at is not null;
alter table public.friend_cheer_pushes enable row level security;
revoke all on public.friend_cheer_pushes from public, anon, authenticated;

/** Las próximas 19 de su zona. Sin saber su zona, las 20 UTC: de día en América y en Europa. */
create or replace function public.friend_cheer_push_due(p_user uuid, p_at timestamptz)
returns timestamptz
language sql
stable
security definer
set search_path = ''
as $$
  select (case when z.l < z.turn then z.turn else z.turn + interval '1 day' end) at time zone z.tz
  from (select coalesce(t.tz, 'UTC') as tz, p_at at time zone coalesce(t.tz, 'UTC') as l,
          date_trunc('day', p_at at time zone coalesce(t.tz, 'UTC'))
            + make_interval(hours => case when t.tz is null then 20 else 19 end) as turn
        from (select public.push_time_zone(p_user) as tz) t) z
$$;

/** Felicitaciones que merecen un aviso: de los últimos 3 días, sin ver, sin agradecer y de quien sigue siendo amigo. */
create or replace function public.friend_cheers_to_push(p_user uuid, p_seen bigint, p_now timestamptz)
returns setof public.friend_cheers
language sql
stable
security definer
set search_path = ''
as $$
  select c.* from public.friend_cheers c
  join public.friend_ids(p_user) f on f.friend_id = c.from_user
  where c.to_user = p_user and c.id > p_seen and c.thanked_at is null
    and c.created_at > p_now - interval '3 days'
    and case c.kind
      when 'streak' then c.value in (7, 30, 100, 365)
      -- Cruzar 100 puntos puede ser sólo una división: tiene que haber entrado a otro rango.
      when 'rank_up' then exists (
        select 1 from public.rating_history h
        join public.rank_tiers() t on h.rating_before < t.min_rating and h.rating_after >= t.min_rating
        where h.user_id = p_user and h.reason = 'battle' and h.rating_after = c.value
          and h.created_at > c.created_at - interval '8 days')
      else false end
$$;

/** Le llega una felicitación: se mira a las 19. Un problema acá nunca impide felicitar. */
create or replace function public.queue_friend_cheer_push()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Sin fila: nunca abrió una app que las muestre.
  if new.kind in ('streak', 'rank_up') and public.feature_on('friend_cheer_push', new.to_user) then
    update public.friend_cheer_pushes q
      set due_at = public.friend_cheer_push_due(new.to_user, now()), tries = 0
    where q.user_id = new.to_user and q.due_at is null;
  end if;
  return null;
exception when others then
  raise warning 'queue_friend_cheer_push: %', sqlerrm;
  return null;
end;
$$;
drop trigger if exists friend_cheers_push on public.friend_cheers;
create trigger friend_cheers_push after insert on public.friend_cheers
  for each row execute function public.queue_friend_cheer_push();

-- ---------- 3. lo que ve el felicitado ----------
/**
 * Felicitaciones de los últimos 7 días sin agradecer, de quienes siguen siendo amigos. null = ninguna o
 * apagado. {last_id, people, kind (la más nueva), faces: hasta 2 personas, la más nueva primero}.
 * Anota que la app las mostró (el puntito de Amigos o la fila): de esas ya no se avisa.
 */
create or replace function public.get_received_cheers()
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  got jsonb;
  seen bigint;
begin
  if uid is null or not public.feature_on('friend_cheers', uid) then
    return null;
  end if;
  with mine as (
    select c.id, c.from_user, c.kind
    from public.friend_cheers c
    join public.friend_ids(uid) f on f.friend_id = c.from_user
    join public.profiles p on p.id = c.from_user and p.username is not null
    where c.to_user = uid and c.thanked_at is null and c.created_at > now() - interval '7 days'
  ),
  people as (select m.from_user, max(m.id) as last_id from mine m group by m.from_user)
  select case when (select count(*) from people) > 0 then jsonb_build_object(
    'last_id', (select max(last_id) from people),
    'people', (select count(*) from people),
    'kind', (select m.kind from mine m order by m.id desc limit 1),
    'faces', (select jsonb_agg(jsonb_build_object('user_id', p.id, 'username', p.username,
                'avatar_id', p.avatar_id, 'avatar_path', p.avatar_path, 'frame_id', p.frame_id)
                order by x.last_id desc)
              from (select * from people order by last_id desc limit 2) x
              join public.profiles p on p.id = x.from_user)) end
  into got;

  seen := coalesce((got ->> 'last_id')::bigint, 0);
  insert into public.friend_cheer_pushes as q (user_id, seen_id) values (uid, seen)
  on conflict (user_id) do update set
    seen_id = greatest(q.seen_id, excluded.seen_id),
    opened_at = case when q.last_sent_at > now() - interval '2 hours' then now() else q.opened_at end,
    ignored = case when q.last_sent_at > now() - interval '2 hours' then 0 else q.ignored end
  -- Casi siempre no hay nada nuevo que anotar: no se escribe.
  where excluded.seen_id > q.seen_id
     or (q.last_sent_at > now() - interval '2 hours' and coalesce(q.opened_at < q.last_sent_at, true));
  return got;
end;
$$;

-- ---------- 4. lo que llama push-worker ----------
/**
 * A quién avisarle ahora. Queda anotado antes de mandar: si algo se corta en el medio, no se repite.
 * [{user_id, name, others, kind, value, interface_language, language_code, ttl, tokens}] (kind nulo: la
 * felicitaron por más de un logro).
 */
create or replace function public.push_claim_friend_cheers(
  p_limit integer default 100, p_now timestamptz default now())
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  q public.friend_cheer_pushes;
  rows jsonb := '[]'::jsonb;
  targets jsonb;
  tz text;
  l timestamp;
  turn integer;
  misses integer;
  news record;
begin
  for q in
    select * from public.friend_cheer_pushes d where d.due_at <= p_now
     order by d.due_at limit least(p_limit, 500)
     for update skip locked
  loop
    select count(distinct c.from_user) as people, count(distinct c.event_key) as events,
      (array_agg(c.kind order by c.id desc))[1] as kind, (array_agg(c.value order by c.id desc))[1] as value,
      (array_agg(c.from_user order by c.id desc))[1] as latest
    into news from public.friend_cheers_to_push(q.user_id, q.seen_id, p_now) c;
    if news.people = 0 or not public.feature_on('friend_cheer_push', q.user_id)
       or not public.feature_on('friend_cheers', q.user_id)
       or not coalesce((select s.notify_challenges from public.user_settings s
                         where s.user_id = q.user_id), true) then
      update public.friend_cheer_pushes set due_at = null where user_id = q.user_id;
      continue;
    end if;

    tz := public.push_time_zone(q.user_id);
    l := p_now at time zone coalesce(tz, 'UTC');
    turn := case when tz is null then 20 else 19 end;
    misses := q.ignored
      + case when q.last_sent_at is not null and coalesce(q.opened_at < q.last_sent_at, true) then 1 else 0 end;
    if extract(hour from l) not between turn and turn + 1
       -- Todavía no practicó: hoy le tocan los otros avisos.
       or not exists (select 1 from public.user_daily_activity a
                       where a.user_id = q.user_id and a.activity_date = l::date)
       or q.last_sent_at > p_now - (case when misses >= 2 then interval '30 days' else interval '7 days' end)
       or exists (select 1 from public.push_sends s
                    join public.push_tokens t on t.token = s.token and t.user_id = q.user_id
                   where s.kind in ('battle_invite', 'party_invite', 'friend_request') and s.status <> 'failed'
                     and s.created_at >= date_trunc('day', l) at time zone coalesce(tz, 'UTC')) then
      update public.friend_cheer_pushes
        set due_at = public.friend_cheer_push_due(q.user_id, p_now), tries = 0 where user_id = q.user_id;
      continue;
    end if;

    select coalesce(jsonb_agg(t.token order by t.updated_at desc), '[]') into targets
      from public.push_tokens t where t.user_id = q.user_id and t.active;
    if jsonb_array_length(targets) = 0 then
      update public.friend_cheer_pushes set due_at = null where user_id = q.user_id;
      continue;
    end if;
    update public.friend_cheer_pushes
      set due_at = null, last_sent_at = p_now, ignored = misses, tries = q.tries + 1
     where user_id = q.user_id;
    rows := rows || (select jsonb_build_object(
      'user_id', p.id,
      'name', (select x.username from public.profiles x where x.id = news.latest),
      'others', news.people - 1,
      'kind', case when news.events = 1 then news.kind end,
      'value', case when news.events = 1 then news.value end,
      'interface_language', p.interface_language, 'language_code', p.target_language,
      -- Con el teléfono apagado espera hasta las 22 como mucho.
      'ttl', extract(epoch from date_trunc('day', l) + make_interval(hours => turn + 3) - l)::integer,
      'tokens', targets)
      from public.profiles p where p.id = q.user_id);
  end loop;
  return rows;
end;
$$;

/** Expo no respondió: no le llegó nada. Se vuelve a intentar a los 15 minutos, tres veces como mucho. */
create or replace function public.push_retry_friend_cheer(p_user uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.friend_cheer_pushes set last_sent_at = null,
    due_at = case when tries < 3 then last_sent_at + interval '15 minutes' end
  where user_id = p_user and due_at is null and last_sent_at is not null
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
      or exists (select 1 from public.friend_cheer_pushes where due_at <= now())
$$;

-- ---------- permisos ----------
revoke all on function public.friend_cheer_push_due(uuid, timestamptz),
  public.friend_cheers_to_push(uuid, bigint, timestamptz), public.queue_friend_cheer_push(),
  public.push_work_pending() from public, anon, authenticated, service_role;
revoke all on function public.push_claim_friend_cheers(integer, timestamptz),
  public.push_retry_friend_cheer(uuid) from public, anon, authenticated;
grant execute on function public.push_claim_friend_cheers(integer, timestamptz),
  public.push_retry_friend_cheer(uuid) to service_role;
revoke all on function public.get_received_cheers() from public, anon;
grant execute on function public.get_received_cheers() to authenticated;
