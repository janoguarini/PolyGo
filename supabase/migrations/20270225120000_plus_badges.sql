-- Distintivo de PolyGo Plus en la tabla de posiciones (capa 4 del análisis post-partida).
--
-- get_plus_members(p_ids): de esos jugadores (hasta 200, los de la lista que se está mostrando),
-- cuáles tienen Plus activo ahora (has_plus). Sólo el sí/no, para dibujar la corona junto al nombre:
-- ni fechas, ni plan, ni compras. Igual que get_profile_frames, sólo con sesión iniciada.
--
-- Rollback: supabase/rollback/20270225120000_plus_badges.down.sql
-- ESTADO: APLICADA en producción 2026-12-05 (apply_migration plus_badges, historial 227).

create or replace function public.get_plus_members(p_ids uuid[])
returns setof uuid
language sql
stable
security definer
set search_path = ''
as $$
  select distinct u.id
  from unnest(p_ids[1:200]) as u(id)
  where (select auth.uid()) is not null
    and public.has_plus(u.id);
$$;

revoke all on function public.get_plus_members(uuid[]) from public, anon;
grant execute on function public.get_plus_members(uuid[]) to authenticated;
