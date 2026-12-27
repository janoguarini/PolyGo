-- =====================================================================
-- Publicación de inglés A1 U13 y U14 (en-from-es) al final de A1, generada por
-- scripts/build-a1-publish-sql.ts (ahí está el porqué de cada paso). NO editar a mano: regenerar.
-- Requiere 20270408120000_en_a1_u14_fixes.sql (correcciones de U14).
--
--   1. Publica 2 unidades · 22 lecciones · 218 ejercicios · 34 palabras. Activa 167 ítems para
--      los repasos; los 16 de comprensión siguen en draft (D4).
--   2. Crea y habilita la ruta en.a1.route.v3: U1–U12 y después U13 y U14. La v1 sigue de respaldo y la
--      v2 sigue apagada.
--   3. Pasa las cuentas de la v1 a la v3 (también las altas nuevas). No toca el progreso.
--
-- Todo o nada (un solo bloque) e idempotente. Marcha atrás: supabase/rollback/20270409120000_publish_en_a1_u13_u14.down.sql
-- ESTADO: escrita y probada en local (supabase/tests/a1Publish.test.mjs). APLICADA en producción el 2026-12-27.
-- =====================================================================

do $polygo_publish$
declare
  d constant jsonb := $ids${"units":["a1-u13","a1-u14"],"words":["en-a-bottle-of","en-a-cup-of","en-a-glass-of","en-a-kilo-of","en-address","en-age","en-alphabet","en-american","en-anything-else","en-argentinian","en-cent","en-dollar","en-double","en-eighty","en-fifty","en-first-name","en-form","en-forty","en-here-you-are","en-how-do-you-spell-it","en-id-like","en-letter","en-mexican","en-nationality","en-ninety","en-number","en-one-hundred","en-phone-number","en-seventy","en-sixty","en-spell","en-surname","en-thats-all","en-thirty"],"lessons":["a1-u13-context","a1-u13-final","a1-u13-l01","a1-u13-l02","a1-u13-l03","a1-u13-l04","a1-u13-l05","a1-u13-listen","a1-u13-rev1","a1-u13-rev2","a1-u13-words","a1-u14-context","a1-u14-final","a1-u14-l01","a1-u14-l02","a1-u14-l03","a1-u14-l04","a1-u14-l05","a1-u14-listen","a1-u14-rev1","a1-u14-rev2","a1-u14-words"],"exercises":["a1-u13-context-e01","a1-u13-context-e02","a1-u13-context-e03","a1-u13-context-e04","a1-u13-context-e05","a1-u13-context-e06","a1-u13-context-e07","a1-u13-final-e01","a1-u13-final-e02","a1-u13-final-e03","a1-u13-final-e04","a1-u13-final-e05","a1-u13-final-e06","a1-u13-final-e07","a1-u13-final-e08","a1-u13-final-e09","a1-u13-final-e10","a1-u13-l01-e01","a1-u13-l01-e02","a1-u13-l01-e03","a1-u13-l01-e04","a1-u13-l01-e05","a1-u13-l01-e06","a1-u13-l01-e07","a1-u13-l01-e08","a1-u13-l01-e09","a1-u13-l01-e10","a1-u13-l02-e01","a1-u13-l02-e02","a1-u13-l02-e03","a1-u13-l02-e04","a1-u13-l02-e05","a1-u13-l02-e06","a1-u13-l02-e07","a1-u13-l02-e08","a1-u13-l02-e09","a1-u13-l02-e10","a1-u13-l03-e01","a1-u13-l03-e02","a1-u13-l03-e03","a1-u13-l03-e04","a1-u13-l03-e05","a1-u13-l03-e06","a1-u13-l03-e07","a1-u13-l03-e08","a1-u13-l03-e09","a1-u13-l03-e10","a1-u13-l04-e01","a1-u13-l04-e02","a1-u13-l04-e03","a1-u13-l04-e04","a1-u13-l04-e05","a1-u13-l04-e06","a1-u13-l04-e07","a1-u13-l04-e08","a1-u13-l04-e09","a1-u13-l04-e10","a1-u13-l05-e01","a1-u13-l05-e02","a1-u13-l05-e03","a1-u13-l05-e04","a1-u13-l05-e05","a1-u13-l05-e06","a1-u13-l05-e07","a1-u13-l05-e08","a1-u13-l05-e09","a1-u13-l05-e10","a1-u13-listen-e01","a1-u13-listen-e02","a1-u13-listen-e03","a1-u13-listen-e04","a1-u13-listen-e05","a1-u13-listen-e06","a1-u13-listen-e07","a1-u13-listen-e08","a1-u13-listen-e09","a1-u13-listen-e10","a1-u13-rev1-e01","a1-u13-rev1-e02","a1-u13-rev1-e03","a1-u13-rev1-e04","a1-u13-rev1-e05","a1-u13-rev1-e06","a1-u13-rev1-e07","a1-u13-rev1-e08","a1-u13-rev1-e09","a1-u13-rev1-e10","a1-u13-rev2-e01","a1-u13-rev2-e02","a1-u13-rev2-e03","a1-u13-rev2-e04","a1-u13-rev2-e05","a1-u13-rev2-e06","a1-u13-rev2-e07","a1-u13-rev2-e08","a1-u13-rev2-e09","a1-u13-rev2-e10","a1-u13-words-e01","a1-u13-words-e02","a1-u13-words-e03","a1-u13-words-e04","a1-u13-words-e05","a1-u13-words-e06","a1-u13-words-e07","a1-u13-words-e08","a1-u13-words-e09","a1-u13-words-e10","a1-u14-context-e01","a1-u14-context-e02","a1-u14-context-e03","a1-u14-context-e04","a1-u14-context-e05","a1-u14-context-e06","a1-u14-context-e07","a1-u14-context-e08","a1-u14-context-e09","a1-u14-final-e01","a1-u14-final-e02","a1-u14-final-e03","a1-u14-final-e04","a1-u14-final-e05","a1-u14-final-e06","a1-u14-final-e07","a1-u14-final-e08","a1-u14-final-e09","a1-u14-final-e10","a1-u14-l01-e01","a1-u14-l01-e02","a1-u14-l01-e03","a1-u14-l01-e04","a1-u14-l01-e05","a1-u14-l01-e06","a1-u14-l01-e07","a1-u14-l01-e08","a1-u14-l01-e09","a1-u14-l01-e10","a1-u14-l01-e11","a1-u14-l01-e12","a1-u14-l02-e01","a1-u14-l02-e02","a1-u14-l02-e03","a1-u14-l02-e04","a1-u14-l02-e05","a1-u14-l02-e06","a1-u14-l02-e07","a1-u14-l02-e08","a1-u14-l02-e09","a1-u14-l02-e10","a1-u14-l03-e01","a1-u14-l03-e02","a1-u14-l03-e03","a1-u14-l03-e04","a1-u14-l03-e05","a1-u14-l03-e06","a1-u14-l03-e07","a1-u14-l03-e08","a1-u14-l03-e09","a1-u14-l03-e10","a1-u14-l04-e01","a1-u14-l04-e02","a1-u14-l04-e03","a1-u14-l04-e04","a1-u14-l04-e05","a1-u14-l04-e06","a1-u14-l04-e07","a1-u14-l04-e08","a1-u14-l04-e09","a1-u14-l04-e10","a1-u14-l05-e01","a1-u14-l05-e02","a1-u14-l05-e03","a1-u14-l05-e04","a1-u14-l05-e05","a1-u14-l05-e06","a1-u14-l05-e07","a1-u14-l05-e08","a1-u14-l05-e09","a1-u14-l05-e10","a1-u14-listen-e01","a1-u14-listen-e02","a1-u14-listen-e03","a1-u14-listen-e04","a1-u14-listen-e05","a1-u14-listen-e06","a1-u14-listen-e07","a1-u14-listen-e08","a1-u14-listen-e09","a1-u14-listen-e10","a1-u14-rev1-e01","a1-u14-rev1-e02","a1-u14-rev1-e03","a1-u14-rev1-e04","a1-u14-rev1-e05","a1-u14-rev1-e06","a1-u14-rev1-e07","a1-u14-rev1-e08","a1-u14-rev1-e09","a1-u14-rev1-e10","a1-u14-rev2-e01","a1-u14-rev2-e02","a1-u14-rev2-e03","a1-u14-rev2-e04","a1-u14-rev2-e05","a1-u14-rev2-e06","a1-u14-rev2-e07","a1-u14-rev2-e08","a1-u14-rev2-e09","a1-u14-rev2-e10","a1-u14-words-e01","a1-u14-words-e02","a1-u14-words-e03","a1-u14-words-e04","a1-u14-words-e05","a1-u14-words-e06","a1-u14-words-e07","a1-u14-words-e08","a1-u14-words-e09","a1-u14-words-e10"],"items":["en.ex.05xbv9khql67m7","en.ex.0er5newwnz1p8e","en.ex.14uvnxsmqm2k1s","en.ex.1djnmni5hq0agh","en.ex.1fknub46980ygn","en.ex.376fkb71f2dbn2","en.ex.3p2ebx3ufa5rod","en.ex.3ruibv4mqqdqe4","en.ex.3sq1c7bh7av6w6","en.ex.3xay6j8gricwwb","en.ex.49vbpba68dldfq","en.ex.4hmjysurd9mwf3","en.ex.4lzmfy0pxgsvbe","en.ex.553j7iaja69blf","en.ex.57k3ig4wn5vwpq","en.ex.5qz1xtlw1143wj","en.ex.5wrj7pu0qga1aw","en.ex.68ng29u8o7c58c","en.ex.6c18d3p8adbztd","en.ex.6hxcssbimwlwgg","en.ex.7art88kkf5hl5d","en.ex.7b4u59oxhwnlm2","en.ex.7ev6w5ecc7fxeo","en.ex.852p8cgm11hisx","en.ex.85gfxkgh2qk0h6","en.ex.8r4b4yxtex1icf","en.ex.8t6xrvs503vcdu","en.ex.94ynk81pklno83","en.ex.9ard87z629uh6b","en.ex.9gnev60wc9ou3m","en.ex.9nc9yajdogxgts","en.ex.9wxaqh7tjknq9o","en.ex.9x7nlu68ef1nzn","en.ex.a7x6v0spde0crk","en.ex.agi6hm5ttiyjdz","en.ex.aju45cyeo3ehw0","en.ex.ak43krdblu5duu","en.ex.anlxoplzrjrsrj","en.ex.b40ejzdnci5pk1","en.ex.bml6gy5yc5jqyh","en.ex.ch510jf8o3eykf","en.ex.d54gmg9grtjbwb","en.ex.f7whne290hik42","en.ex.gc095jxk1p44x9","en.ex.gerypyab1n67wh","en.ex.gt29gwdkwt14qj","en.ex.hmdechufyks3ue","en.ex.i9a8x9hxwpk8is","en.ex.ivnu5m5r93ec50","en.ex.izpx2feefa2qac","en.ex.j4sn1017xj5m2u","en.ex.j7a4d5hat6odi1","en.ex.jidnzetd0sdfs4","en.ex.jtaylxtvyixy55","en.ex.kacsnw4t7r6as3","en.ex.kjtbaibza6gba2","en.ex.kkpl2sqfk9eaxx","en.ex.lydptfp2s0it8l","en.ex.m0sc65firj9ck8","en.ex.mbzbs253bs4k1j","en.ex.myq2dyfc3v9qf2","en.ex.n9mgpmg6wo0vme","en.ex.nbkb4mvtvqgq9r","en.ex.nliill22f8stt5","en.ex.nsnmbca7fil16l","en.ex.nyzbfdx3wsv1g7","en.ex.ocm9nsdscf4aqx","en.ex.ods7qp4gtfmerh","en.ex.odv3lqj6wapj2k","en.ex.oi8z4ry4h90q3b","en.ex.opfcvcer5erc92","en.ex.p3meim7nyoz7js","en.ex.phu3juifvi8c2k","en.ex.ppe034ly6gugg1","en.ex.pua23cskwzck2k","en.ex.pyzfjifbevrb99","en.ex.rupooq445tpsp1","en.ex.s6jvjjpj881doh","en.ex.skjjunh35uiitu","en.ex.slizuckm185lp7","en.ex.sz075k38sfffzr","en.ex.t8iu38nfjt4s3a","en.ex.tctemikzebugfq","en.ex.tjs0t37sjj9z1j","en.ex.tt7idydf6irslm","en.ex.uqvcn5xnsqvs5k","en.ex.vkxgh06r6bc6iw","en.ex.w24m529yyy0beg","en.ex.w7su3bq4cby6rh","en.ex.wc8xqkmnt1a9lm","en.ex.wkh0334zpoc1io","en.ex.wojmqecv53b8oz","en.ex.wyrd8mfoysmofp","en.ex.x9jwhytdddkyvq","en.ex.xht4ryisrsul2f","en.ex.xwzgoyltxi6uee","en.ex.yaglgw56axg4jn","en.ex.ym3areexofk37x","en.ex.yxcc4gqri7g920","en.ex.yxxi6xy75ej4o2","en.ex.ze7vtv6jjljnoz","en.ex.ztxvamaddo6itx","en.gen.complete_word.en-a-bottle-of","en.gen.complete_word.en-a-cup-of","en.gen.complete_word.en-american","en.gen.complete_word.en-eighty","en.gen.complete_word.en-forty","en.gen.complete_word.en-how-do-you-spell-it","en.gen.complete_word.en-letter","en.gen.complete_word.en-nationality","en.gen.complete_word.en-ninety","en.gen.complete_word.en-number","en.gen.complete_word.en-phone-number","en.gen.complete_word.en-thirty","en.gen.listen_choice.en-a-glass-of","en.gen.listen_choice.en-a-kilo-of","en.gen.listen_choice.en-address","en.gen.listen_choice.en-age","en.gen.listen_choice.en-american","en.gen.listen_choice.en-argentinian","en.gen.listen_choice.en-cent","en.gen.listen_choice.en-dollar","en.gen.listen_choice.en-double","en.gen.listen_choice.en-fifty","en.gen.listen_choice.en-form","en.gen.listen_choice.en-here-you-are","en.gen.listen_choice.en-mexican","en.gen.listen_choice.en-ninety","en.gen.listen_choice.en-number","en.gen.listen_choice.en-one-hundred","en.gen.listen_choice.en-sixty","en.gen.listen_choice.en-surname","en.gen.listen_choice.en-thats-all","en.gen.match_pairs.set.en-a-bottle-of+en-a-cup-of+en-a-kilo-of+en-id-like","en.gen.match_pairs.set.en-a-bottle-of+en-eighty+en-forty+en-thats-all","en.gen.match_pairs.set.en-a-kilo-of+en-one-hundred+en-seventy+en-thirty","en.gen.match_pairs.set.en-address+en-alphabet+en-double+en-spell","en.gen.match_pairs.set.en-alphabet+en-double+en-letter+en-spell","en.gen.match_pairs.set.en-alphabet+en-double+en-mexican+en-phone-number","en.gen.match_pairs.set.en-american+en-argentinian+en-mexican+en-surname","en.gen.match_pairs.set.en-american+en-argentinian+en-nationality+en-number","en.gen.match_pairs.set.en-anything-else+en-cent+en-dollar+en-here-you-are","en.gen.match_pairs.set.en-forty+en-ninety+en-seventy+en-sixty","en.gen.translate_write.en-a-cup-of","en.gen.translate_write.en-a-glass-of","en.gen.translate_write.en-alphabet","en.gen.translate_write.en-argentinian","en.gen.translate_write.en-first-name","en.gen.translate_write.en-form","en.gen.translate_write.en-nationality","en.gen.translate_write.en-number","en.gen.translate_write.en-one-hundred","en.gen.translate_write.en-seventy","en.gen.translate_write.en-sixty","en.gen.translation_choice.en-age","en.gen.translation_choice.en-dollar","en.gen.translation_choice.en-fifty","en.gen.translation_choice.en-first-name","en.gen.translation_choice.en-forty","en.gen.translation_choice.en-how-do-you-spell-it","en.gen.translation_choice.en-id-like","en.gen.translation_choice.en-letter","en.gen.translation_choice.en-mexican","en.gen.translation_choice.en-number","en.gen.translation_choice.en-one-hundred","en.gen.translation_choice.en-sixty","en.gen.translation_choice.en-spell"],"draft_items":["en.ex.0oghles4rn3866","en.ex.1ke3ziwdl5v6wn","en.ex.8cm6u13rr55dtg","en.ex.bnjty0096ku4lp","en.ex.f4xt6m9qpxob7q","en.ex.f95v0wtlwzl077","en.ex.gzzrzq21i18kmn","en.ex.kwbnr4xbthebww","en.ex.nmshzbes22rde7","en.ex.qj84cmdzctv365","en.ex.r79q5uqwoiv7nu","en.ex.rzhqiwn55sau19","en.ex.sumamygj2tze5c","en.ex.v0nf78b4lmocz9","en.ex.v52w4zd7ico8sy","en.ex.ylvadbqw81gu23"]}$ids$::jsonb;
  v_bad text;
  v_moved jsonb;
