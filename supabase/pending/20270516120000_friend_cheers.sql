-- =====================================================================
-- Felicitar a un amigo por lo que logró («Actividad reciente» de la pestaña Amigos).
--
-- ESTADO: APLICADA en producción 2027-01-01 (historial 360), prendida para todos ese mismo día. Vuelta atrás: supabase/rollback/20270516120000_friend_cheers.down.sql
--
-- Partes:
--   1. Interruptor friend_cheers (feature_switches): off, testers u on.
--   2. friend_cheers: quién felicitó a quién y por qué logro. Una sola vez por logro. Sin texto libre y sin premio.
--   3. friend_event_key(): nombre estable de cada logro. null = no se felicita (repasos y amistad nueva).
--   4. get_friend_feed(): lo mismo que get_friend_activity(), con la clave del logro y si ya lo felicité.
--   5. send_friend_cheer(): la base comprueba que ese logro exista y sea de un amigo.
--   6. get_received_cheers() y thank_friend_cheers(): la fila de quien las recibe.
--
-- Compatibilidad: sólo agrega. get_friend_activity() no cambia, así que las apps 1.0.x siguen igual. La app
-- nueva sin esta migración, o con el interruptor apagado, muestra la actividad sin el botón Felicitar.
-- Requiere 20270429120000_ad_gift (feature_switches y feature_on).
-- =====================================================================

-- ---------- 1. interruptor ----------
insert into public.feature_switches (key) values ('friend_cheers') on conflict do nothing;

-- ---------- 2. las felicitaciones ----------
create table if not exists public.friend_cheers (
  id bigint generated always as identity primary key,
  from_user uuid not null references public.profiles (id) on delete cascade,
  to_user uuid not null references public.profiles (id) on delete cascade,
  event_key text not null check (char_length(event_key) <= 200),
  kind text not null,
  -- Para el texto de un aviso futuro: el número o el rating nuevo, y el nombre del logro.
  value integer,
  label text,
  created_at timestamptz not null default now(),
  thanked_at timestamptz,
  unique (from_user, to_user, event_key),
  check (from_user <> to_user)
);
create index if not exists friend_cheers_waiting_idx on public.friend_cheers (to_user, created_at)
  where thanked_at is null;
create index if not exists friend_cheers_to_user_idx on public.friend_cheers (to_user);
alter table public.friend_cheers enable row level security;
revoke all on public.friend_cheers from public, anon, authenticated;

-- ---------- 3. nombre de cada logro ----------
/** Estable: las victorias de la semana siguen siendo el mismo logro aunque el número suba. */
create or replace function public.friend_event_key(
  p_kind text, p_value integer, p_value2 integer, p_label text, p_at timestamptz)
returns text
language sql
stable
set search_path = ''
as $$
  select case p_kind
    when 'rank_up' then 'rank_up:' || p_value2 / 100 || ':' || d.week
    when 'streak' then 'streak:' || p_value || ':' || d.day
    when 'achievement' then 'achievement:' || left(p_label, 180)
    when 'wins_week' then 'wins_week:' || d.week
    when 'lessons_week' then 'lessons_week:' || d.week
  end
  from (select to_char(p_at at time zone 'UTC', 'YYYY-MM-DD') as day,
               to_char(date_trunc('week', p_at at time zone 'UTC'), 'YYYY-MM-DD') as week) d
$$;

-- ---------- 4. lo que ve quien felicita ----------
/** Con el interruptor apagado devuelve las mismas filas con event_key nulo: la app no muestra el botón. */
create or replace function public.get_friend_feed()
returns table (user_id uuid, username text, avatar_id text, avatar_path text, frame_id text, kind text,
  value integer, value2 integer, label text, happened_at timestamptz,
  event_key text, cheered boolean, thanked boolean)
language sql
stable
security definer
set search_path = ''
as $$
  with me as (
    select u.id, public.feature_on('friend_cheers', u.id) as enabled
    from (select (select auth.uid()) as id) u
  )
  select a.user_id, a.username, a.avatar_id, a.avatar_path, a.frame_id, a.kind, a.value, a.value2, a.label,
    a.happened_at, k.event_key, c.id is not null, c.thanked_at is not null
  from public.get_friend_activity() a
  cross join me
  cross join lateral (select case when me.enabled
    then public.friend_event_key(a.kind, a.value, a.value2, a.label, a.happened_at) end as event_key) k
  left join public.friend_cheers c
    on c.from_user = me.id and c.to_user = a.user_id and c.event_key = k.event_key
  order by a.happened_at desc
$$;

-- ---------- 5. felicitar ----------
/** Repetir no hace nada. El logro lo busca la base: la app no puede inventar uno ni felicitar a un extraño. */
create or replace function public.send_friend_cheer(p_user_id uuid, p_event_key text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  e record;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if not public.feature_on('friend_cheers', uid) then
    raise exception 'cheers_off' using errcode = '22023';
  end if;
  select a.kind, a.value, a.value2, a.label into e
  from public.get_friend_activity() a
  where a.user_id = p_user_id
    and public.friend_event_key(a.kind, a.value, a.value2, a.label, a.happened_at) = p_event_key
  order by a.happened_at desc
  limit 1;
  if not found then
    raise exception 'cheer_gone' using errcode = 'P0002';
  end if;
  insert into public.friend_cheers (from_user, to_user, event_key, kind, value, label)
  values (uid, p_user_id, p_event_key, e.kind,
          case when e.kind = 'rank_up' then e.value2 else e.value end, e.label)
  on conflict (from_user, to_user, event_key) do nothing;
end;
$$;

-- ---------- 6. lo que ve el felicitado ----------
/**
 * Felicitaciones de los últimos 7 días sin agradecer, de quienes siguen siendo amigos. null = ninguna o
 * apagado. {last_id, people, kind (la más nueva), faces: hasta 2 personas, la más nueva primero}.
 */
create or replace function public.get_received_cheers()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with me as (
    select u.id from (select (select auth.uid()) as id) u
    where u.id is not null and public.feature_on('friend_cheers', u.id)
  ),
  mine as (
    select c.id, c.from_user, c.kind
    from me
    join public.friend_cheers c on c.to_user = me.id and c.thanked_at is null
      and c.created_at > now() - interval '7 days'
    join public.friend_ids(me.id) f on f.friend_id = c.from_user
    join public.profiles p on p.id = c.from_user and p.username is not null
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
$$;

/** Agradece de una vez las que se vieron: las que entraron después de last_id siguen esperando. */
create or replace function public.thank_friend_cheers(p_last_id bigint)
returns void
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
  update public.friend_cheers c set thanked_at = now()
  where c.to_user = uid and c.thanked_at is null and c.id <= p_last_id
    and c.created_at > now() - interval '7 days'
    and c.from_user in (select f.friend_id from public.friend_ids(uid) f);
end;
$$;

-- ---------- permisos ----------
revoke all on function public.friend_event_key(text, integer, integer, text, timestamptz)
  from public, anon, authenticated;
revoke all on function public.get_friend_feed(), public.send_friend_cheer(uuid, text),
  public.get_received_cheers(), public.thank_friend_cheers(bigint) from public, anon;
grant execute on function public.get_friend_feed(), public.send_friend_cheer(uuid, text),
  public.get_received_cheers(), public.thank_friend_cheers(bigint) to authenticated;
