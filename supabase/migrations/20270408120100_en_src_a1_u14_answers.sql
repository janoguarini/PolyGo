-- =====================================================================
-- Español neutro en el contenido de los cursos (docs/NEUTRAL_SPANISH.md). Generada por
-- scripts/build-neutral-spanish-sql.ts (diff contra la foto previa). NO editar a mano.
-- 0 unidades · 0 lecciones · 0 palabras · 18 ejercicios · 0 objetivos
-- Versiones nuevas: 12 · ubicaciones con versión: 18 · conjuntos de opciones: 3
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
  d constant jsonb := $content${"units":[],"lessons":[],"words":[],"exercises":[{"id":"ept-a1-u14-l02-e10","lesson_id":"ept-a1-u14-l02","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduza para o inglês","payload":{"type":"translate_write","source":"O leite custa dois dólares."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Para um preço, basta usar to be: The milk is two dollars.","difficulty":1,"recommended_seconds":30,"words":["ept-dollar","ept-milk"]},{"id":"ept-a1-u14-rev1-e08","lesson_id":"ept-a1-u14-rev1","position":8,"type":"translate_write","skill":"translation","prompt_es":"Traduza para o inglês","payload":{"type":"translate_write","source":"O leite custa dois dólares."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Para um preço, basta usar to be: The milk is two dollars.","difficulty":1,"recommended_seconds":30,"words":["ept-dollar","ept-milk"]},{"id":"ept-a1-u14-l03-e10","lesson_id":"ept-a1-u14-l03","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduza para o inglês","payload":{"type":"translate_write","source":"Quanto custa o computador?"},"answer":"How much is the computer?","accepted_answers":["How much does the computer cost?"],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["ept-how-much","ept-computer"]},{"id":"ept-a1-u14-rev2-e08","lesson_id":"ept-a1-u14-rev2","position":8,"type":"translate_write","skill":"translation","prompt_es":"Traduza para o inglês","payload":{"type":"translate_write","source":"Quanto custa o computador?"},"answer":"How much is the computer?","accepted_answers":["How much does the computer cost?"],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["ept-how-much","ept-computer"]},{"id":"ept-a1-u14-l05-e10","lesson_id":"ept-a1-u14-l05","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduza para o inglês","payload":{"type":"translate_write","source":"Não, é só isso. Aqui está."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["ept-thats-all","ept-here-you-are"]},{"id":"ept-a1-u14-l06-e01","lesson_id":"ept-a1-u14-l06","position":1,"type":"context_choice","skill":"reading","prompt_es":"Leia o texto e responda.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"ept.stim.a1-u14-shop-prices","document":"sign","setting":"Uma placa com preços na vitrine de uma loja.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"Quanto custa uma bolsa pequena?","options":["30 dólares","45 dólares","8 dólares"]},"answer":"30 dólares","accepted_answers":[],"explanation_es":"“Small bags: $30”. A grande custa 45, e 8 é o preço de uma xícara vermelha.","difficulty":2,"recommended_seconds":60,"words":[]},{"id":"ept-a1-u14-final-e02","lesson_id":"ept-a1-u14-final","position":2,"type":"translate_write","skill":"translation","prompt_es":"Traduza para o inglês","payload":{"type":"translate_write","source":"Não, é só isso. Aqui está."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["ept-thats-all","ept-here-you-are"]},{"id":"eit-a1-u14-l02-e10","lesson_id":"eit-a1-u14-l02","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduci in inglese","payload":{"type":"translate_write","source":"Il latte costa due dollari."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Per un prezzo basta to be: The milk is two dollars.","difficulty":1,"recommended_seconds":30,"words":["eit-dollar","eit-milk"]},{"id":"eit-a1-u14-rev1-e07","lesson_id":"eit-a1-u14-rev1","position":7,"type":"translate_write","skill":"translation","prompt_es":"Traduci in inglese","payload":{"type":"translate_write","source":"Il latte costa due dollari."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Per un prezzo basta to be: The milk is two dollars.","difficulty":1,"recommended_seconds":30,"words":["eit-dollar","eit-milk"]},{"id":"eit-a1-u14-l03-e10","lesson_id":"eit-a1-u14-l03","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduci in inglese","payload":{"type":"translate_write","source":"Quanto costa il computer?"},"answer":"How much is the computer?","accepted_answers":["How much does the computer cost?"],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["eit-how-much","eit-computer"]},{"id":"eit-a1-u14-l05-e10","lesson_id":"eit-a1-u14-l05","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduci in inglese","payload":{"type":"translate_write","source":"No, è tutto. Ecco a lei."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["eit-thats-all","eit-here-you-are"]},{"id":"eit-a1-u14-l06-e01","lesson_id":"eit-a1-u14-l06","position":1,"type":"context_choice","skill":"reading","prompt_es":"Leggi il testo e rispondi.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"eit.stim.a1-u14-shop-prices","document":"sign","setting":"Un cartello con i prezzi nella vetrina di un negozio.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"Quanto costa una borsa piccola?","options":["30 dollari","45 dollari","8 dollari"]},"answer":"30 dollari","accepted_answers":[],"explanation_es":"“Small bags: $30”. Quella grande costa 45 e 8 è il prezzo di una tazza rossa.","difficulty":2,"recommended_seconds":60,"words":[]},{"id":"eit-a1-u14-final-e07","lesson_id":"eit-a1-u14-final","position":7,"type":"translate_write","skill":"translation","prompt_es":"Traduci in inglese","payload":{"type":"translate_write","source":"No, è tutto. Ecco a lei."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["eit-thats-all","eit-here-you-are"]},{"id":"efr-a1-u14-l02-e10","lesson_id":"efr-a1-u14-l02","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduis en anglais","payload":{"type":"translate_write","source":"Le lait coûte deux dollars."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Pour un prix, to be suffit : The milk is two dollars.","difficulty":1,"recommended_seconds":30,"words":["efr-dollar","efr-milk"]},{"id":"efr-a1-u14-rev1-e09","lesson_id":"efr-a1-u14-rev1","position":9,"type":"translate_write","skill":"translation","prompt_es":"Traduis en anglais","payload":{"type":"translate_write","source":"Le lait coûte deux dollars."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Pour un prix, to be suffit : The milk is two dollars.","difficulty":1,"recommended_seconds":30,"words":["efr-dollar","efr-milk"]},{"id":"efr-a1-u14-l03-e10","lesson_id":"efr-a1-u14-l03","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduis en anglais","payload":{"type":"translate_write","source":"Combien coûte l’ordinateur ?"},"answer":"How much is the computer?","accepted_answers":["How much does the computer cost?"],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["efr-how-much","efr-computer"]},{"id":"efr-a1-u14-l05-e10","lesson_id":"efr-a1-u14-l05","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduis en anglais","payload":{"type":"translate_write","source":"Non, c’est tout. Voilà."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["efr-thats-all","efr-here-you-are"]},{"id":"efr-a1-u14-l06-e01","lesson_id":"efr-a1-u14-l06","position":1,"type":"context_choice","skill":"reading","prompt_es":"Lis le texte et réponds.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"efr.stim.a1-u14-shop-prices","document":"sign","setting":"Une affiche avec des prix dans la vitrine d’un magasin.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"Combien coûte un petit sac ?","options":["30 dollars","45 dollars","8 dollars"]},"answer":"30 dollars","accepted_answers":[],"explanation_es":"« Small bags: $30 ». Le grand coûte 45, et 8, c’est le prix d’une tasse rouge.","difficulty":2,"recommended_seconds":60,"words":[]}],"objectives":[],"catalog":{"versions":[{"item_id":"ept.ex.2oswv2x9k8w2cz","content_hash":"v1:2624bade81004dd4dda54523d40985e18ccbe767d1292df3c3cb2f764ef1a45f","prompt_es":"Traduza para o inglês","payload":{"type":"translate_write","source":"O leite custa dois dólares."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Para um preço, basta usar to be: The milk is two dollars.","difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"ept.ex.i0wm3y32pi3m9u","content_hash":"v1:c7eb20310a092682eab43d91c1f91311890ce231567012f545a36706cae57973","prompt_es":"Traduza para o inglês","payload":{"type":"translate_write","source":"Quanto custa o computador?"},"answer":"How much is the computer?","accepted_answers":["How much does the computer cost?"],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"ept.ex.urkk1juzzlp664","content_hash":"v1:442cc8813f5eec0a60d66eba956821f3f5d6352bbf4b2c2932a775b01e0e9982","prompt_es":"Traduza para o inglês","payload":{"type":"translate_write","source":"Não, é só isso. Aqui está."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"ept.ex.ti4p8rrku7vygr","content_hash":"v1:f626d63e85342bbfa8eac76195817b21d93421eecc5def22ba743c9c9be0dd41","prompt_es":"Leia o texto e responda.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"ept.stim.a1-u14-shop-prices","document":"sign","setting":"Uma placa com preços na vitrine de uma loja.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"Quanto custa uma bolsa pequena?","options":["30 dólares","45 dólares","8 dólares"]},"answer":"30 dólares","accepted_answers":[],"explanation_es":"“Small bags: $30”. A grande custa 45, e 8 é o preço de uma xícara vermelha.","difficulty":2,"recommended_seconds":60,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"eit.ex.oja66b9rh6905l","content_hash":"v1:3dc25a197657c4f731714af55b8943d60526ba9591bb42df478203e93c5ae654","prompt_es":"Traduci in inglese","payload":{"type":"translate_write","source":"Il latte costa due dollari."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Per un prezzo basta to be: The milk is two dollars.","difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"eit.ex.ju7c2xyks540bg","content_hash":"v1:3c9e9b5e91d44bbdcd6c3b511607d4f620433c193286904ffad614f38d07291a","prompt_es":"Traduci in inglese","payload":{"type":"translate_write","source":"Quanto costa il computer?"},"answer":"How much is the computer?","accepted_answers":["How much does the computer cost?"],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"eit.ex.1w4oct9lybwtpo","content_hash":"v1:7e622912f529fa12224d9525be232aab85206f37e00a749afc3d1b1d3f2be0fc","prompt_es":"Traduci in inglese","payload":{"type":"translate_write","source":"No, è tutto. Ecco a lei."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"eit.ex.akp90xtacq20y2","content_hash":"v1:0d72f36dec758c16142d15c33f01ccdb8351584e263213ede1821b221c28ec9a","prompt_es":"Leggi il testo e rispondi.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"eit.stim.a1-u14-shop-prices","document":"sign","setting":"Un cartello con i prezzi nella vetrina di un negozio.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"Quanto costa una borsa piccola?","options":["30 dollari","45 dollari","8 dollari"]},"answer":"30 dollari","accepted_answers":[],"explanation_es":"“Small bags: $30”. Quella grande costa 45 e 8 è il prezzo di una tazza rossa.","difficulty":2,"recommended_seconds":60,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"efr.ex.o573dvm6wdd19d","content_hash":"v1:4d8cad2a72b4273f15e483fbb1b44bc4f4a34dd1bc34bdd09a79c56bfedf39f9","prompt_es":"Traduis en anglais","payload":{"type":"translate_write","source":"Le lait coûte deux dollars."},"answer":"The milk is two dollars.","accepted_answers":["Milk is two dollars.","The milk is $2.","The milk costs two dollars.","Milk costs two dollars.","The milk costs $2."],"explanation_es":"Pour un prix, to be suffit : The milk is two dollars.","difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"efr.ex.crn92wa701b08w","content_hash":"v1:89ffb7ac203a8f5ec601977822d55c2c77304940e1286c4bce687a898796495f","prompt_es":"Traduis en anglais","payload":{"type":"translate_write","source":"Combien coûte l’ordinateur ?"},"answer":"How much is the computer?","accepted_answers":["How much does the computer cost?"],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"efr.ex.6bt3agah89cj26","content_hash":"v1:10f4a83bd668ab1a4af8150153426747e6516503d509f0b9943b63c34a4ef4a0","prompt_es":"Traduis en anglais","payload":{"type":"translate_write","source":"Non, c’est tout. Voilà."},"answer":"No, that's all. Here you are.","accepted_answers":["No, that's all, here you are.","No, that is all. Here you are.","No, that's all. Here you go.","No, that is all. Here you go."],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"efr.ex.3huhv7y630xv36","content_hash":"v1:275e45bb5721e272a0d0a237bf7282368aa11ee4ec443f1e3b23236b00537cf4","prompt_es":"Lis le texte et réponds.","payload":{"type":"context_choice","stimulus":{"kind":"reading","id":"efr.stim.a1-u14-shop-prices","document":"sign","setting":"Une affiche avec des prix dans la vitrine d’un magasin.","title":"Prices","lines":["Big bags: $45","Small bags: $30","Red cups: $8","White cups: $6","Two white cups: $10"]},"question":"Combien coûte un petit sac ?","options":["30 dollars","45 dollars","8 dollars"]},"answer":"30 dollars","accepted_answers":[],"explanation_es":"« Small bags: $30 ». Le grand coûte 45, et 8, c’est le prix d’une tasse rouge.","difficulty":2,"recommended_seconds":60,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null}],"current_versions":[{"item_id":"ept.ex.2oswv2x9k8w2cz","content_hash":"v1:2624bade81004dd4dda54523d40985e18ccbe767d1292df3c3cb2f764ef1a45f"},{"item_id":"ept.ex.i0wm3y32pi3m9u","content_hash":"v1:c7eb20310a092682eab43d91c1f91311890ce231567012f545a36706cae57973"},{"item_id":"ept.ex.urkk1juzzlp664","content_hash":"v1:442cc8813f5eec0a60d66eba956821f3f5d6352bbf4b2c2932a775b01e0e9982"},{"item_id":"ept.ex.ti4p8rrku7vygr","content_hash":"v1:f626d63e85342bbfa8eac76195817b21d93421eecc5def22ba743c9c9be0dd41"},{"item_id":"eit.ex.oja66b9rh6905l","content_hash":"v1:3dc25a197657c4f731714af55b8943d60526ba9591bb42df478203e93c5ae654"},{"item_id":"eit.ex.ju7c2xyks540bg","content_hash":"v1:3c9e9b5e91d44bbdcd6c3b511607d4f620433c193286904ffad614f38d07291a"},{"item_id":"eit.ex.1w4oct9lybwtpo","content_hash":"v1:7e622912f529fa12224d9525be232aab85206f37e00a749afc3d1b1d3f2be0fc"},{"item_id":"eit.ex.akp90xtacq20y2","content_hash":"v1:0d72f36dec758c16142d15c33f01ccdb8351584e263213ede1821b221c28ec9a"},{"item_id":"efr.ex.o573dvm6wdd19d","content_hash":"v1:4d8cad2a72b4273f15e483fbb1b44bc4f4a34dd1bc34bdd09a79c56bfedf39f9"},{"item_id":"efr.ex.crn92wa701b08w","content_hash":"v1:89ffb7ac203a8f5ec601977822d55c2c77304940e1286c4bce687a898796495f"},{"item_id":"efr.ex.6bt3agah89cj26","content_hash":"v1:10f4a83bd668ab1a4af8150153426747e6516503d509f0b9943b63c34a4ef4a0"},{"item_id":"efr.ex.3huhv7y630xv36","content_hash":"v1:275e45bb5721e272a0d0a237bf7282368aa11ee4ec443f1e3b23236b00537cf4"}],"placement_versions":[{"exercise_id":"ept-a1-u14-l02-e10","item_id":"ept.ex.2oswv2x9k8w2cz","content_hash":"v1:2624bade81004dd4dda54523d40985e18ccbe767d1292df3c3cb2f764ef1a45f"},{"exercise_id":"ept-a1-u14-rev1-e08","item_id":"ept.ex.2oswv2x9k8w2cz","content_hash":"v1:2624bade81004dd4dda54523d40985e18ccbe767d1292df3c3cb2f764ef1a45f"},{"exercise_id":"ept-a1-u14-l03-e10","item_id":"ept.ex.i0wm3y32pi3m9u","content_hash":"v1:c7eb20310a092682eab43d91c1f91311890ce231567012f545a36706cae57973"},{"exercise_id":"ept-a1-u14-rev2-e08","item_id":"ept.ex.i0wm3y32pi3m9u","content_hash":"v1:c7eb20310a092682eab43d91c1f91311890ce231567012f545a36706cae57973"},{"exercise_id":"ept-a1-u14-l05-e10","item_id":"ept.ex.urkk1juzzlp664","content_hash":"v1:442cc8813f5eec0a60d66eba956821f3f5d6352bbf4b2c2932a775b01e0e9982"},{"exercise_id":"ept-a1-u14-l06-e01","item_id":"ept.ex.ti4p8rrku7vygr","content_hash":"v1:f626d63e85342bbfa8eac76195817b21d93421eecc5def22ba743c9c9be0dd41"},{"exercise_id":"ept-a1-u14-final-e02","item_id":"ept.ex.urkk1juzzlp664","content_hash":"v1:442cc8813f5eec0a60d66eba956821f3f5d6352bbf4b2c2932a775b01e0e9982"},{"exercise_id":"eit-a1-u14-l02-e10","item_id":"eit.ex.oja66b9rh6905l","content_hash":"v1:3dc25a197657c4f731714af55b8943d60526ba9591bb42df478203e93c5ae654"},{"exercise_id":"eit-a1-u14-rev1-e07","item_id":"eit.ex.oja66b9rh6905l","content_hash":"v1:3dc25a197657c4f731714af55b8943d60526ba9591bb42df478203e93c5ae654"},{"exercise_id":"eit-a1-u14-l03-e10","item_id":"eit.ex.ju7c2xyks540bg","content_hash":"v1:3c9e9b5e91d44bbdcd6c3b511607d4f620433c193286904ffad614f38d07291a"},{"exercise_id":"eit-a1-u14-l05-e10","item_id":"eit.ex.1w4oct9lybwtpo","content_hash":"v1:7e622912f529fa12224d9525be232aab85206f37e00a749afc3d1b1d3f2be0fc"},{"exercise_id":"eit-a1-u14-l06-e01","item_id":"eit.ex.akp90xtacq20y2","content_hash":"v1:0d72f36dec758c16142d15c33f01ccdb8351584e263213ede1821b221c28ec9a"},{"exercise_id":"eit-a1-u14-final-e07","item_id":"eit.ex.1w4oct9lybwtpo","content_hash":"v1:7e622912f529fa12224d9525be232aab85206f37e00a749afc3d1b1d3f2be0fc"},{"exercise_id":"efr-a1-u14-l02-e10","item_id":"efr.ex.o573dvm6wdd19d","content_hash":"v1:4d8cad2a72b4273f15e483fbb1b44bc4f4a34dd1bc34bdd09a79c56bfedf39f9"},{"exercise_id":"efr-a1-u14-rev1-e09","item_id":"efr.ex.o573dvm6wdd19d","content_hash":"v1:4d8cad2a72b4273f15e483fbb1b44bc4f4a34dd1bc34bdd09a79c56bfedf39f9"},{"exercise_id":"efr-a1-u14-l03-e10","item_id":"efr.ex.crn92wa701b08w","content_hash":"v1:89ffb7ac203a8f5ec601977822d55c2c77304940e1286c4bce687a898796495f"},{"exercise_id":"efr-a1-u14-l05-e10","item_id":"efr.ex.6bt3agah89cj26","content_hash":"v1:10f4a83bd668ab1a4af8150153426747e6516503d509f0b9943b63c34a4ef4a0"},{"exercise_id":"efr-a1-u14-l06-e01","item_id":"efr.ex.3huhv7y630xv36","content_hash":"v1:275e45bb5721e272a0d0a237bf7282368aa11ee4ec443f1e3b23236b00537cf4"}],"option_sets":[{"item_id":"ept.ex.ti4p8rrku7vygr","version_hash":"v1:f626d63e85342bbfa8eac76195817b21d93421eecc5def22ba743c9c9be0dd41","options_hash":"v1:22d295234d74133d5c75dd4b509f8cf36150bab9fdb7258d9d0a1c0ac71658bd","format":"polygo.options.v1","options":[{"text":"30 dólares","reading":null,"audio":null,"image":null},{"text":"45 dólares","reading":null,"audio":null,"image":null},{"text":"8 dólares","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"eit.ex.akp90xtacq20y2","version_hash":"v1:0d72f36dec758c16142d15c33f01ccdb8351584e263213ede1821b221c28ec9a","options_hash":"v1:fac1e55421842c8a659731b4a56c8ec6992f8b2e87001318c66df9b3c5fd4353","format":"polygo.options.v1","options":[{"text":"30 dollari","reading":null,"audio":null,"image":null},{"text":"45 dollari","reading":null,"audio":null,"image":null},{"text":"8 dollari","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"efr.ex.3huhv7y630xv36","version_hash":"v1:275e45bb5721e272a0d0a237bf7282368aa11ee4ec443f1e3b23236b00537cf4","options_hash":"v1:b02e88304811f288b3fdaa21dd593436ed01fb7fffd0cfed76dd2fda5a842a42","format":"polygo.options.v1","options":[{"text":"30 dollars","reading":null,"audio":null,"image":null},{"text":"45 dollars","reading":null,"audio":null,"image":null},{"text":"8 dollars","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null}],"placement_option_sets":[{"exercise_id":"ept-a1-u14-l06-e01","item_id":"ept.ex.ti4p8rrku7vygr","options_hash":"v1:22d295234d74133d5c75dd4b509f8cf36150bab9fdb7258d9d0a1c0ac71658bd"},{"exercise_id":"eit-a1-u14-l06-e01","item_id":"eit.ex.akp90xtacq20y2","options_hash":"v1:fac1e55421842c8a659731b4a56c8ec6992f8b2e87001318c66df9b3c5fd4353"},{"exercise_id":"efr-a1-u14-l06-e01","item_id":"efr.ex.3huhv7y630xv36","options_hash":"v1:b02e88304811f288b3fdaa21dd593436ed01fb7fffd0cfed76dd2fda5a842a42"}]}}$content$::jsonb;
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
