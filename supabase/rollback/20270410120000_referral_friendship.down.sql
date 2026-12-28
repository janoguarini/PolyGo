-- Deshace 20270410120000_referral_friendship: claim_referral vuelve a sólo registrar la invitación.
-- Las amistades ya creadas quedan (cada uno puede sacar al otro desde la app).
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

  perform public.refresh_referrals(referrer.id);
  return jsonb_build_object(
    'referrer_username', referrer.username,
    'status', (select status from public.referral_attributions where invitee_id = uid));
end;
$$;
drop function if exists public.befriend_referrer(uuid, uuid);
