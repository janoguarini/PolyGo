-- Deshace 20270501120000_share_stories.sql. Los premios ya pagados quedan como historial.
do $rollback$
declare
  def text := pg_get_functiondef('public.claim_share_reward(text,text)'::regprocedure);
  win_re constant text := $re$\n  elsif p_kind = 'win' then\n.*?into ok;\n(?=\n  else\n)$re$;
begin
  if regexp_count(def, win_re) <> 1 or strpos(def, 'public.share_streak_milestone(days)') = 0 then
    raise exception 'share_stories: claim_share_reward no es la que se esperaba';
  end if;
  def := regexp_replace(def, win_re, '');
  def := replace(def, 'public.share_streak_milestone(days)',
    E'(days in (7, 14, 30, 50, 100, 150, 200, 250, 300, 365)\n           or (days > 365 and days % 100 = 0))');
  execute def;
end;
$rollback$;
drop function if exists public.share_reward_open(text, text);
drop function if exists public.share_streak_milestone(integer);
