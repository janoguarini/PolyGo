-- =====================================================================
-- Tokens push-to-start de la Live Activity «Salva tu racha» (docs/STREAK_LOCK_ALERT.md).
--
-- ESTADO: PREPARADA, NO APLICADA. Vive en supabase/pending/ para que nada la aplique sola.
--
-- iOS 17.2+ entrega a la app un token para que el servidor pueda ARRANCAR la Live Activity con la app
-- cerrada. La app lo registra con register_live_activity_token() (src/features/widgets/streakAlertSync.ts:
-- si esta función no existe, la app lo ignora sin romper nada). El envío (APNs, 2 h antes de la
-- medianoche local de cada usuario con el día pendiente) es una función aparte, todavía sin hacer.
--
-- No toca rachas, Ranked ni Polys. Sólo guarda tokens.
-- Rollback: drop function public.register_live_activity_token(text, text);
--           drop table public.live_activity_push_tokens;
-- =====================================================================

create table public.live_activity_push_tokens (
  -- Un token por instalación: si cambia de cuenta en el mismo teléfono, el token pasa a la nueva.
  token text primary key check (char_length(token) between 32 and 256 and token ~ '^[0-9a-fA-F]+$'),
  user_id uuid not null references public.profiles (id) on delete cascade,
  -- Zona del teléfono (validada): el servidor calcula ahí las 22 h locales.
  time_zone text not null,
  updated_at timestamptz not null default now()
);
create index live_activity_push_tokens_user_idx on public.live_activity_push_tokens (user_id);

alter table public.live_activity_push_tokens enable row level security;
revoke all on public.live_activity_push_tokens from anon, authenticated;

/** Registra (o mueve a esta cuenta) el token push-to-start del teléfono. */
create or replace function public.register_live_activity_token(p_token text, p_time_zone text)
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
  if p_token is null or char_length(p_token) not between 32 and 256 or p_token !~ '^[0-9a-fA-F]+$' then
    raise exception 'invalid_token' using errcode = '22023';
  end if;
  insert into public.live_activity_push_tokens (token, user_id, time_zone)
  values (p_token, uid, public.safe_time_zone(p_time_zone))
  on conflict (token) do update
    set user_id = excluded.user_id, time_zone = excluded.time_zone, updated_at = now();
end;
$$;

revoke all on function public.register_live_activity_token(text, text) from public, anon;
grant execute on function public.register_live_activity_token(text, text) to authenticated;
