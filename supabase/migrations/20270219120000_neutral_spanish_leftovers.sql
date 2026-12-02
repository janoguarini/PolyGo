-- =====================================================================
-- Español neutro en el contenido de los cursos (docs/NEUTRAL_SPANISH.md). Generada por
-- scripts/build-neutral-spanish-sql.ts (diff contra la foto previa). NO editar a mano.
-- 0 unidades · 1 lecciones · 3 palabras · 8 ejercicios · 0 objetivos
-- Versiones nuevas: 7 · ubicaciones con versión: 8 · conjuntos de opciones: 3
--
-- Sólo textos: mismos ids, posiciones, publicación y estado; sin altas, bajas ni DELETE. El texto
-- nuevo de cada ejercicio es una versión nueva de su ítem (las anteriores quedan para los intentos
-- guardados). El progreso y el repaso espaciado dependen de ids de lección, ubicación, palabra y
-- concepto, que no cambian. Reaplicable: una segunda corrida no cambia nada.
--
-- ESTADO: APLICADA en producción 2026-12-02 vía MCP (historial 20261202205651 neutral_spanish_leftovers).
-- =====================================================================

do $polygo_content$
declare
  d constant jsonb := $content${"units":[],"lessons":[{"id":"zh-b1-u08-l02","unit_id":"zh-b1-u08","position":2,"title_es":"看见 · 听见","objective_es":"Distinguir mirar de ver y escuchar de oír; hablar de la pantalla, la batería y la señal.","intro":{"explanation":"看 es mirar y 看见 ver (darte cuenta con los ojos); 听 es escuchar y 听见 oír. Con el complemento potencial: 看不见 (no se ve), 听不见 (no se oye). 屏幕 es la pantalla, 电池 la batería y 信号 la señal del celular.","examples":[{"target":"我看了，可是没看见他。","base":"Miré, pero no lo vi."},{"target":"这儿没有信号，我听不见你说什么。","base":"Aquí no hay señal; no oigo lo que dices."}]},"takeaways":["Distingues 看 / 看见 y 听 / 听见.","Explicas problemas de pantalla, batería y señal."]}],"words":[{"id":"it-bevi","language_code":"it","unit_id":"it-a2-u08","text":"bevi","translation_es":"bebe (de beber)","accepted_translations":["bebé (de beber)","bebé"],"ipa":null,"romanization":null,"emoji":null,"example_en":"Bevi tanta acqua.","example_es":"Toma mucha agua.","difficulty":1,"tags":["health","imperative"]},{"id":"zh-b1-wangluo","language_code":"zh","unit_id":"zh-b1-u08","text":"网络","translation_es":"red, internet","accepted_translations":["red","internet","wifi"],"ipa":null,"romanization":"wǎngluò","emoji":"🌐","example_en":"这儿没有网络。","example_es":"Aquí no hay internet.","difficulty":1,"tags":["technology"]},{"id":"zh-b1-xinhao","language_code":"zh","unit_id":"zh-b1-u08","text":"信号","translation_es":"señal","accepted_translations":[],"ipa":null,"romanization":"xìnhào","emoji":"📶","example_en":"这儿没有信号。","example_es":"Aquí no hay señal.","difficulty":1,"tags":["technology"]}],"exercises":[{"id":"it-a2-u08-l04-e02","lesson_id":"it-a2-u08-l04","position":2,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"prendi","right":"toma"},{"left":"bevi","right":"bebe (de beber)"},{"left":"riposati","right":"descansa"},{"left":"non mangiare","right":"no comas"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["it-prendi","it-bevi","it-riposati","it-non-mangiare"]},{"id":"it-a2-u08-rev2-e04","lesson_id":"it-a2-u08-rev2","position":4,"type":"complete_word","skill":"vocabulary","prompt_es":"Escribe la palabra completa","payload":{"type":"complete_word","masked":"b_v_","hint":"bebe (de beber)"},"answer":"bevi","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":20,"words":["it-bevi"]},{"id":"it-a2-u08-rev2-e09","lesson_id":"it-a2-u08-rev2","position":9,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"riposati","right":"descansa"},{"left":"prendi","right":"toma"},{"left":"bevi","right":"bebe (de beber)"},{"left":"prenda","right":"tome (usted)"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["it-riposati","it-prendi","it-bevi","it-prenda"]},{"id":"it-a2-u08-words-e01","lesson_id":"it-a2-u08-words","position":1,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"mi fa male","right":"me duele"},{"left":"bevi","right":"bebe (de beber)"},{"left":"prendi","right":"toma"},{"left":"non mangiare","right":"no comas"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["it-mi-fa-male","it-bevi","it-prendi","it-non-mangiare"]},{"id":"it-a2-u08-words-e08","lesson_id":"it-a2-u08-words","position":8,"type":"translation_choice","skill":"vocabulary","prompt_es":"¿Qué significa «raffreddore»?","payload":{"type":"translation_choice","word":"raffreddore","options":["resfrío","bebe (de beber)","me duele","tos"]},"answer":"resfrío","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"words":["it-raffreddore"]},{"id":"zh-b1-u08-l02-e04","lesson_id":"zh-b1-u08-l02","position":4,"type":"fill_blank","skill":"vocabulary","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"这儿没有___，我听不见你说什么。","translation":"Aquí no hay señal; no oigo lo que dices.","options":["信号","屏幕","学会","打开"]},"answer":"信号","accepted_answers":[],"explanation_es":"Sin señal (信号) no se oye bien una llamada.","difficulty":1,"recommended_seconds":15,"words":["zh-b1-xinhao","zh-b1-tingjian"]},{"id":"zh-b1-u08-l03-e04","lesson_id":"zh-b1-u08-l03","position":4,"type":"fill_blank","skill":"vocabulary","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"这儿没有___，我打不开链接。","translation":"Aquí no hay internet; no puedo abrir el enlace.","options":["网络","学会","出来","看见"]},"answer":"网络","accepted_answers":[],"explanation_es":"Para abrir un enlace hace falta 网络 (internet).","difficulty":1,"recommended_seconds":15,"words":["zh-b1-wangluo"]},{"id":"zh-b1-u08-rev2-e08","lesson_id":"zh-b1-u08-rev2","position":8,"type":"fill_blank","skill":"vocabulary","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"这儿没有___，我打不开链接。","translation":"Aquí no hay internet; no puedo abrir el enlace.","options":["网络","学会","出来","看见"]},"answer":"网络","accepted_answers":[],"explanation_es":"Para abrir un enlace hace falta 网络 (internet).","difficulty":1,"recommended_seconds":15,"words":["zh-b1-wangluo"]}],"objectives":[],"catalog":{"versions":[{"item_id":"it.ex.diyvv24crdj32t","content_hash":"v1:4b48b308849f1011bfee8202874e65d0047b4d3c8607db3b7413620291cdc77f","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"prendi","right":"toma"},{"left":"bevi","right":"bebe (de beber)"},{"left":"riposati","right":"descansa"},{"left":"non mangiare","right":"no comas"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":null,"generator_version":null},{"item_id":"it.gen.complete_word.it-bevi","content_hash":"v1:89632bee2dc2d2ac6d91c3a11ad44271b9ceb936763c924829fd49a34104feae","prompt_es":"Escribe la palabra completa","payload":{"type":"complete_word","masked":"b_v_","hint":"bebe (de beber)"},"answer":"bevi","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":20,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":false},"generator":"content/path.ts#completeWord","generator_version":"1.0.0"},{"item_id":"it.gen.match_pairs.set.it-bevi+it-prenda+it-prendi+it-riposati","content_hash":"v1:c74194f06df28b237c84d84466cddd1e21ca8bd7173affbb21ea05e6346f8829","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"riposati","right":"descansa"},{"left":"prendi","right":"toma"},{"left":"bevi","right":"bebe (de beber)"},{"left":"prenda","right":"tome (usted)"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":"content/path.ts#matchPairs","generator_version":"1.0.0"},{"item_id":"it.gen.match_pairs.set.it-bevi+it-mi-fa-male+it-non-mangiare+it-prendi","content_hash":"v1:4e5e5129fd9c4977e820717ffaf7fe10d3e765ae3b7f0f87e158a8210a751619","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"mi fa male","right":"me duele"},{"left":"bevi","right":"bebe (de beber)"},{"left":"prendi","right":"toma"},{"left":"non mangiare","right":"no comas"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":"content/path.ts#matchPairs","generator_version":"1.0.0"},{"item_id":"it.gen.translation_choice.it-raffreddore","content_hash":"v1:51f12013415bf438fb76813a0d90487d2a3381f52f68ba6e98269e6383ae31e4","prompt_es":"¿Qué significa «raffreddore»?","payload":{"type":"translation_choice","word":"raffreddore"},"answer":"resfrío","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":"content/path.ts#translationChoice","generator_version":"1.0.0"},{"item_id":"zh.ex.z8zzuhpqqf98fw","content_hash":"v1:32a9fce93cbd3a366f17b16f351464751804a451b6631deb789ae5de182591a2","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"这儿没有___，我听不见你说什么。","translation":"Aquí no hay señal; no oigo lo que dices.","options":["信号","屏幕","学会","打开"]},"answer":"信号","accepted_answers":[],"explanation_es":"Sin señal (信号) no se oye bien una llamada.","difficulty":1,"recommended_seconds":15,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"zh.ex.b0wqcvxq3460jb","content_hash":"v1:326b36e951aeebc9da9a09f7c2defe2760c026d950c3b34a64d6695510be09f0","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"这儿没有___，我打不开链接。","translation":"Aquí no hay internet; no puedo abrir el enlace.","options":["网络","学会","出来","看见"]},"answer":"网络","accepted_answers":[],"explanation_es":"Para abrir un enlace hace falta 网络 (internet).","difficulty":1,"recommended_seconds":15,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null}],"current_versions":[{"item_id":"it.ex.diyvv24crdj32t","content_hash":"v1:4b48b308849f1011bfee8202874e65d0047b4d3c8607db3b7413620291cdc77f"},{"item_id":"it.gen.complete_word.it-bevi","content_hash":"v1:89632bee2dc2d2ac6d91c3a11ad44271b9ceb936763c924829fd49a34104feae"},{"item_id":"it.gen.match_pairs.set.it-bevi+it-prenda+it-prendi+it-riposati","content_hash":"v1:c74194f06df28b237c84d84466cddd1e21ca8bd7173affbb21ea05e6346f8829"},{"item_id":"it.gen.match_pairs.set.it-bevi+it-mi-fa-male+it-non-mangiare+it-prendi","content_hash":"v1:4e5e5129fd9c4977e820717ffaf7fe10d3e765ae3b7f0f87e158a8210a751619"},{"item_id":"it.gen.translation_choice.it-raffreddore","content_hash":"v1:51f12013415bf438fb76813a0d90487d2a3381f52f68ba6e98269e6383ae31e4"},{"item_id":"zh.ex.z8zzuhpqqf98fw","content_hash":"v1:32a9fce93cbd3a366f17b16f351464751804a451b6631deb789ae5de182591a2"},{"item_id":"zh.ex.b0wqcvxq3460jb","content_hash":"v1:326b36e951aeebc9da9a09f7c2defe2760c026d950c3b34a64d6695510be09f0"}],"placement_versions":[{"exercise_id":"it-a2-u08-l04-e02","item_id":"it.ex.diyvv24crdj32t","content_hash":"v1:4b48b308849f1011bfee8202874e65d0047b4d3c8607db3b7413620291cdc77f"},{"exercise_id":"it-a2-u08-rev2-e04","item_id":"it.gen.complete_word.it-bevi","content_hash":"v1:89632bee2dc2d2ac6d91c3a11ad44271b9ceb936763c924829fd49a34104feae"},{"exercise_id":"it-a2-u08-rev2-e09","item_id":"it.gen.match_pairs.set.it-bevi+it-prenda+it-prendi+it-riposati","content_hash":"v1:c74194f06df28b237c84d84466cddd1e21ca8bd7173affbb21ea05e6346f8829"},{"exercise_id":"it-a2-u08-words-e01","item_id":"it.gen.match_pairs.set.it-bevi+it-mi-fa-male+it-non-mangiare+it-prendi","content_hash":"v1:4e5e5129fd9c4977e820717ffaf7fe10d3e765ae3b7f0f87e158a8210a751619"},{"exercise_id":"it-a2-u08-words-e08","item_id":"it.gen.translation_choice.it-raffreddore","content_hash":"v1:51f12013415bf438fb76813a0d90487d2a3381f52f68ba6e98269e6383ae31e4"},{"exercise_id":"zh-b1-u08-l02-e04","item_id":"zh.ex.z8zzuhpqqf98fw","content_hash":"v1:32a9fce93cbd3a366f17b16f351464751804a451b6631deb789ae5de182591a2"},{"exercise_id":"zh-b1-u08-l03-e04","item_id":"zh.ex.b0wqcvxq3460jb","content_hash":"v1:326b36e951aeebc9da9a09f7c2defe2760c026d950c3b34a64d6695510be09f0"},{"exercise_id":"zh-b1-u08-rev2-e08","item_id":"zh.ex.b0wqcvxq3460jb","content_hash":"v1:326b36e951aeebc9da9a09f7c2defe2760c026d950c3b34a64d6695510be09f0"}],"option_sets":[{"item_id":"it.gen.translation_choice.it-raffreddore","version_hash":"v1:51f12013415bf438fb76813a0d90487d2a3381f52f68ba6e98269e6383ae31e4","options_hash":"v1:c99211bd1f17ab377a21387e3cd5fb0aad84d991abbfb5fe0dced4fa548130bb","format":"polygo.options.v1","options":[{"text":"resfrío","reading":null,"audio":null,"image":null},{"text":"bebe (de beber)","reading":null,"audio":null,"image":null},{"text":"me duele","reading":null,"audio":null,"image":null},{"text":"tos","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":"content/path.ts#translationChoice","generator_version":"1.0.0"},{"item_id":"zh.ex.z8zzuhpqqf98fw","version_hash":"v1:32a9fce93cbd3a366f17b16f351464751804a451b6631deb789ae5de182591a2","options_hash":"v1:b78f8914307b35f9e3d3884a91606a7db6e6652a350c47c201af72d072f1b071","format":"polygo.options.v1","options":[{"text":"信号","reading":[{"text":"信号","reading":"xìnhào"}],"audio":null,"image":null},{"text":"屏幕","reading":[{"text":"屏幕","reading":"píngmù"}],"audio":null,"image":null},{"text":"学会","reading":[{"text":"学会","reading":"xuéhuì"}],"audio":null,"image":null},{"text":"打开","reading":[{"text":"打开","reading":"dǎkāi"}],"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"zh.ex.b0wqcvxq3460jb","version_hash":"v1:326b36e951aeebc9da9a09f7c2defe2760c026d950c3b34a64d6695510be09f0","options_hash":"v1:8d683bddfd851943eacba07f88f1cacd2a8349d33ef2c8e3927b012aacce2516","format":"polygo.options.v1","options":[{"text":"网络","reading":[{"text":"网络","reading":"wǎngluò"}],"audio":null,"image":null},{"text":"学会","reading":[{"text":"学会","reading":"xuéhuì"}],"audio":null,"image":null},{"text":"出来","reading":[{"text":"出来","reading":"chūlai"}],"audio":null,"image":null},{"text":"看见","reading":[{"text":"看见","reading":"kànjiàn"}],"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null}],"placement_option_sets":[{"exercise_id":"it-a2-u08-words-e08","item_id":"it.gen.translation_choice.it-raffreddore","options_hash":"v1:c99211bd1f17ab377a21387e3cd5fb0aad84d991abbfb5fe0dced4fa548130bb"},{"exercise_id":"zh-b1-u08-l02-e04","item_id":"zh.ex.z8zzuhpqqf98fw","options_hash":"v1:b78f8914307b35f9e3d3884a91606a7db6e6652a350c47c201af72d072f1b071"},{"exercise_id":"zh-b1-u08-l03-e04","item_id":"zh.ex.b0wqcvxq3460jb","options_hash":"v1:8d683bddfd851943eacba07f88f1cacd2a8349d33ef2c8e3927b012aacce2516"},{"exercise_id":"zh-b1-u08-rev2-e08","item_id":"zh.ex.b0wqcvxq3460jb","options_hash":"v1:8d683bddfd851943eacba07f88f1cacd2a8349d33ef2c8e3927b012aacce2516"}]}}$content$::jsonb;
begin

update public.curriculum_units u set title_es = x.title_es, description_es = x.description_es, grammar = x.grammar,
  objective_es = x.objective_es
from jsonb_to_recordset(d -> 'units') as x(id text, title_es text, description_es text, objective_es text, grammar jsonb)
where u.id = x.id
  and (u.title_es, u.description_es, u.objective_es, u.grammar)
    is distinct from (x.title_es, x.description_es, x.objective_es, x.grammar);

update public.lessons l set title_es = x.title_es, objective_es = x.objective_es, intro = x.intro,
  takeaways = x.takeaways
from jsonb_to_recordset(d -> 'lessons') as x(id text, title_es text, objective_es text, intro jsonb, takeaways text[])
where l.id = x.id
  and (l.title_es, l.objective_es, l.intro, l.takeaways) is distinct from (x.title_es, x.objective_es, x.intro, x.takeaways);

update public.words w set translation_es = x.translation_es, accepted_translations = x.accepted_translations,
  example_es = x.example_es
from jsonb_to_recordset(d -> 'words') as x(id text, translation_es text, accepted_translations text[], example_es text)
where w.id = x.id
  and (w.translation_es, w.accepted_translations, w.example_es)
    is distinct from (x.translation_es, x.accepted_translations, x.example_es);

update public.learning_objectives o set can_do_es = x.can_do_es, description_es = x.description_es
from jsonb_to_recordset(d -> 'objectives') as x(id text, can_do_es text, description_es text)
where o.id = x.id
  and (o.can_do_es, o.description_es) is distinct from (x.can_do_es, x.description_es);

-- Versiones de los ítems (content/versions.ts).
declare
  v_bad text;
begin

perform 1 from public.exercise_items i
where i.id in (select x ->> 'item_id' from jsonb_array_elements(d -> 'catalog' -> 'versions') x)
order by i.id
for update;

select string_agg(item_id || '@' || content_hash, ', ') into v_bad from (
  select x.item_id, x.content_hash
  from jsonb_to_recordset(d -> 'catalog' -> 'versions')
    as x(item_id text, content_hash text, prompt_es text, payload jsonb, answer text,
         accepted_answers text[], explanation_es text, difficulty smallint, recommended_seconds smallint,
         grading_spec jsonb, generator text, generator_version text)
  join public.exercise_item_versions v on v.item_id = x.item_id and v.content_hash = x.content_hash
  where (v.prompt_es, v.payload, v.answer, v.accepted_answers, v.explanation_es, v.difficulty,
         v.recommended_seconds, v.grading_spec)
     is distinct from (x.prompt_es, x.payload, x.answer, x.accepted_answers, x.explanation_es, x.difficulty,
         x.recommended_seconds, x.grading_spec)
  order by 1, 2 limit 5
) z;
if v_bad is not null then
  raise exception 'catalog_versions: versiones ya cargadas con el mismo hash y otro contenido: %', v_bad;
end if;

insert into public.exercise_item_versions (item_id, version, content_hash, prompt_es, payload, answer,
  accepted_answers, explanation_es, difficulty, recommended_seconds, grading_spec, generator, generator_version)
select n.item_id,
  coalesce((select max(v.version) from public.exercise_item_versions v where v.item_id = n.item_id), 0)
    + row_number() over (partition by n.item_id order by n.ord),
  n.content_hash, n.prompt_es, n.payload, n.answer, n.accepted_answers, n.explanation_es, n.difficulty,
  n.recommended_seconds, n.grading_spec, n.generator, n.generator_version
from (
  select distinct on (x.item_id, x.content_hash) x.*, t.ord
  from jsonb_array_elements(d -> 'catalog' -> 'versions') with ordinality as t(j, ord),
    jsonb_to_record(t.j)
      as x(item_id text, content_hash text, prompt_es text, payload jsonb, answer text,
           accepted_answers text[], explanation_es text, difficulty smallint, recommended_seconds smallint,
           grading_spec jsonb, generator text, generator_version text)
  where not exists (select 1 from public.exercise_item_versions v
                    where v.item_id = x.item_id and v.content_hash = x.content_hash)
  order by x.item_id, x.content_hash, t.ord
) n
order by n.item_id, n.ord;

update public.exercise_items i set current_version_id = v.id
from jsonb_to_recordset(d -> 'catalog' -> 'current_versions') as x(item_id text, content_hash text)
join public.exercise_item_versions v on v.item_id = x.item_id and v.content_hash = x.content_hash
where i.id = x.item_id and i.current_version_id is distinct from v.id;

end;

-- Conjuntos de opciones (content/option-sets.ts).
declare
  v_bad text;
begin

select string_agg(item_id || '@' || options_hash, ', ') into v_bad from (
  select x.item_id, x.options_hash
  from jsonb_to_recordset(d -> 'catalog' -> 'option_sets')
    as x(item_id text, version_hash text, options_hash text)
  left join public.exercise_item_versions v on v.item_id = x.item_id and v.content_hash = x.version_hash
  where v.id is null
  order by 1, 2 limit 5
) z;
if v_bad is not null then
  raise exception 'catalog_option_sets: conjuntos de una versión que no existe: %', v_bad;
end if;

select string_agg(item_id || '@' || options_hash, ', ') into v_bad from (
  select x.item_id, x.options_hash
  from jsonb_to_recordset(d -> 'catalog' -> 'option_sets')
    as x(item_id text, version_hash text, options_hash text, format text, options jsonb, answer_index smallint)
  join public.exercise_item_versions v on v.item_id = x.item_id and v.content_hash = x.version_hash
  join public.exercise_option_sets s on s.item_version_id = v.id and s.options_hash = x.options_hash
  where (s.format, s.options, s.answer_index) is distinct from (x.format, x.options, x.answer_index)
  order by 1, 2 limit 5
) z;
if v_bad is not null then
  raise exception 'catalog_option_sets: conjuntos ya cargados con el mismo hash y otras opciones: %', v_bad;
end if;

insert into public.exercise_option_sets (item_id, item_version_id, options_hash, format, options, answer_index,
  origin, generator, generator_version)
select x.item_id, v.id, x.options_hash, x.format, x.options, x.answer_index, x.origin, x.generator,
  x.generator_version
from jsonb_array_elements(d -> 'catalog' -> 'option_sets') with ordinality as t(j, ord),
  jsonb_to_record(t.j)
    as x(item_id text, version_hash text, options_hash text, format text, options jsonb, answer_index smallint,
         origin text, generator text, generator_version text)
join public.exercise_item_versions v on v.item_id = x.item_id and v.content_hash = x.version_hash
where not exists (select 1 from public.exercise_option_sets s
                  where s.item_version_id = v.id and s.options_hash = x.options_hash)
order by t.ord;

end;

update public.exercises e set prompt_es = x.prompt_es, payload = x.payload, answer = x.answer,
  accepted_answers = x.accepted_answers, explanation_es = x.explanation_es
from jsonb_to_recordset(d -> 'exercises')
  as x(id text, prompt_es text, payload jsonb, answer text, accepted_answers text[], explanation_es text)
where e.id = x.id
  and (e.prompt_es, e.payload, e.answer, e.accepted_answers, e.explanation_es)
    is distinct from (x.prompt_es, x.payload, x.answer, x.accepted_answers, x.explanation_es);

-- Versión de cada ubicación (content/versions.ts).
declare
  v_bad text;
begin

select string_agg(exercise_id, ', ') into v_bad from (
  select x.exercise_id
  from jsonb_to_recordset(d -> 'catalog' -> 'placement_versions')
    as x(exercise_id text, item_id text, content_hash text)
  left join public.exercises e on e.id = x.exercise_id
  left join public.exercise_item_versions v on v.item_id = x.item_id and v.content_hash = x.content_hash
  where e.id is null or v.id is null or e.item_id is distinct from x.item_id
  order by 1 limit 5
) z;
if v_bad is not null then
  raise exception 'catalog_versions: ubicaciones sin fila, sin versión o de otro ítem: %', v_bad;
end if;

update public.exercises e set item_version_id = v.id
from jsonb_to_recordset(d -> 'catalog' -> 'placement_versions')
  as x(exercise_id text, item_id text, content_hash text)
join public.exercise_item_versions v on v.item_id = x.item_id and v.content_hash = x.content_hash
where e.id = x.exercise_id and e.item_version_id is distinct from v.id;

-- Checksum de la duplicación transitoria (§5): exercises conserva la copia que lee la app.
select string_agg(id, ', ') into v_bad from (
  select e.id
  from public.exercises e
  join public.exercise_item_versions v on v.id = e.item_version_id
  where e.id in (select x ->> 'exercise_id' from jsonb_array_elements(d -> 'catalog' -> 'placement_versions') x)
    and (e.prompt_es, case when v.payload ? 'options' then e.payload else e.payload - 'options' end, e.answer,
         e.accepted_answers, e.explanation_es, e.difficulty, e.recommended_seconds)
     is distinct from (v.prompt_es, v.payload, v.answer, v.accepted_answers, v.explanation_es, v.difficulty,
         v.recommended_seconds)
  order by e.id limit 5
) z;
if v_bad is not null then
  raise exception 'catalog_versions: la copia de exercises no coincide con su versión: %', v_bad;
end if;

end;

-- Conjunto vigente de cada ubicación de elección (content/option-sets.ts).
declare
  v_bad text;
begin

select string_agg(exercise_id, ', ') into v_bad from (
  select x.exercise_id
  from jsonb_to_recordset(d -> 'catalog' -> 'placement_option_sets')
    as x(exercise_id text, item_id text, options_hash text)
  left join public.exercises e on e.id = x.exercise_id
  left join public.exercise_option_sets s
    on s.item_version_id = e.item_version_id and s.options_hash = x.options_hash
  where e.id is null or e.item_id is distinct from x.item_id or s.id is null
  order by 1 limit 5
) z;
if v_bad is not null then
  raise exception 'catalog_option_sets: ubicaciones sin fila, de otro ítem o sin ese conjunto en su versión: %', v_bad;
end if;

update public.exercises e set option_set_id = s.id
from jsonb_to_recordset(d -> 'catalog' -> 'placement_option_sets')
  as x(exercise_id text, item_id text, options_hash text)
join public.exercise_option_sets s on s.options_hash = x.options_hash
where e.id = x.exercise_id and s.item_version_id = e.item_version_id
  and e.option_set_id is distinct from s.id;

-- Checksum de la duplicación transitoria: exercises conserva la copia que lee la app.
select string_agg(id, ', ') into v_bad from (
  select e.id
  from public.exercises e
  join public.exercise_option_sets s on s.id = e.option_set_id
  where e.id in (select x ->> 'exercise_id' from jsonb_array_elements(d -> 'catalog' -> 'placement_option_sets') x)
    and ((select jsonb_agg(o -> 'text' order by n) from jsonb_array_elements(s.options) with ordinality as t(o, n))
           is distinct from e.payload -> 'options'
         or s.options -> s.answer_index::integer ->> 'text' is distinct from e.answer)
  order by e.id limit 5
) z;
if v_bad is not null then
  raise exception 'catalog_option_sets: la copia de exercises no coincide con su conjunto: %', v_bad;
end if;

select string_agg(id, ', ') into v_bad from (
  select e.id
  from jsonb_to_recordset(d -> 'catalog' -> 'placement_versions') as x(exercise_id text)
  join public.exercises e on e.id = x.exercise_id
  where e.type in ('image_choice', 'translation_choice', 'fill_blank', 'listen_choice', 'context_choice')
    and e.option_set_id is null
  order by e.id limit 5
) z;
if v_bad is not null then
  raise exception 'catalog_option_sets: ubicaciones de elección con versión y sin conjunto: %', v_bad;
end if;

end;

end
$polygo_content$;
