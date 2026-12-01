-- Deshace 20270213120000_plus_cosmetics_forever: los ítems Plus vuelven a pedir Plus activo.
-- Ojo: borra las filas source 'plus' de user_cosmetics (quien no tenga Plus activo los pierde; el
-- próximo cambio de user_entitlements los suspende con reconcile_plus_cosmetics).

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
    when 'plus' then public.has_plus(p_user)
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
  suspended := prof.suspended_cosmetics;
  foreach slot in array array['avatar', 'frame', 'background'] loop
    current_id := case slot when 'avatar' then prof.avatar_id
                            when 'frame' then prof.frame_id
                            else prof.background_id end;
    saved := suspended ->> slot;
    if not plus and current_id is not null and exists (
         select 1 from public.cosmetic_items i where i.id = current_id and i.source = 'plus') then
      suspended := suspended || jsonb_build_object(slot, current_id);
      done_s := done_s || to_jsonb(current_id);
      if slot = 'avatar' then
        update public.profiles set avatar_id = 'bolt' where id = p_user;
      elsif slot = 'frame' then
        update public.profiles set frame_id = null where id = p_user;
      else
        update public.profiles set background_id = null where id = p_user;
      end if;
    elsif plus and saved is not null then
      -- Sólo si el lugar quedó como lo dejamos (no pisar algo que eligió después).
      if (slot = 'avatar' and current_id = 'bolt') or (slot <> 'avatar' and current_id is null) then
        if public.cosmetic_unlocked(p_user, saved) then
          if slot = 'avatar' then
            update public.profiles set avatar_id = saved where id = p_user;
          elsif slot = 'frame' then
            update public.profiles set frame_id = saved where id = p_user;
          else
            update public.profiles set background_id = saved where id = p_user;
          end if;
          done_r := done_r || to_jsonb(saved);
        end if;
      end if;
      suspended := suspended - slot;
    end if;
  end loop;
  update public.profiles set suspended_cosmetics = suspended where id = p_user;
  return jsonb_build_object('suspended', done_s, 'restored', done_r);
end;
$$;

drop function if exists public.grant_plus_cosmetics(uuid, boolean);

delete from public.user_cosmetics where source = 'plus';

alter table public.user_cosmetics
  drop constraint user_cosmetics_source_check,
  add constraint user_cosmetics_source_check check (source in
    ('polys', 'season', 'premium', 'gift', 'referral', 'event', 'streak', 'course'));
