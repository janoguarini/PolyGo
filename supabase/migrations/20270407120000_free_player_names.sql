-- Nombres de jugador más libres y un solo nombre para todo.
--
-- Antes: username sólo admitía ^[a-z0-9_]{3,20}$ y el nombre editable del perfil (display_name) iba por
-- separado: cambiarlo no cambiaba lo que veían los demás en partidas, clasificación y amigos.
-- Ahora: de 2 a 20 caracteres con mayúsculas, espacios, tildes, otros alfabetos, símbolos y emojis. Sin
-- repetidos (Jano y jano son el mismo) y sin caracteres invisibles. username y display_name valen
-- siempre lo mismo (trigger profiles_sync_name): las apps publicadas, que editan display_name, también
-- cambian el nombre en todos lados.

-- ---------- reglas ----------

-- Nombre listo para guardar: sin caracteres invisibles o de control, espacios simples y sin tildes
-- apiladas («zalgo»). Igual que cleanPlayerName en shared/profile.ts. Los selectores y uniones de
-- emojis (FE0F, 200D) se conservan.
create or replace function public.clean_player_name(p_name text)
returns text
language sql
immutable
parallel safe
set search_path = ''
as $$
  select btrim(
    regexp_replace(
      regexp_replace(
        regexp_replace(
          normalize(coalesce(p_name, ''), NFC),
          '[\u0009-\u000D\u0020\u0085\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+', ' ', 'g'),
        '[\u0001-\u001F\u007F-\u009F\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180B-\u180F\u200B\u200C\u200E\u200F\u202A-\u202E\u2060-\u206F\u2800\u3164\uFEFF\uFFA0\uFFF0-\uFFFD]', '', 'g'),
      '([\u0300-\u036F]{2})[\u0300-\u036F]+', '\1', 'g'));
$$;

-- Con qué se compara si dos nombres son el mismo: sin distinguir mayúsculas ni variantes de un carácter.
-- Sin nombre devuelve null: las cuentas que no terminaron el registro no chocan entre sí en el índice.
create or replace function public.player_name_key(p_name text)
returns text
language sql
immutable
parallel safe
set search_path = ''
as $$
  select lower(regexp_replace(normalize(p_name, NFKC), '[\u200D\uFE0E\uFE0F]', '', 'g'));
$$;

-- Para buscar: además, sin tildes ni espacios («martin g» encuentra «Martín G»).
create or replace function public.player_search_key(p_name text)
returns text
language sql
immutable
parallel safe
set search_path = ''
as $$
  select regexp_replace(normalize(public.player_name_key(p_name), NFD), '[\u0300-\u036F\s]', '', 'g');
$$;

create or replace function public.is_valid_player_name(p_name text)
returns boolean
language sql
immutable
parallel safe
set search_path = ''
as $$
  select p_name is not null
     and p_name = public.clean_player_name(p_name)
     and char_length(p_name) between 2 and 20
     and btrim(public.player_name_key(p_name)) <> '';
$$;

-- El CHECK y el índice se evalúan con los permisos de quien actualiza su perfil.
revoke all on function public.clean_player_name(text) from public, anon;
revoke all on function public.player_name_key(text) from public, anon;
revoke all on function public.player_search_key(text) from public, anon;
revoke all on function public.is_valid_player_name(text) from public, anon;
grant execute on function public.clean_player_name(text) to authenticated, service_role;
grant execute on function public.player_name_key(text) to authenticated, service_role;
grant execute on function public.player_search_key(text) to authenticated, service_role;
grant execute on function public.is_valid_player_name(text) to authenticated, service_role;

alter table public.profiles drop constraint profiles_username_check;
alter table public.profiles add constraint profiles_username_check
  check (username is null or public.is_valid_player_name(username));
create unique index profiles_username_key_ci on public.profiles (public.player_name_key(username));

-- ---------- un solo nombre ----------

