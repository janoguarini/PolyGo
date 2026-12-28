-- =====================================================================
-- Usar un código de invitación también los hace amigos en la app.
--
-- ESTADO: APLICADA en producción el 2026-12-27.
--
-- Antes claim_referral sólo registraba la atribución (premios): quien invitó y quien llegó tenían que
-- buscarse y mandarse solicitud. Ahora la amistad queda aceptada al canjear el código: uno lo compartió
-- y el otro lo usó. Funciona con las apps ya publicadas (misma función, misma firma).
--
-- Sólo pasa una vez, en el canje: si después uno saca o bloquea al otro, nada los vuelve a unir. No se
-- crea la amistad si hay un bloqueo, si ya se habían rechazado o sacado, o si alguno llegó al límite de
-- amigos; en esos casos la invitación cuenta igual para los premios.
--
-- La respuesta suma 'friends' (si quedaron amigos). Las atribuciones anteriores no se tocan.
-- Rollback: supabase/rollback/20270410120000_referral_friendship.down.sql
-- =====================================================================

/** Amistad directa entre quien llegó con un código y quien lo compartió. Devuelve si son amigos. */
create or replace function public.befriend_referrer(p_invitee uuid, p_referrer uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.are_friends(p_invitee, p_referrer) then
    return true;
  end if;
  if public.is_blocked_between(p_invitee, p_referrer)
     or public.friend_count(p_invitee) >= public.friend_limit()
     or public.friend_count(p_referrer) >= public.friend_limit() then
    return false;
  end if;
  -- Una fila por par, en cualquier sentido (friendships_pair_idx). Una solicitud pendiente se acepta;
  -- una rechazada o sacada queda como está.
  insert into public.friendships (requester_id, addressee_id, status, responded_at)
  values (p_invitee, p_referrer, 'accepted', now())
  on conflict do nothing;
  update public.friendships set status = 'accepted', responded_at = now(), updated_at = now()
  where status = 'pending'
    and ((requester_id = p_invitee and addressee_id = p_referrer)
      or (requester_id = p_referrer and addressee_id = p_invitee));
  return public.are_friends(p_invitee, p_referrer);
end;
$$;

revoke all on function public.befriend_referrer(uuid, uuid) from public, anon, authenticated;

/** Igual que en 20261222120100_referrals, más la amistad y 'friends' en la respuesta. */
create or replace function public.claim_referral(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  code text := public.normalize_invite_code(p_code);
  me public.profiles;
  referrer public.profiles;
  days integer := (public.referral_config() ->> 'attributionWindowDays')::int;
  now_friends boolean;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if code is null then
    raise exception 'invalid_code' using errcode = '22023';
  end if;
  select * into referrer from public.profiles where public_code = code;
  if not found or referrer.username is null or referrer.onboarding_completed_at is null then
    raise exception 'invalid_code' using errcode = '22023';
  end if;
  if referrer.id = uid then
    raise exception 'self_referral' using errcode = '22023';
  end if;
  select * into me from public.profiles where id = uid;
  if exists (select 1 from public.referral_attributions where invitee_id = uid) then
    raise exception 'already_attributed' using errcode = '22023';
  end if;
  if me.created_at < now() - make_interval(days => days) then
    raise exception 'attribution_window_closed' using errcode = '22023';
  end if;
  -- El referente tiene que existir desde antes: dos cuentas viejas no pueden invitarse entre sí.
  if referrer.created_at >= me.created_at then
    raise exception 'referral_not_eligible' using errcode = '22023';
  end if;

  begin
    insert into public.referral_attributions (invitee_id, referrer_id, code)
    values (uid, referrer.id, code);
  exception when unique_violation then
    raise exception 'already_attributed' using errcode = '22023';
  end;

  now_friends := public.befriend_referrer(uid, referrer.id);
  perform public.refresh_referrals(referrer.id);
  return jsonb_build_object(
    'referrer_username', referrer.username,
    'status', (select status from public.referral_attributions where invitee_id = uid),
    'friends', now_friends);
end;
$$;
