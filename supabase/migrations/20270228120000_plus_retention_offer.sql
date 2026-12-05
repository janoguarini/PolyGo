-- Oferta de retención de PolyGo Plus: cuando alguien va a «Gestionar suscripción» para darse de
-- baja, la app le ofrece 50 % de descuento por 3 meses (mensual) o el próximo año (anual) antes de
-- mandarlo a la tienda. UNA VEZ POR CUENTA: sólo cuenta si la aceptó (mostrarla o rechazarla no
-- gasta nada). El descuento lo cobra la tienda (oferta promocional de App Store vía RevenueCat);
-- esta tabla sólo decide si la app la vuelve a ofrecer.
-- Rollback: supabase/rollback/20270228120000_plus_retention_offer.down.sql

create table if not exists public.plus_retention_offers (
  user_id uuid primary key references auth.users (id) on delete cascade,
  product_id text not null,
  accepted_at timestamptz not null default now()
);

alter table public.plus_retention_offers enable row level security;
-- Sin políticas: sólo se toca con las dos funciones de abajo.
revoke all on table public.plus_retention_offers from public, anon, authenticated;

/** ¿La cuenta todavía puede usar la oferta? */
create or replace function public.get_plus_retention_offer()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  return jsonb_build_object(
    'eligible', not exists (select 1 from public.plus_retention_offers o where o.user_id = uid));
end;
$$;

/** Registra que la aceptó (después de que la tienda cobró). Idempotente: devuelve si es nueva. */
create or replace function public.claim_plus_retention_offer(p_product_id text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  inserted integer;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  insert into public.plus_retention_offers (user_id, product_id)
  values (uid, left(coalesce(p_product_id, ''), 100))
  on conflict (user_id) do nothing;
  get diagnostics inserted = row_count;
  return jsonb_build_object('claimed', inserted > 0);
end;
$$;

revoke all on function public.get_plus_retention_offer() from public, anon;
grant execute on function public.get_plus_retention_offer() to authenticated;
revoke all on function public.claim_plus_retention_offer(text) from public, anon;
grant execute on function public.claim_plus_retention_offer(text) to authenticated;
