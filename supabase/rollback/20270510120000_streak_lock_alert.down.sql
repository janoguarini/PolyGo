-- Vuelta atrás de 20270510120000_streak_lock_alert: deja la base como antes. Los teléfonos se vuelven a registrar solos si se aplica otra
-- vez. Antes conviene apagar el interruptor: update public.feature_switches set mode = 'off' where key = 'streak_lock_alert';
create or replace function public.push_work_pending()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.push_sends
                  where status = 'sent' and created_at <= now() - interval '15 minutes')
      or exists (select 1 from public.friend_request_pushes where notified_at is null and due_at <= now())
$$;

create or replace function public.get_learning_summary(p_time_zone text)
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  today date := (now() at time zone public.safe_time_zone(p_time_zone))::date;
  streak int := 0;
  cursor_day date;
  last_day date;
  freezes int;
  pending int := 0;
  active_today boolean;
  mastered_stage int := (public.srs_config() ->> 'masteredStage')::int;
begin
  if uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  freezes := coalesce((select available from public.user_streak_freezes where user_id = uid), 0);
  active_today := exists (select 1 from public.user_daily_activity where user_id = uid and activity_date = today);

  -- Racha: días con estudio, terminando hoy (o ayer si hoy todavía no hubo). Un día cubierto por
  -- un protector no suma pero no corta.
  cursor_day := case when active_today then today else today - 1 end;
  -- Días que faltan desde la última actividad hasta ayer: si los protectores alcanzan, se van a
  -- gastar cuando vuelvas a estudiar (trigger apply_streak_freezes), así que la racha sigue viva.
  if not exists (select 1 from public.user_daily_activity where user_id = uid and activity_date = cursor_day)
     and not exists (select 1 from public.user_frozen_days where user_id = uid and frozen_date = cursor_day) then
    select greatest(
      (select max(activity_date) from public.user_daily_activity where user_id = uid and activity_date < today),
      (select max(frozen_date) from public.user_frozen_days where user_id = uid and frozen_date < today))
    into last_day;
    if last_day is not null and cursor_day - last_day <= freezes then
      pending := cursor_day - last_day;
      cursor_day := last_day;
    end if;
  end if;
  loop
    if exists (select 1 from public.user_daily_activity where user_id = uid and activity_date = cursor_day) then
      streak := streak + 1;
    elsif not exists (select 1 from public.user_frozen_days where user_id = uid and frozen_date = cursor_day) then
      exit;
    end if;
    cursor_day := cursor_day - 1;
  end loop;

  return jsonb_build_object(
    'streak_days', streak,
    'active_today', active_today,
    'streak_freezes', freezes,
    'freeze_pending', pending,
    'frozen_dates', (select coalesce(jsonb_agg(frozen_date order by frozen_date), '[]'::jsonb)
                     from public.user_frozen_days where user_id = uid and frozen_date > today - 7),
    'lessons_completed', (select count(*) from public.user_lesson_progress where user_id = uid and times_completed > 0),
    'words_seen', (select count(*) from public.user_word_progress where user_id = uid and seen_count > 0),
    'words_mastered', (select count(*) from public.user_word_progress where user_id = uid and stage >= mastered_stage),
    'words_due', (select count(*) from public.user_word_progress where user_id = uid and next_review_at <= now()),
    'seconds_learning', (select coalesce(sum(seconds_spent), 0) from public.user_daily_activity where user_id = uid),
    'today_seconds', (select coalesce(sum(seconds_spent), 0) from public.user_daily_activity where user_id = uid and activity_date = today),
    'skills', (
      select coalesce(jsonb_agg(jsonb_build_object('skill', skill, 'answers', answers, 'correct', correct) order by skill), '[]'::jsonb)
      from (
        select skill, count(*) as answers, count(*) filter (where is_correct) as correct
        from public.exercise_attempts
        where user_id = uid and is_first_try
        group by skill
      ) s
    ),
    'frequent_mistakes', (
      select coalesce(jsonb_agg(jsonb_build_object('word_id', id, 'text', text, 'translation', translation_es, 'incorrect', incorrect_count) order by incorrect_count desc), '[]'::jsonb)
      from (
        select w.id, w.text, w.translation_es, p.incorrect_count
        from public.user_word_progress p join public.words w on w.id = p.word_id
        where p.user_id = uid and p.incorrect_count > 0
        order by p.incorrect_count desc, p.last_reviewed_at desc
        limit 5
      ) m
    )
  );
end;
$$;

drop function if exists public.push_record_streak_alerts(jsonb);
drop function if exists public.push_claim_streak_alert_ends(integer, timestamptz);
drop function if exists public.push_claim_streak_alerts(integer, timestamptz);
drop function if exists public.push_note_missing_apns(timestamptz);
drop function if exists public.push_save_apns_token(text, text, bigint);
drop function if exists public.push_apns_token(text);
drop function if exists public.save_streak_alert_activity(uuid, text);
drop function if exists public.claim_streak_alert(uuid);
drop function if exists public.register_streak_alert_device(uuid, text, text, text, jsonb);
drop function if exists public.forget_streak_alert_device(uuid);
drop function if exists public.streak_alerts_ending(timestamptz);
drop function if exists public.streak_alerts_due(timestamptz);
drop function if exists public.streak_alerts_live();
drop function if exists public.streak_alert_night(text, timestamptz);
drop function if exists public.streak_state(uuid, date);
drop table if exists public.apns_token;
drop table if exists public.streak_alert_nights;
drop table if exists public.streak_alert_devices;
delete from public.feature_switches where key = 'streak_lock_alert';
