-- Los ítems de PolyGo Plus (skin Diamante, marco Plus, fondo Plus Diamante…) quedan PARA SIEMPRE a
-- quien tuvo Plus. Antes se usaban sólo con Plus activo y, al vencer, reconcile_plus_cosmetics los
-- sacaba (suspended_cosmetics) y los devolvía al renovar.
--
--  * grant_plus_cosmetics(p_user): con Plus activo, copia a user_cosmetics (source 'plus') todos los
--    ítems Plus disponibles. Corre desde reconcile_plus_cosmetics, que ya dispara el trigger de
--    user_entitlements en cada alta/renovación/cambio: un ítem Plus nuevo lo recibe quien renueve.
--  * cosmetic_unlocked: 'plus' = Plus activo O ya es tuyo.
--  * reconcile_plus_cosmetics: sólo suspende un ítem Plus que NO es tuyo (con esto, ninguno de los que
--    se pueden equipar), y devuelve lo suspendido si ahora está desbloqueado (con o sin Plus).
--  * Relleno: quien tiene o tuvo una fila de Plus (pagó alguna vez) recibe los ítems y se le devuelve
--    lo que se le había sacado.
-- Espejo en la app: src/features/cosmetics/state.ts (isUnlocked).

alter table public.user_cosmetics
  drop constraint user_cosmetics_source_check,
  add constraint user_cosmetics_source_check check (source in
    ('polys', 'season', 'premium', 'gift', 'referral', 'event', 'streak', 'course', 'plus'));

create or replace function public.grant_plus_cosmetics(p_user uuid, p_force boolean default false)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_force or public.has_plus(p_user) then
    insert into public.user_cosmetics (user_id, item_id, source)
    select p_user, i.id, 'plus' from public.cosmetic_items i
    where i.source = 'plus' and i.is_available
    on conflict do nothing;
  end if;
end;
$$;
revoke all on function public.grant_plus_cosmetics(uuid, boolean) from public, anon, authenticated;

create or replace function public.cosmetic_unlocked(p_user uuid, p_item_id text)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  item public.cosmetic_items;
begin
  select * into item from public.cosmetic_items where id = p_item_id;
  if not found or not item.is_available then
    return false;
  end if;
  return case item.source
    when 'free' then true
    when 'rank' then exists (
      select 1 from public.player_ratings r
      join public.profiles p on p.id = r.user_id and p.target_language = r.language_code
      where r.user_id = p_user and r.wins > 0)
    when 'plus' then public.has_plus(p_user) or exists (
      select 1 from public.user_cosmetics uc where uc.user_id = p_user and uc.item_id = item.id)
    else exists (
      select 1 from public.user_cosmetics uc where uc.user_id = p_user and uc.item_id = item.id)
  end;
end;
$$;

create or replace function public.reconcile_plus_cosmetics(p_user uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  prof public.profiles;
  plus boolean := public.has_plus(p_user);
  suspended jsonb;
  done_s jsonb := '[]'::jsonb;
  done_r jsonb := '[]'::jsonb;
  slot text;
  current_id text;
  saved text;
begin
  select * into prof from public.profiles where id = p_user for update;
  if not found then
    return jsonb_build_object('suspended', done_s, 'restored', done_r);
  end if;
  -- Con Plus activo, todo lo de Plus pasa a ser tuyo (para siempre).
  if plus then
    perform public.grant_plus_cosmetics(p_user);
  end if;
  suspended := prof.suspended_cosmetics;
  foreach slot in array array['avatar', 'frame', 'background'] loop
    current_id := case slot when 'avatar' then prof.avatar_id
                            when 'frame' then prof.frame_id
                            else prof.background_id end;
    saved := suspended ->> slot;
    if not plus and current_id is not null and exists (
         select 1 from public.cosmetic_items i where i.id = current_id and i.source = 'plus')
       and not exists (
         select 1 from public.user_cosmetics uc where uc.user_id = p_user and uc.item_id = current_id) then
      suspended := suspended || jsonb_build_object(slot, current_id);
      done_s := done_s || to_jsonb(current_id);
      if slot = 'avatar' then
        update public.profiles set avatar_id = 'bolt' where id = p_user;
      elsif slot = 'frame' then
        update public.profiles set frame_id = null where id = p_user;
      else
        update public.profiles set background_id = null where id = p_user;
      end if;
    elsif saved is not null and public.cosmetic_unlocked(p_user, saved) then
      -- Sólo si el lugar quedó como lo dejamos (no pisar algo que eligió después).
      if (slot = 'avatar' and current_id = 'bolt') or (slot <> 'avatar' and current_id is null) then
        if slot = 'avatar' then
          update public.profiles set avatar_id = saved where id = p_user;
        elsif slot = 'frame' then
          update public.profiles set frame_id = saved where id = p_user;
        else
          update public.profiles set background_id = saved where id = p_user;
        end if;
        done_r := done_r || to_jsonb(saved);
      end if;
      suspended := suspended - slot;
    end if;
  end loop;
  update public.profiles set suspended_cosmetics = suspended where id = p_user;
  return jsonb_build_object('suspended', done_s, 'restored', done_r);
end;
$$;

-- ---------- relleno: quien pagó Plus alguna vez ----------
do $fill$
declare
  u uuid;
begin
  for u in select distinct e.user_id from public.user_entitlements e
           join public.profiles p on p.id = e.user_id
           where e.entitlement = 'plus' and e.starts_at <= now() loop
    perform public.grant_plus_cosmetics(u, true);
    perform public.reconcile_plus_cosmetics(u);
  end loop;
end
$fill$;