begin

-- 1. Lo que hay en U13 y U14 es exactamente lo esperado: ni falta ni sobra nada.
select string_agg(x, ', ') into v_bad from (
  select x from (select jsonb_array_elements_text(d -> 'units')) t(x)
  where not exists (select 1 from public.curriculum_units u where u.id = x and u.language_code = 'en'
                    and u.level = 'A1' and u.course_code = 'en-from-es' and u.position in (13, 14))
  union all
  select x from (select jsonb_array_elements_text(d -> 'words')) t(x)
  where not exists (select 1 from public.words w where w.id = x and w.unit_id in (select jsonb_array_elements_text(d -> 'units')))
  union all
  select x from (select jsonb_array_elements_text(d -> 'lessons')) t(x)
  where not exists (select 1 from public.lessons l where l.id = x and l.unit_id in (select jsonb_array_elements_text(d -> 'units')))
  union all
  select x from (select jsonb_array_elements_text(d -> 'exercises')) t(x)
  where not exists (select 1 from public.exercises e where e.id = x and e.lesson_id in (select jsonb_array_elements_text(d -> 'lessons')))
) z;
if v_bad is not null then raise exception 'a1_publish: filas que faltan: %', v_bad; end if;

select string_agg(z.id, ', ') into v_bad from (
  select w.id from public.words w where w.unit_id in (select jsonb_array_elements_text(d -> 'units')) and w.id not in (select jsonb_array_elements_text(d -> 'words'))
  union all
  select l.id from public.lessons l where l.unit_id in (select jsonb_array_elements_text(d -> 'units')) and l.id not in (select jsonb_array_elements_text(d -> 'lessons'))
  union all
  select e.id from public.exercises e where e.lesson_id in (select jsonb_array_elements_text(d -> 'lessons')) and e.id not in (select jsonb_array_elements_text(d -> 'exercises'))
) z;
if v_bad is not null then raise exception 'a1_publish: filas inesperadas: %', v_bad; end if;

