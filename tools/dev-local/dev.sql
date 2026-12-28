-- Sólo del entorno local: cuentas con contraseña y «pasar al día siguiente». Nunca es una migración.
create schema if not exists dev;
revoke all on schema dev from public;

create table if not exists dev.accounts (
  user_id uuid primary key references auth.users (id) on delete cascade,
  password_hash text not null
);

do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'authenticator') then
    create role authenticator login noinherit;
  end if;
end $$;
grant anon, authenticated, service_role to authenticator;

-- PostgREST pasa el usuario en request.jwt.claims (JSON); las pruebas, en request.jwt.claim.sub.
create or replace function auth.uid() returns uuid language sql stable as $$
  select coalesce(
    nullif(current_setting('request.jwt.claim.sub', true), ''),
    nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub')::uuid
$$;
create or replace function auth.role() returns text language sql stable as $$
  select coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role', current_user::text)
$$;
create or replace function auth.jwt() returns jsonb language sql stable as $$
  select coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb, '{}'::jsonb)
$$;
grant execute on all functions in schema auth to anon, authenticated, service_role;

-- Corre `p_days` hacia atrás todas las fechas de una cuenta. Para la base, es como si hubieran pasado.
create or replace function dev.next_day(p_user uuid, p_days integer default 1)
returns integer
language plpgsql
as $$
declare
  r record;
  n integer;
  total integer := 0;
begin
  -- Sin disparadores: algunas tablas son de sólo agregar y no se están editando datos reales.
  perform set_config('session_replication_role', 'replica', true);
  for r in
    select c.oid::regclass as tbl,
           case when c.relname = 'profiles' then 'id' else 'user_id' end as owner,
           string_agg(format('%1$I = %1$I - interval ''%2$s days''', a.attname, p_days), ', ')
             filter (where a.atttypid = 'timestamptz'::regtype) as sets,
           -- Un día en una clave única chocaría con el de al lado: van lejos ya corridos, y vuelven.
           string_agg(format('%1$I = %1$I - %2$s', a.attname, 100000 + p_days), ', ')
             filter (where a.atttypid = 'date'::regtype) as away,
           string_agg(format('%1$I = %1$I + 100000', a.attname), ', ')
             filter (where a.atttypid = 'date'::regtype) as back
      from pg_class c
      join pg_namespace ns on ns.oid = c.relnamespace and ns.nspname = 'public'
      join pg_attribute a on a.attrelid = c.oid and a.attnum > 0 and not a.attisdropped
       and a.attgenerated = '' and a.atttypid in ('date'::regtype, 'timestamptz'::regtype)
     where c.relkind = 'r'
       and exists (select 1 from pg_attribute o where o.attrelid = c.oid and o.atttypid = 'uuid'::regtype
                     and not o.attisdropped
                     and o.attname = case when c.relname = 'profiles' then 'id' else 'user_id' end)
     group by c.oid, c.relname
  loop
    if r.away is not null then
      execute format('update %s set %s where %I = $1', r.tbl, r.away, r.owner) using p_user;
    end if;
    n := 0;
    if r.sets is not null then
      execute format('update %s set %s where %I = $1', r.tbl, r.sets, r.owner) using p_user;
      get diagnostics n = row_count;
    end if;
    if r.back is not null then
      execute format('update %s set %s where %I = $1', r.tbl, r.back, r.owner) using p_user;
    end if;
    total := total + n;
  end loop;
  -- Las partidas no tienen user_id: se corren las que jugó.
  update public.battles b set
    created_at = b.created_at - make_interval(days => p_days),
    started_at = b.started_at - make_interval(days => p_days),
    ended_at = b.ended_at - make_interval(days => p_days)
   where exists (select 1 from public.battle_players p where p.battle_id = b.id and p.user_id = p_user);
  return total;
end;
$$;
