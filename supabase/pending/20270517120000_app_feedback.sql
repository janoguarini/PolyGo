-- =====================================================================
-- Ajustes → «Ayuda»: la gente avisa un error o sugiere una mejora, y el panel de administración los lee.
--
-- ESTADO: APLICADA en producción 2027-01-01 (historial 361). Vuelta atrás: supabase/rollback/20270517120000_app_feedback.down.sql
--
-- Compatibilidad: sólo agrega. Las apps 1.0.x no cambian. La app nueva sin esta migración abre el correo con
-- el mensaje ya escrito. Requiere 20270102120000_superadmin_no_mfa (admin.assert_superadmin).
-- =====================================================================

-- Al borrar la cuenta se borran sus mensajes.
create table if not exists public.app_feedback (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null check (kind in ('bug', 'idea')),
  message text not null check (char_length(message) between 3 and 1000),
  platform text,
  app_version text,
  language text,
  created_at timestamptz not null default now(),
  done_at timestamptz
);
create index if not exists app_feedback_user_idx on public.app_feedback (user_id, created_at desc);
create index if not exists app_feedback_open_idx on public.app_feedback (id desc) where done_at is null;
alter table public.app_feedback enable row level security;
revoke all on public.app_feedback from public, anon, authenticated;

/** Hasta 10 por día y persona. Los datos del teléfono son sólo informativos: se recortan y no se validan. */
create or replace function public.send_app_feedback(
  p_kind text, p_message text, p_platform text default null, p_version text default null,
  p_language text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  msg text := btrim(coalesce(p_message, ''), E' \t\r\n');
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if p_kind is null or p_kind not in ('bug', 'idea') or char_length(msg) not between 3 and 1000 then
    raise exception 'feedback_invalid' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtext('app_feedback:' || uid));
  if (select count(*) from public.app_feedback f
      where f.user_id = uid and f.created_at > now() - interval '24 hours') >= 10 then
    raise exception 'feedback_limit' using errcode = '22023';
  end if;
  insert into public.app_feedback (user_id, kind, message, platform, app_version, language)
  values (uid, p_kind, msg, left(p_platform, 20), left(p_version, 20), left(p_language, 10));
end;
$$;

/** Panel: los 100 últimos pendientes o vistos, y cuántos hay sin ver. */
create or replace function public.admin_feedback(p_done boolean default false)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform admin.assert_superadmin('feedback');
  return jsonb_build_object(
    'open', (select count(*) from public.app_feedback where done_at is null),
    'items', (select coalesce(jsonb_agg(to_jsonb(x) order by x.id desc), '[]')
              from (select f.id, f.user_id, p.username, f.kind, f.message, f.platform, f.app_version,
                      f.language, f.created_at
                    from public.app_feedback f join public.profiles p on p.id = f.user_id
                    where (f.done_at is not null) = p_done
                    order by f.id desc limit 100) x));
end;
$$;

/** Panel: marcar uno como visto, o devolverlo a pendientes. */
create or replace function public.admin_feedback_done(p_id bigint, p_done boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform admin.assert_superadmin('feedback_done', jsonb_build_object('id', p_id, 'done', p_done));
  update public.app_feedback set done_at = case when p_done then now() end where id = p_id;
end;
$$;

revoke all on function public.send_app_feedback(text, text, text, text, text),
  public.admin_feedback(boolean), public.admin_feedback_done(bigint, boolean) from public, anon;
grant execute on function public.send_app_feedback(text, text, text, text, text),
  public.admin_feedback(boolean), public.admin_feedback_done(bigint, boolean) to authenticated;