select string_agg(e.id, ', ') into v_bad
from public.exercises e join public.exercise_items i on i.id = e.item_id
where e.id in (select jsonb_array_elements_text(d -> 'exercises'))
  and (i.type = 'context_choice') is distinct from (i.id in (select jsonb_array_elements_text(d -> 'draft_items')));
if v_bad is not null then raise exception 'a1_publish: ítems con un tipo inesperado: %', v_bad; end if;

-- Las correcciones de U14 tienen que estar aplicadas antes de que alguien la vea.
if not exists (select 1 from public.exercises
               where id in (select jsonb_array_elements_text(d -> 'exercises')) and 'The milk costs two dollars.' = any(accepted_answers)) then
  raise exception 'a1_publish: falta aplicar 20270408120000_en_a1_u14_fixes.sql';
end if;

-- 2. Publicación.
update public.curriculum_units set is_published = true where id in (select jsonb_array_elements_text(d -> 'units')) and not is_published;
update public.words set is_published = true where id in (select jsonb_array_elements_text(d -> 'words')) and not is_published;
update public.lessons set is_published = true where id in (select jsonb_array_elements_text(d -> 'lessons')) and not is_published;
update public.exercises set is_published = true where id in (select jsonb_array_elements_text(d -> 'exercises')) and not is_published;
update public.concepts set status = 'active' where id in (select jsonb_array_elements_text(d -> 'words')) and status = 'draft';
update public.exercise_items set status = 'active' where id in (select jsonb_array_elements_text(d -> 'items')) and status = 'draft';

