-- ad_rewards.reason admite 'claimed_instantly': el SSV de Google que confirma un video ya canjeado
-- al instante por la app (20270210120000_ad_energy_instant). Sin esto, grant_ad_energy fallaba al
-- registrar la confirmación y Google reintentaba el callback.

alter table public.ad_rewards drop constraint if exists ad_rewards_reason_check;
alter table public.ad_rewards add constraint ad_rewards_reason_check
  check (reason = any (array['granted', 'daily_limit', 'full', 'plus', 'ad_free', 'claimed_instantly']));
