-- Deshace 20270501120000_share_stories.sql. Los premios ya pagados quedan como historial.
do $rollback$
declare
  def text := pg_get_functiondef('public.claim_share_reward(text,text)'::regprocedure);
  ref_old constant text := $ref$'^streak:([0-9]{1,5})$'$ref$;
  ref_new constant text := $ref$'^streak:([1-9][0-9]{0,4})$'$ref$;
  win_re constant text := $re$\n  elsif p_kind = 'win' then\n.*?into ok;\n(?=\n  else\n)$re$;
begin
  if regexp_count(def, win_re) <> 1 or strpos(def, 'public.share_streak_milestone(days)') = 0
     or array_length(string_to_array(def, ref_new), 1) <> 2 then
    raise exception 'share_stories: claim_share_reward no es la que se esperaba';
  end if;
  def := regexp_replace(def, win_re, '');
  def := replace(def, ref_new, ref_old);
  def := replace(def, 'public.share_streak_milestone(days)',
    E'(days in (7, 14, 30, 50, 100, 150, 200, 250, 300, 365)\n           or (days > 365 and days % 100 = 0))');
  execute def;
end;
$rollback$;
drop function if exists public.share_reward_open(text, text);
drop function if exists public.share_streak_milestone(integer);