-- 3. Ruta v3.
insert into public.curriculum_routes (id, language_code, level, version, fallback, enabled, description_es)
values ('en.a1.route.v3', 'en', 'A1', 3, false, false, 'Recorrido original (U1 a U12) y después U13 y U14.')
on conflict (id) do nothing;

insert into public.curriculum_route_units (route_id, unit_id, position)
select 'en.a1.route.v3', x.unit_id, x.position
from (values ('a1-u01', 1), ('a1-u02', 2), ('a1-u03', 3), ('a1-u04', 4), ('a1-u05', 5), ('a1-u06', 6), ('a1-u07', 7), ('a1-u08', 8), ('a1-u09', 9), ('a1-u10', 10), ('a1-u11', 11), ('a1-u12', 12), ('a1-u13', 13), ('a1-u14', 14)) as x(unit_id, position)
where not exists (select 1 from public.curriculum_route_units where route_id = 'en.a1.route.v3');

insert into public.curriculum_route_client_requirements (route_id, min_curriculum_api)
select 'en.a1.route.v3', 0
where not exists (select 1 from public.curriculum_route_client_requirements where route_id = 'en.a1.route.v3');

-- Habilita la v3 (comprueba que esté lista) y la deja como la ruta de las altas nuevas.
perform public.curriculum_enable_route('en.a1.route.v3');

