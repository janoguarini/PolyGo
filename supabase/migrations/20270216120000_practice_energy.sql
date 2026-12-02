-- Práctica libre gasta energía, como una lección (decisión de producto 2026-12-02).
--
-- La Práctica libre se juega en la app (no se registra en el servidor ni cambia los repasos), así que
-- el cobro es una llamada propia al terminarla. Reutiliza consume_lesson_energy: mismo costo
-- (energy_config.lessonCost), misma recarga y con Plus no gasta nada.
--
-- Idempotente por sesión: reintentar la llamada (red lenta, app reabierta) nunca cobra dos veces.
-- Sin energía suficiente: excepción no_energy y no queda nada registrado.
--
-- Rollback: drop function public.consume_practice_energy(uuid); drop table public.practice_energy_charges;

create table if not exists public.practice_energy_charges (
  session_id uuid primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  charged_at timestamptz not null default now()
);

create index if not exists practice_energy_charges_user_idx
  on public.practice_energy_charges (user_id, charged_at desc);

-- Sólo la función (security definer) escribe y lee: sin políticas, nadie más accede.
alter table public.practice_energy_charges enable row level security;
revoke all on table public.practice_energy_charges from public, anon, authenticated;

create or replace function public.consume_practice_energy(p_session_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  inserted uuid;
  energy_left integer;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '42501';
  end if;
  if p_session_id is null then
    raise exception 'invalid_request' using errcode = '22023';
  end if;

  insert into public.practice_energy_charges (session_id, user_id)
  values (p_session_id, uid)
  on conflict (session_id) do nothing
  returning session_id into inserted;

  if inserted is null then
    -- Ya cobrada (o el id es de otra persona): no se cobra de nuevo.
    return jsonb_build_object('duplicate', true, 'energy_left', null);
  end if;

  -- Con Plus devuelve null y no gasta. Sin energía lanza no_energy y revierte el registro de arriba.
  energy_left := public.consume_lesson_energy(uid);
  return jsonb_build_object('duplicate', false, 'energy_left', energy_left);
end;
$$;

revoke all on function public.consume_practice_energy(uuid) from public, anon;
grant execute on function public.consume_practice_energy(uuid) to authenticated;
