-- Rollback de 20270227120000_friend_missions_pay: vuelve a las misiones de Amigos sin Polys (Polys v2, D3).

create or replace function public.get_friend_daily_missions(p_time_zone text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  day_start timestamptz := public.local_day_start(p_time_zone);
  day_ref text := to_char(now() at time zone public.safe_time_zone(p_time_zone), 'YYYY-MM-DD');
  v2 boolean := public.poly_v2_active();
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  return jsonb_build_object(
    'date', day_ref,
    'ends_at', floor(extract(epoch from day_start + interval '1 day') * 1000)::bigint,
    'challenges', (
      select jsonb_agg(jsonb_build_object(
          'id', cfg ->> 'id',
          'target', (cfg ->> 'target')::int,
          'reward', case when v2 then 0 else (cfg ->> 'reward')::int end,
          'progress', least(public.friend_challenge_progress(uid, cfg ->> 'id', day_start),
                            (cfg ->> 'target')::int),
          'claimed', exists (select 1 from public.poly_transactions t
                             where t.user_id = uid and t.reason = 'friend_challenge'
                               and t.ref = (cfg ->> 'id') || ':' || day_ref),
          'friends_done', done.total,
          'friends', done.sample) order by ord)
      from jsonb_array_elements(public.friend_daily_config()) with ordinality as x (cfg, ord)
      cross join lateral (
        select count(*)::int as total,
          coalesce(jsonb_path_query_array(
            jsonb_agg(jsonb_build_object('user_id', p.id, 'username', p.username,
              'avatar_id', p.avatar_id, 'avatar_path', p.avatar_path) order by p.username),
            '$[0 to 4]'), '[]'::jsonb) as sample
        from public.friend_ids(uid) fr
        join public.profiles p on p.id = fr.friend_id
        where fr.open_stats
          and public.friend_challenge_progress(fr.friend_id, cfg ->> 'id', day_start)
              >= (cfg ->> 'target')::int
      ) done));
end;
$$;

create or replace function public.claim_friend_daily_mission(p_id text, p_time_zone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  cfg jsonb;
  credited integer;
  v_ref text;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  select c into cfg from jsonb_array_elements(public.friend_daily_config()) c where c ->> 'id' = p_id;
  if cfg is null then
    raise exception 'challenge_not_found' using errcode = 'P0002';
  end if;
  if public.friend_challenge_progress(uid, p_id, public.local_day_start(p_time_zone))
     < (cfg ->> 'target')::int then
    raise exception 'challenge_incomplete' using errcode = '22023';
  end if;
  v_ref := p_id || ':' || to_char(now() at time zone public.safe_time_zone(p_time_zone), 'YYYY-MM-DD');
  if public.poly_v2_active() then
    -- Queda cumplida (la marca es la fila del registro), sin Polys.
    insert into public.poly_transactions (user_id, amount, reason, ref)
    values (uid, 0, 'friend_challenge', v_ref)
    on conflict do nothing;
    if not found then
      raise exception 'already_claimed' using errcode = '22023';
    end if;
    credited := 0;
  else
    credited := public.poly_credit(uid, (cfg ->> 'reward')::int, 'friend_challenge', v_ref);
    if credited = 0 then
      raise exception 'already_claimed' using errcode = '22023';
    end if;
  end if;
  return jsonb_build_object('polys', credited,
    'balance', coalesce((select balance from public.poly_wallets where user_id = uid), 0));
end;
$$;

revoke all on function public.get_friend_daily_missions(text) from public, anon;
grant execute on function public.get_friend_daily_missions(text) to authenticated;
revoke all on function public.claim_friend_daily_mission(text, text) from public, anon;
grant execute on function public.claim_friend_daily_mission(text, text) to authenticated;
