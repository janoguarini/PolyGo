-- =====================================================================
-- Español neutro en el contenido de los cursos (docs/NEUTRAL_SPANISH.md). Generada por
-- scripts/build-neutral-spanish-sql.ts (diff contra la foto previa). NO editar a mano.
-- 0 unidades · 0 lecciones · 0 palabras · 10 ejercicios · 0 objetivos
-- Versiones nuevas: 8 · ubicaciones con versión: 10 · conjuntos de opciones: 5
--
-- Sólo textos: mismos ids, posiciones, publicación y estado; sin altas, bajas ni DELETE. El texto
-- nuevo de cada ejercicio es una versión nueva de su ítem (las anteriores quedan para los intentos
-- guardados). El progreso y el repaso espaciado dependen de ids de lección, ubicación, palabra y
-- concepto, que no cambian. Reaplicable: una segunda corrida no cambia nada.
--
-- ESTADO: NO aplicada en producción.
-- =====================================================================

do $polygo_content$
declare
  d constant jsonb := $content${"units":[],"lessons":[],"words":[],"exercises":[{"id":"a1-u14-context-e01","lesson_id":"a1-u14-context","position":1,"type":"context_choice","skill":"reading","prompt_es":"Lee el texto y responde.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"en.stim.a1-u14-shop-prices","document":"sign","setting":"Un cartel con precios en el escaparate de una tienda.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"¿Cuánto cuesta una bolsa pequeña?","options":["30 dólares","45 dólares","8 dólares"]},"answer":"30 dólares","accepted_answers":[],"explanation_es":"«Small bags: $30». La grande cuesta 45 y 8 es el precio de una taza roja.","difficulty":2,"recommended_seconds":60,"words":[]},{"id":"a1-u14-context-e02","lesson_id":"a1-u14-context","position":2,"type":"context_choice","skill":"reading","prompt_es":"Lee el texto y responde.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"en.stim.a1-u14-shop-prices","document":"sign","setting":"Un cartel con precios en el escaparate de una tienda.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"¿Cuánto pagas por dos tazas blancas?","options":["10 dólares","12 dólares","16 dólares"]},"answer":"10 dólares","accepted_answers":[],"explanation_es":"El cartel tiene una oferta: «Two white cups: $10». Sin la oferta serían 12 (dos de 6).","difficulty":2,"recommended_seconds":60,"words":[]},{"id":"a1-u14-context-e03","lesson_id":"a1-u14-context","position":3,"type":"context_choice","skill":"reading","prompt_es":"Lee el texto y responde.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"en.stim.a1-u14-shop-prices","document":"sign","setting":"Un cartel con precios en el escaparate de una tienda.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"¿Qué es lo más caro del cartel?","options":["Una bolsa grande","Una bolsa pequeña","Dos tazas blancas"]},"answer":"Una bolsa grande","accepted_answers":[],"explanation_es":"«Big bags: $45» es el precio más alto del cartel.","difficulty":2,"recommended_seconds":60,"words":[]},{"id":"a1-u14-context-e05","lesson_id":"a1-u14-context","position":5,"type":"context_choice","skill":"listening","prompt_es":"Escucha y responde.","payload":{"type":"context_choice","stimulus":{"kind":"listening","id":"en.stim.a1-u14-at-the-shop","setting":"Un cliente entra en la tienda del cartel.","speakers":[{"name":"Nina","voice":"a"},{"name":"Jack","voice":"b"}],"rate":0.85,"lines":[{"speaker":"Nina","text":"Hello! Can I help you?"},{"speaker":"Jack","text":"Yes, please. How much is this big bag?"},{"speaker":"Nina","text":"It is forty-five dollars."},{"speaker":"Jack","text":"And the small black bag?"},{"speaker":"Nina","text":"That is thirty dollars."},{"speaker":"Jack","text":"OK. I'd like the small bag, please. And a white cup."},{"speaker":"Nina","text":"That is thirty-six dollars, please."},{"speaker":"Jack","text":"Here you are. Thank you!"}]},"question":"¿Qué compra Jack al final?","options":["Una bolsa grande y una taza blanca","Una bolsa pequeña y dos tazas blancas","Una bolsa pequeña y una taza blanca"]},"answer":"Una bolsa pequeña y una taza blanca","accepted_answers":[],"explanation_es":"Pregunta por la bolsa grande, pero dice «I'd like the small bag, please. And a white cup».","difficulty":2,"recommended_seconds":75,"words":[]},{"id":"a1-u14-context-e06","lesson_id":"a1-u14-context","position":6,"type":"context_choice","skill":"listening","prompt_es":"Escucha y responde.","payload":{"type":"context_choice","stimulus":{"kind":"listening","id":"en.stim.a1-u14-at-the-shop","setting":"Un cliente entra en la tienda del cartel.","speakers":[{"name":"Nina","voice":"a"},{"name":"Jack","voice":"b"}],"rate":0.85,"lines":[{"speaker":"Nina","text":"Hello! Can I help you?"},{"speaker":"Jack","text":"Yes, please. How much is this big bag?"},{"speaker":"Nina","text":"It is forty-five dollars."},{"speaker":"Jack","text":"And the small black bag?"},{"speaker":"Nina","text":"That is thirty dollars."},{"speaker":"Jack","text":"OK. I'd like the small bag, please. And a white cup."},{"speaker":"Nina","text":"That is thirty-six dollars, please."},{"speaker":"Jack","text":"Here you are. Thank you!"}]},"question":"¿Cuánto paga Jack?","options":["36 dólares","30 dólares","45 dólares"]},"answer":"36 dólares","accepted_answers":[],"explanation_es":"Nina dice «thirty-six dollars»: 30 de la bolsa pequeña y 6 de la taza blanca.","difficulty":2,"recommended_seconds":75,"words":[]},{"id":"a1-u14-l02-e10","lesson_id":"a1-u14-l02","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"La leche cuesta dos dólares."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Para un precio alcanza con to be: The milk is two dollars.","difficulty":1,"recommended_seconds":30,"words":["en-dollar","en-milk"]},{"id":"a1-u14-l03-e10","lesson_id":"a1-u14-l03","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"¿Cuánto cuesta la computadora?"},"answer":"How much is the computer?","accepted_answers":["How much does the computer cost?"],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["en-how-much","en-computer"]},{"id":"a1-u14-rev2-e08","lesson_id":"a1-u14-rev2","position":8,"type":"translate_write","skill":"translation","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"¿Cuánto cuesta la computadora?"},"answer":"How much is the computer?","accepted_answers":["How much does the computer cost?"],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["en-how-much","en-computer"]},{"id":"a1-u14-l05-e10","lesson_id":"a1-u14-l05","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"No, eso es todo. Aquí tiene."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["en-thats-all","en-here-you-are"]},{"id":"a1-u14-final-e06","lesson_id":"a1-u14-final","position":6,"type":"translate_write","skill":"translation","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"No, eso es todo. Aquí tiene."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["en-thats-all","en-here-you-are"]}],"objectives":[],"catalog":{"versions":[{"item_id":"en.ex.nmshzbes22rde7","content_hash":"v1:403cb295d7b4557cd416cabb929c2d852df6e5ce4de28b4fb073eb2713dd23cf","prompt_es":"Lee el texto y responde.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"en.stim.a1-u14-shop-prices","document":"sign","setting":"Un cartel con precios en el escaparate de una tienda.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"¿Cuánto cuesta una bolsa pequeña?","options":["30 dólares","45 dólares","8 dólares"]},"answer":"30 dólares","accepted_answers":[],"explanation_es":"«Small bags: $30». La grande cuesta 45 y 8 es el precio de una taza roja.","difficulty":2,"recommended_seconds":60,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"en.ex.gzzrzq21i18kmn","content_hash":"v1:f57537117719130e2ab4c33af961935ee408c6005fbeb0843780da363bffe990","prompt_es":"Lee el texto y responde.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"en.stim.a1-u14-shop-prices","document":"sign","setting":"Un cartel con precios en el escaparate de una tienda.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"¿Cuánto pagas por dos tazas blancas?","options":["10 dólares","12 dólares","16 dólares"]},"answer":"10 dólares","accepted_answers":[],"explanation_es":"El cartel tiene una oferta: «Two white cups: $10». Sin la oferta serían 12 (dos de 6).","difficulty":2,"recommended_seconds":60,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"en.ex.8cm6u13rr55dtg","content_hash":"v1:94ee9fb9230c4067f68172c41bf5436894abf08c76074bfdc2a855d9631bb039","prompt_es":"Lee el texto y responde.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"en.stim.a1-u14-shop-prices","document":"sign","setting":"Un cartel con precios en el escaparate de una tienda.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"¿Qué es lo más caro del cartel?","options":["Una bolsa grande","Una bolsa pequeña","Dos tazas blancas"]},"answer":"Una bolsa grande","accepted_answers":[],"explanation_es":"«Big bags: $45» es el precio más alto del cartel.","difficulty":2,"recommended_seconds":60,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"en.ex.qj84cmdzctv365","content_hash":"v1:2380a253bb4df5e3bfbda46e783d1756e33c2d784e485278758b216f1b757de6","prompt_es":"Escucha y responde.","payload":{"type":"context_choice","stimulus":{"kind":"listening","id":"en.stim.a1-u14-at-the-shop","setting":"Un cliente entra en la tienda del cartel.","speakers":[{"name":"Nina","voice":"a"},{"name":"Jack","voice":"b"}],"rate":0.85,"lines":[{"speaker":"Nina","text":"Hello! Can I help you?"},{"speaker":"Jack","text":"Yes, please. How much is this big bag?"},{"speaker":"Nina","text":"It is forty-five dollars."},{"speaker":"Jack","text":"And the small black bag?"},{"speaker":"Nina","text":"That is thirty dollars."},{"speaker":"Jack","text":"OK. I'd like the small bag, please. And a white cup."},{"speaker":"Nina","text":"That is thirty-six dollars, please."},{"speaker":"Jack","text":"Here you are. Thank you!"}]},"question":"¿Qué compra Jack al final?","options":["Una bolsa grande y una taza blanca","Una bolsa pequeña y dos tazas blancas","Una bolsa pequeña y una taza blanca"]},"answer":"Una bolsa pequeña y una taza blanca","accepted_answers":[],"explanation_es":"Pregunta por la bolsa grande, pero dice «I'd like the small bag, please. And a white cup».","difficulty":2,"recommended_seconds":75,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"en.ex.v52w4zd7ico8sy","content_hash":"v1:eee2d177eb37e6dfc21485c0e246419172342005d1e7239c24252027ae47841d","prompt_es":"Escucha y responde.","payload":{"type":"context_choice","stimulus":{"kind":"listening","id":"en.stim.a1-u14-at-the-shop","setting":"Un cliente entra en la tienda del cartel.","speakers":[{"name":"Nina","voice":"a"},{"name":"Jack","voice":"b"}],"rate":0.85,"lines":[{"speaker":"Nina","text":"Hello! Can I help you?"},{"speaker":"Jack","text":"Yes, please. How much is this big bag?"},{"speaker":"Nina","text":"It is forty-five dollars."},{"speaker":"Jack","text":"And the small black bag?"},{"speaker":"Nina","text":"That is thirty dollars."},{"speaker":"Jack","text":"OK. I'd like the small bag, please. And a white cup."},{"speaker":"Nina","text":"That is thirty-six dollars, please."},{"speaker":"Jack","text":"Here you are. Thank you!"}]},"question":"¿Cuánto paga Jack?","options":["36 dólares","30 dólares","45 dólares"]},"answer":"36 dólares","accepted_answers":[],"explanation_es":"Nina dice «thirty-six dollars»: 30 de la bolsa pequeña y 6 de la taza blanca.","difficulty":2,"recommended_seconds":75,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"en.ex.wc8xqkmnt1a9lm","content_hash":"v1:a1bf79b0b195114d746f67c4a97ff741099a5f403f75ebd1813e3a315b0750a9","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"La leche cuesta dos dólares."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Para un precio alcanza con to be: The milk is two dollars.","difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"en.ex.aju45cyeo3ehw0","content_hash":"v1:b1a0d50257658176001493d0bafb917e338a0d4c5a9091e007f5b20e65cdadb0","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"¿Cuánto cuesta la computadora?"},"answer":"How much is the computer?","accepted_answers":["How much does the computer cost?"],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"en.ex.odv3lqj6wapj2k","content_hash":"v1:6c8e7aa7a1e8995dc521dcd95e2fcef97e6eb96326ecaa2b75b4886af773328c","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"No, eso es todo. Aquí tiene."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null}],"current_versions":[{"item_id":"en.ex.nmshzbes22rde7","content_hash":"v1:403cb295d7b4557cd416cabb929c2d852df6e5ce4de28b4fb073eb2713dd23cf"},{"item_id":"en.ex.gzzrzq21i18kmn","content_hash":"v1:f57537117719130e2ab4c33af961935ee408c6005fbeb0843780da363bffe990"},{"item_id":"en.ex.8cm6u13rr55dtg","content_hash":"v1:94ee9fb9230c4067f68172c41bf5436894abf08c76074bfdc2a855d9631bb039"},{"item_id":"en.ex.qj84cmdzctv365","content_hash":"v1:2380a253bb4df5e3bfbda46e783d1756e33c2d784e485278758b216f1b757de6"},{"item_id":"en.ex.v52w4zd7ico8sy","content_hash":"v1:eee2d177eb37e6dfc21485c0e246419172342005d1e7239c24252027ae47841d"},{"item_id":"en.ex.wc8xqkmnt1a9lm","content_hash":"v1:a1bf79b0b195114d746f67c4a97ff741099a5f403f75ebd1813e3a315b0750a9"},{"item_id":"en.ex.aju45cyeo3ehw0","content_hash":"v1:b1a0d50257658176001493d0bafb917e338a0d4c5a9091e007f5b20e65cdadb0"},{"item_id":"en.ex.odv3lqj6wapj2k","content_hash":"v1:6c8e7aa7a1e8995dc521dcd95e2fcef97e6eb96326ecaa2b75b4886af773328c"}],"placement_versions":[{"exercise_id":"a1-u14-context-e01","item_id":"en.ex.nmshzbes22rde7","content_hash":"v1:403cb295d7b4557cd416cabb929c2d852df6e5ce4de28b4fb073eb2713dd23cf"},{"exercise_id":"a1-u14-context-e02","item_id":"en.ex.gzzrzq21i18kmn","content_hash":"v1:f57537117719130e2ab4c33af961935ee408c6005fbeb0843780da363bffe990"},{"exercise_id":"a1-u14-context-e03","item_id":"en.ex.8cm6u13rr55dtg","content_hash":"v1:94ee9fb9230c4067f68172c41bf5436894abf08c76074bfdc2a855d9631bb039"},{"exercise_id":"a1-u14-context-e05","item_id":"en.ex.qj84cmdzctv365","content_hash":"v1:2380a253bb4df5e3bfbda46e783d1756e33c2d784e485278758b216f1b757de6"},{"exercise_id":"a1-u14-context-e06","item_id":"en.ex.v52w4zd7ico8sy","content_hash":"v1:eee2d177eb37e6dfc21485c0e246419172342005d1e7239c24252027ae47841d"},{"exercise_id":"a1-u14-l02-e10","item_id":"en.ex.wc8xqkmnt1a9lm","content_hash":"v1:a1bf79b0b195114d746f67c4a97ff741099a5f403f75ebd1813e3a315b0750a9"},{"exercise_id":"a1-u14-l03-e10","item_id":"en.ex.aju45cyeo3ehw0","content_hash":"v1:b1a0d50257658176001493d0bafb917e338a0d4c5a9091e007f5b20e65cdadb0"},{"exercise_id":"a1-u14-rev2-e08","item_id":"en.ex.aju45cyeo3ehw0","content_hash":"v1:b1a0d50257658176001493d0bafb917e338a0d4c5a9091e007f5b20e65cdadb0"},{"exercise_id":"a1-u14-l05-e10","item_id":"en.ex.odv3lqj6wapj2k","content_hash":"v1:6c8e7aa7a1e8995dc521dcd95e2fcef97e6eb96326ecaa2b75b4886af773328c"},{"exercise_id":"a1-u14-final-e06","item_id":"en.ex.odv3lqj6wapj2k","content_hash":"v1:6c8e7aa7a1e8995dc521dcd95e2fcef97e6eb96326ecaa2b75b4886af773328c"}],"option_sets":[{"item_id":"en.ex.nmshzbes22rde7","version_hash":"v1:403cb295d7b4557cd416cabb929c2d852df6e5ce4de28b4fb073eb2713dd23cf","options_hash":"v1:22d295234d74133d5c75dd4b509f8cf36150bab9fdb7258d9d0a1c0ac71658bd","format":"polygo.options.v1","options":[{"text":"30 dólares","reading":null,"audio":null,"image":null},{"text":"45 dólares","reading":null,"audio":null,"image":null},{"text":"8 dólares","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"en.ex.gzzrzq21i18kmn","version_hash":"v1:f57537117719130e2ab4c33af961935ee408c6005fbeb0843780da363bffe990","options_hash":"v1:fff37faf1593affae3080c54cb00fe89b7193b8f11c3fdad16011776198eb336","format":"polygo.options.v1","options":[{"text":"10 dólares","reading":null,"audio":null,"image":null},{"text":"12 dólares","reading":null,"audio":null,"image":null},{"text":"16 dólares","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"en.ex.8cm6u13rr55dtg","version_hash":"v1:94ee9fb9230c4067f68172c41bf5436894abf08c76074bfdc2a855d9631bb039","options_hash":"v1:e6ae638e106de56502c3093808a279a2202b0f63f35874185d94b05996c0b249","format":"polygo.options.v1","options":[{"text":"Una bolsa grande","reading":null,"audio":null,"image":null},{"text":"Una bolsa pequeña","reading":null,"audio":null,"image":null},{"text":"Dos tazas blancas","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"en.ex.qj84cmdzctv365","version_hash":"v1:2380a253bb4df5e3bfbda46e783d1756e33c2d784e485278758b216f1b757de6","options_hash":"v1:cc5ea8a42d0b16ebd256c7160465525751888643d3b3fa4130c78528cf7eb19a","format":"polygo.options.v1","options":[{"text":"Una bolsa grande y una taza blanca","reading":null,"audio":null,"image":null},{"text":"Una bolsa pequeña y dos tazas blancas","reading":null,"audio":null,"image":null},{"text":"Una bolsa pequeña y una taza blanca","reading":null,"audio":null,"image":null}],"answer_index":2,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"en.ex.v52w4zd7ico8sy","version_hash":"v1:eee2d177eb37e6dfc21485c0e246419172342005d1e7239c24252027ae47841d","options_hash":"v1:14483efe5acfefe3d042a200f0de39f035ce04b5bef0a4d84a7d7dcbf951ed14","format":"polygo.options.v1","options":[{"text":"36 dólares","reading":null,"audio":null,"image":null},{"text":"30 dólares","reading":null,"audio":null,"image":null},{"text":"45 dólares","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null}],"placement_option_sets":[{"exercise_id":"a1-u14-context-e01","item_id":"en.ex.nmshzbes22rde7","options_hash":"v1:22d295234d74133d5c75dd4b509f8cf36150bab9fdb7258d9d0a1c0ac71658bd"},{"exercise_id":"a1-u14-context-e02","item_id":"en.ex.gzzrzq21i18kmn","options_hash":"v1:fff37faf1593affae3080c54cb00fe89b7193b8f11c3fdad16011776198eb336"},{"exercise_id":"a1-u14-context-e03","item_id":"en.ex.8cm6u13rr55dtg","options_hash":"v1:e6ae638e106de56502c3093808a279a2202b0f63f35874185d94b05996c0b249"},{"exercise_id":"a1-u14-context-e05","item_id":"en.ex.qj84cmdzctv365","options_hash":"v1:cc5ea8a42d0b16ebd256c7160465525751888643d3b3fa4130c78528cf7eb19a"},{"exercise_id":"a1-u14-context-e06","item_id":"en.ex.v52w4zd7ico8sy","options_hash":"v1:14483efe5acfefe3d042a200f0de39f035ce04b5bef0a4d84a7d7dcbf951ed14"}]}}$content$::jsonb;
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