create or replace function public.profiles_sync_name()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.username is distinct from old.username then
    if new.username is null then
      return new;
    end if;
    new.username := public.clean_player_name(new.username);
  elsif new.display_name is distinct from old.display_name and old.username is not null then
    new.username := public.clean_player_name(new.display_name);
  else
    return new;
  end if;

  if not public.is_valid_player_name(new.username) then
    raise exception 'username_invalid' using errcode = '22023';
  end if;
  if exists (
    select 1 from public.profiles p
    where public.player_name_key(p.username) = public.player_name_key(new.username)
      and p.id <> new.id
  ) then
    raise exception 'username_taken' using errcode = '23505';
  end if;
  new.display_name := new.username;
  return new;
end;
$$;
revoke all on function public.profiles_sync_name() from public, anon, authenticated;

create trigger profiles_sync_name
  before update of username, display_name on public.profiles
  for each row execute function public.profiles_sync_name();

-- Quien ya se había puesto otro nombre en el perfil pasa a llamarse así en todos lados; si no es válido
-- o está ocupado, queda el del registro.
do $$
declare
  r record;
begin
  for r in
    select id, username, display_name from public.profiles
    where username is not null and display_name is distinct from username
    order by created_at
  loop
    begin
      update public.profiles set username = coalesce(r.display_name, r.username) where id = r.id;
      -- Sólo cambiaba el nombre visible (p. ej. era nulo): username no se movió y el trigger no actuó.
      update public.profiles set display_name = username
        where id = r.id and display_name is distinct from username;
    exception when unique_violation or invalid_parameter_value then
      update public.profiles set display_name = r.username where id = r.id;
    end;
  end loop;
end;
$$;

-- ---------- registro y búsqueda ----------