-- 4. Cuentas existentes: de la v1 a la v3.
lock table public.user_curriculum_routes in share row exclusive mode;
select coalesce(jsonb_agg(to_jsonb(a)), '[]') into v_moved
from public.user_curriculum_routes a
where a.language_code = 'en' and a.level = 'A1' and a.route_id = 'en.a1.route.v1';
delete from public.user_curriculum_routes a
where a.language_code = 'en' and a.level = 'A1' and a.route_id = 'en.a1.route.v1';
insert into public.user_curriculum_routes (user_id, language_code, level, route_id, source, assigned_at)
select x.user_id, 'en', 'A1', 'en.a1.route.v3', x.source, x.assigned_at
from jsonb_to_recordset(v_moved) as x(user_id uuid, source text, assigned_at timestamptz);

-- 5. Comprobación final.
if (select string_agg(unit_id, ',' order by position) from public.curriculum_route_units
    where route_id = 'en.a1.route.v3') is distinct from 'a1-u01,a1-u02,a1-u03,a1-u04,a1-u05,a1-u06,a1-u07,a1-u08,a1-u09,a1-u10,a1-u11,a1-u12,a1-u13,a1-u14'
   or exists (select 1 from public.user_curriculum_routes where route_id = 'en.a1.route.v1')
   or exists (select 1 from public.exercises where id in (select jsonb_array_elements_text(d -> 'exercises')) and not is_published)
   or exists (select 1 from public.lessons where id in (select jsonb_array_elements_text(d -> 'lessons')) and not is_published)
then
  raise exception 'a1_publish: el estado final no es el esperado';
end if;

end
$polygo_publish$;
