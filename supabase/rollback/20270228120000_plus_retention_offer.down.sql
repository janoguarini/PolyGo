-- Rollback de 20270228120000_plus_retention_offer.sql. La app sin estas funciones manda directo a
-- la tienda (no muestra la oferta).
drop function if exists public.claim_plus_retention_offer(text);
drop function if exists public.get_plus_retention_offer();
drop table if exists public.plus_retention_offers;