create or replace function public.is_username_available(p_username text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_valid_player_name(public.clean_player_name(p_username))
     and not exists (
       select 1 from public.profiles
       where public.player_name_key(username) = public.player_name_key(public.clean_player_name(p_username))
         and id <> coalesce(auth.uid(), '00000000-0000-0000-0000-000000000000'::uuid)
     );
$$;

create or replace function public.complete_onboarding(
  p_username text,
  p_avatar_id text,
  p_target_language text,
  p_start_level text,
  p_daily_goal_minutes smallint
)
returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  normalized text := public.clean_player_name(p_username);
  result public.profiles;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if not exists (select 1 from public.languages
                 where code = p_target_language and content_status = 'available') then
    raise exception 'language_unavailable' using errcode = '22023';
  end if;
  if not exists (select 1 from public.curriculum_units
                 where language_code = p_target_language and level = p_start_level and is_published) then
    raise exception 'level_unavailable' using errcode = '22023';
  end if;
  -- Válido y sin repetir: lo controla el trigger profiles_sync_name.

  update public.profiles set
    username = normalized,
    display_name = coalesce(display_name, normalized),
    avatar_id = p_avatar_id,
    target_language = p_target_language,
    start_level = p_start_level,
    daily_goal_minutes = p_daily_goal_minutes,
    onboarding_completed_at = coalesce(onboarding_completed_at, now())
  where id = uid
  returning * into result;

  if result.id is null then
    raise exception 'profile_not_found' using errcode = 'P0002';
  end if;

  if exists (select 1 from public.languages where code = p_target_language and ranked_available)
     and not exists (select 1 from public.player_ratings
                     where user_id = uid and language_code = p_target_language) then
    insert into public.player_ratings (user_id, language_code) values (uid, p_target_language);
    insert into public.rating_history (user_id, language_code, season_id, reason, rating_before, rating_after)
    select uid, p_target_language, s.id, 'initial', 100, 100
    from (select 1) as one
    left join public.seasons s on s.status = 'active';
  end if;
  return result;
end;
$$;

create or replace function public.complete_onboarding_v2(
  p_username text,
  p_avatar_id text,
  p_course_code text,
  p_start_level text,
  p_daily_goal_minutes smallint,
  p_interface_language text,
  p_placement_level text default null
)
returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  normalized text := public.clean_player_name(p_username);
  course public.courses;
  result public.profiles;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select * into course from public.courses where code = p_course_code;
  if not found or not exists (
    select 1 from public.languages
    where code = course.target_language and coalesce(course.status, content_status) = 'available'
  ) then
    raise exception 'course_unavailable' using errcode = '22023';
  end if;
  if not exists (select 1 from public.curriculum_units
                 where course_code = course.code and level = p_start_level
                   and is_published) then
    raise exception 'level_unavailable' using errcode = '22023';
  end if;
  if p_interface_language is null or p_interface_language not in ('es', 'en', 'pt-BR', 'it', 'fr') then
    raise exception 'interface_language_invalid' using errcode = '22023';
  end if;
  if p_placement_level is not null
     and p_placement_level not in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2') then
    raise exception 'placement_level_invalid' using errcode = '22023';
  end if;
  -- Válido y sin repetir: lo controla el trigger profiles_sync_name.

  update public.profiles set
    username = normalized,
    display_name = coalesce(display_name, normalized),
    avatar_id = p_avatar_id,
    active_course_code = course.code,
    interface_language = p_interface_language,
    start_level = case when p_start_level in ('A1', 'A2') then p_start_level else start_level end,
    daily_goal_minutes = p_daily_goal_minutes,
    onboarding_completed_at = coalesce(onboarding_completed_at, now())
  where id = uid
  returning * into result;
  if result.id is null then
    raise exception 'profile_not_found' using errcode = 'P0002';
  end if;

  insert into public.user_courses (
    user_id, course_code, start_level, placement_level, placement_completed_at, last_selected_at
  ) values (
    uid, course.code, p_start_level, p_placement_level,
    case when p_placement_level is null then null else now() end, now()
  )
  on conflict (user_id, course_code) do update set
    start_level = excluded.start_level,
    placement_level = coalesce(excluded.placement_level, public.user_courses.placement_level),
    placement_completed_at = coalesce(excluded.placement_completed_at,
                                      public.user_courses.placement_completed_at),
    last_selected_at = now();

  if exists (select 1 from public.languages
             where code = course.target_language and ranked_available)
     and not exists (select 1 from public.player_ratings
                     where user_id = uid and language_code = course.target_language) then
    insert into public.player_ratings (user_id, language_code) values (uid, course.target_language);
    insert into public.rating_history (user_id, language_code, season_id, reason, rating_before, rating_after)
    select uid, course.target_language, s.id, 'initial', 100, 100
    from (select 1) as one
    left join public.seasons s on s.status = 'active';
  end if;
  return result;
end;
$$;

-- Igual que antes, pero la búsqueda ignora mayúsculas, tildes y espacios.
create or replace function public.search_players(p_query text)
returns table (
  user_id uuid,
  username text,
  avatar_id text,
  avatar_path text,
  frame_id text,
  rating integer,
  placed boolean,
  state text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  raw text := upper(regexp_replace(coalesce(p_query, ''), '\s', '', 'g'));
  code text;
  q text := public.player_search_key(ltrim(btrim(coalesce(p_query, '')), '@'));
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if raw ~ '^PG-?[A-Z0-9]{6}$' then
    code := 'PG-' || right(raw, 6);
  elsif length(q) < 2 then
    return;
  end if;

  return query
  select p.id, p.username, p.avatar_id, p.avatar_path, p.frame_id,
    r.rating, coalesce(r.wins, 0) > 0, public.friendship_state(uid, p.id)
  from public.profiles p
  left join public.player_ratings r on r.user_id = p.id and r.language_code = p.target_language
  where p.id <> uid
    and p.username is not null
    and p.onboarding_completed_at is not null
    and (case when code is not null then p.public_code = code
              else left(public.player_search_key(p.username), length(q)) = q end)
    and not public.is_blocked_between(uid, p.id)
  order by public.player_search_key(p.username) = q desc, length(p.username), p.username
  limit 20;
end;
$$;
