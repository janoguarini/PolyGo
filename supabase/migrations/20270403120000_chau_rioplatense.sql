-- =====================================================================
-- Español neutro en el contenido de los cursos (docs/NEUTRAL_SPANISH.md). Generada por
-- scripts/build-neutral-spanish-sql.ts (diff contra la foto previa). NO editar a mano.
-- 0 unidades · 4 lecciones · 6 palabras · 21 ejercicios · 0 objetivos
-- Versiones nuevas: 17 · ubicaciones con versión: 21 · conjuntos de opciones: 7
--
-- Sólo textos: mismos ids, posiciones, publicación y estado; sin altas, bajas ni DELETE. El texto
-- nuevo de cada ejercicio es una versión nueva de su ítem (las anteriores quedan para los intentos
-- guardados). El progreso y el repaso espaciado dependen de ids de lección, ubicación, palabra y
-- concepto, que no cambian. Reaplicable: una segunda corrida no cambia nada.
--
-- «chao» → «chau» como traducción principal (en, pt, it, de desde español); «chao» queda aceptado.
-- ESTADO: NO aplicada en producción.
-- =====================================================================

do $polygo_content$
declare
  d constant jsonb := $content${"units":[],"lessons":[{"id":"a1-u01-l01","unit_id":"a1-u01","position":1,"title_es":"Hola y adiós","objective_es":"Saludar y despedirte; decir sí y no.","intro":{"explanation":"Hello y hi son «hola»; hi es más informal. Para despedirte: goodbye o, más informal, bye.","examples":[{"target":"Hello, Ana!","base":"¡Hola, Ana!"},{"target":"Bye, Mom!","base":"¡Chau, mamá!"},{"target":"No, thank you.","base":"No, gracias."}]},"takeaways":["Saludas con hello o hi.","Te despides con goodbye o bye.","Dices yes y no."]},{"id":"it-a1-u01-l01","unit_id":"it-a1-u01","position":1,"title_es":"Ciao y arrivederci","objective_es":"Saludar y despedirte; decir sí y no.","intro":{"explanation":"Ciao sirve para saludar y para despedirte entre amigos. Con alguien que no conoces, para despedirte usa arrivederci.","examples":[{"target":"Ciao, Marco!","base":"¡Hola, Marco!"},{"target":"Arrivederci, signora!","base":"¡Adiós, señora!"},{"target":"Ciao, a presto!","base":"¡Chau, hasta pronto!"}]},"takeaways":["Saludas y te despides con ciao.","Te despides con arrivederci de alguien que no conoces.","Dices sì (con tilde) y no."]},{"id":"pt-a1-u01-l01","unit_id":"pt-a1-u01","position":1,"title_es":"Oi y tchau","objective_es":"Saludar y despedirte; decir sí y no.","intro":{"explanation":"En Brasil se saluda con oi y se despide con tchau, que se escribe así pero suena como «chau». Ojo con não: la «ão» se dice por la nariz.","examples":[{"target":"Oi, Lucas!","base":"¡Hola, Lucas!"},{"target":"Tchau, até logo!","base":"¡Chau, hasta luego!"},{"target":"Não, obrigada.","base":"No, gracias."}]},"takeaways":["Saludas con oi y te despides con tchau o até logo.","Dices sim y não."]},{"id":"de-a1-u01-l01","unit_id":"de-a1-u01","position":1,"title_es":"Hallo, guten Morgen, tschüss","objective_es":"Saludar y despedirse según la hora y la persona.","intro":{"explanation":"Guten Morgen se dice hasta media mañana; guten Tag, durante el día; guten Abend, desde la tarde-noche. Hallo es informal y tschüss, el chau de todos los días. Para despedirse con alguien que tratas de usted: auf Wiedersehen. Con un desconocido se agrega Herr o Frau + apellido. Morgen, Tag y Abend van con mayúscula: son sustantivos.","examples":[{"target":"Guten Morgen, Frau Müller!","base":"¡Buenos días, señora Müller!"},{"target":"Tschüss, Max! Bis bald!","base":"¡Chau, Max! ¡Hasta pronto!"}]},"takeaways":["Saludas con guten Morgen, guten Tag, guten Abend o hallo según la hora y la persona.","Te despides con tschüss, auf Wiedersehen o bis bald."]}],"words":[{"id":"en-bye","language_code":"en","unit_id":"a1-u01","text":"bye","translation_es":"chau","accepted_translations":["adiós","chao"],"ipa":"/baɪ/","romanization":null,"emoji":null,"example_en":"Bye, Mom!","example_es":"¡Chau, mamá!","difficulty":1,"tags":["greetings"]},{"id":"it-a-presto","language_code":"it","unit_id":"it-a1-u01","text":"a presto","translation_es":"hasta pronto","accepted_translations":[],"ipa":null,"romanization":null,"emoji":null,"example_en":"Ciao, a presto!","example_es":"¡Chau, hasta pronto!","difficulty":1,"tags":["greetings"]},{"id":"pt-tchau","language_code":"pt","unit_id":"pt-a1-u01","text":"tchau","translation_es":"chau","accepted_translations":["adiós","chao"],"ipa":null,"romanization":null,"emoji":null,"example_en":"Tchau, até amanhã!","example_es":"¡Chau, hasta mañana!","difficulty":1,"tags":["greetings"]},{"id":"pt-ate-logo","language_code":"pt","unit_id":"pt-a1-u01","text":"até logo","translation_es":"hasta luego","accepted_translations":[],"ipa":null,"romanization":null,"emoji":null,"example_en":"Tchau, até logo!","example_es":"¡Chau, hasta luego!","difficulty":1,"tags":["greetings"]},{"id":"de-tschuss","language_code":"de","unit_id":"de-a1-u01","text":"tschüss","translation_es":"chau","accepted_translations":["chao","adiós, informal"],"ipa":null,"romanization":null,"emoji":null,"example_en":"Tschüss, Max!","example_es":"¡Chau, Max!","difficulty":1,"tags":["greetings"]},{"id":"de-bis-bald","language_code":"de","unit_id":"de-a1-u01","text":"bis bald","translation_es":"hasta pronto","accepted_translations":["nos vemos"],"ipa":null,"romanization":null,"emoji":null,"example_en":"Tschüss, Anna! Bis bald!","example_es":"¡Chau, Anna! ¡Hasta pronto!","difficulty":1,"tags":["greetings"]}],"exercises":[{"id":"a1-u01-l01-e07","lesson_id":"a1-u01-l01","position":7,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"hello","right":"hola"},{"left":"bye","right":"chau"},{"left":"yes","right":"sí"},{"left":"goodbye","right":"adiós"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["en-hello","en-bye","en-yes","en-goodbye"]},{"id":"a1-u01-l01-e09","lesson_id":"a1-u01-l01","position":9,"type":"translate_write","skill":"translation","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"Chau"},"answer":"bye","accepted_answers":["goodbye","bye bye"],"explanation_es":"Bye es más informal que goodbye; las dos sirven para despedirte.","difficulty":1,"recommended_seconds":30,"words":["en-bye"]},{"id":"a1-u01-rev1-e03","lesson_id":"a1-u01-rev1","position":3,"type":"translate_write","skill":"translation","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"Chau"},"answer":"bye","accepted_answers":["goodbye","bye bye"],"explanation_es":"Bye es más informal que goodbye; las dos sirven para despedirte.","difficulty":1,"recommended_seconds":30,"words":["en-bye"]},{"id":"a1-u01-words-e10","lesson_id":"a1-u01-words","position":10,"type":"translation_choice","skill":"vocabulary","prompt_es":"¿Qué significa «bye»?","payload":{"type":"translation_choice","word":"bye","options":["chau","bien","por favor","buenas noches (al despedirse)"]},"answer":"chau","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"words":["en-bye"]},{"id":"a1-u01-final-e10","lesson_id":"a1-u01-final","position":10,"type":"translate_write","skill":"translation","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"Chau"},"answer":"bye","accepted_answers":["goodbye","bye bye"],"explanation_es":"Bye es más informal que goodbye; las dos sirven para despedirte.","difficulty":1,"recommended_seconds":30,"words":["en-bye"]},{"id":"it-a1-u01-l01-e06","lesson_id":"it-a1-u01-l01","position":6,"type":"fill_blank","skill":"vocabulary","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"Ciao, a ___!","translation":"¡Chau, hasta pronto!","options":["presto","bene","grazie","sì"]},"answer":"presto","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":15,"words":["it-a-presto"]},{"id":"it-a1-u01-final-e09","lesson_id":"it-a1-u01-final","position":9,"type":"fill_blank","skill":"vocabulary","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"Ciao, a ___!","translation":"¡Chau, hasta pronto!","options":["presto","bene","grazie","sì"]},"answer":"presto","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":15,"words":["it-a-presto"]},{"id":"pt-a1-u01-l01-e01","lesson_id":"pt-a1-u01-l01","position":1,"type":"translation_choice","skill":"vocabulary","prompt_es":"¿Qué significa «oi»?","payload":{"type":"translation_choice","word":"oi","options":["hola (informal)","chau","sí","hasta luego"]},"answer":"hola (informal)","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"words":["pt-oi"]},{"id":"pt-a1-u01-l01-e05","lesson_id":"pt-a1-u01-l01","position":5,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"oi","right":"hola"},{"left":"tchau","right":"chau"},{"left":"até logo","right":"hasta luego"},{"left":"sim","right":"sí"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["pt-oi","pt-tchau","pt-ate-logo","pt-sim"]},{"id":"pt-a1-u01-l01-e06","lesson_id":"pt-a1-u01-l01","position":6,"type":"fill_blank","skill":"vocabulary","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"Tchau, até ___!","translation":"¡Chau, hasta luego!","options":["logo","bem","sim","oi"]},"answer":"logo","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":15,"words":["pt-ate-logo"]},{"id":"pt-a1-u01-rev1-e03","lesson_id":"pt-a1-u01-rev1","position":3,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"boa tarde","right":"buenas tardes"},{"left":"boa noite","right":"buenas noches"},{"left":"bom dia","right":"buenos días"},{"left":"tchau","right":"chau"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["pt-boa-tarde","pt-boa-noite","pt-bom-dia","pt-tchau"]},{"id":"pt-a1-u01-rev1-e05","lesson_id":"pt-a1-u01-rev1","position":5,"type":"translate_write","skill":"translation","prompt_es":"Traduce al portugués","payload":{"type":"translate_write","source":"chau"},"answer":"tchau","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["pt-tchau"]},{"id":"pt-a1-u01-rev1-e08","lesson_id":"pt-a1-u01-rev1","position":8,"type":"fill_blank","skill":"vocabulary","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"Tchau, até ___!","translation":"¡Chau, hasta luego!","options":["logo","bem","sim","oi"]},"answer":"logo","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":15,"words":["pt-ate-logo"]},{"id":"pt-a1-u01-l03-e05","lesson_id":"pt-a1-u01-l03","position":5,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"obrigado","right":"gracias"},{"left":"desculpa","right":"perdón"},{"left":"tchau","right":"chau"},{"left":"sim","right":"sí"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["pt-obrigado","pt-desculpa","pt-tchau","pt-sim"]},{"id":"pt-a1-u01-rev2-e08","lesson_id":"pt-a1-u01-rev2","position":8,"type":"translation_choice","skill":"vocabulary","prompt_es":"¿Qué significa «tchau»?","payload":{"type":"translation_choice","word":"tchau","options":["chau","hasta luego","también","yo"]},"answer":"chau","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"words":["pt-tchau"]},{"id":"pt-a1-u01-rev2-e09","lesson_id":"pt-a1-u01-rev2","position":9,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"tchau","right":"chau"},{"left":"como você se chama?","right":"¿cómo te llamas?"},{"left":"meu nome é","right":"mi nombre es"},{"left":"desculpa","right":"perdón"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["pt-tchau","pt-como-voce-se-chama","pt-meu-nome-e","pt-desculpa"]},{"id":"pt-a1-u01-words-e02","lesson_id":"pt-a1-u01-words","position":2,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"bem","right":"bien"},{"left":"tchau","right":"chau"},{"left":"boa noite","right":"buenas noches"},{"left":"e você?","right":"¿y tú?"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["pt-bem","pt-tchau","pt-boa-noite","pt-e-voce"]},{"id":"de-a1-u01-l01-e03","lesson_id":"de-a1-u01-l01","position":3,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"guten Morgen","right":"buenos días"},{"left":"guten Abend","right":"buenas noches (al llegar)"},{"left":"tschüss","right":"chau"},{"left":"bis bald","right":"hasta pronto"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["de-guten-morgen","de-guten-abend","de-tschuss","de-bis-bald"]},{"id":"de-a1-u01-l01-e07","lesson_id":"de-a1-u01-l01","position":7,"type":"translation_choice","skill":"vocabulary","prompt_es":"¿Qué significa «guten Tag»?","payload":{"type":"translation_choice","word":"guten Tag","options":["buen día","chau","señora","hasta pronto"]},"answer":"buen día","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"words":["de-guten-tag"]},{"id":"de-a1-u01-rev1-e07","lesson_id":"de-a1-u01-rev1","position":7,"type":"translation_choice","skill":"vocabulary","prompt_es":"¿Qué significa «tschüss»?","payload":{"type":"translation_choice","word":"tschüss","options":["chau","adiós","bien","gracias"]},"answer":"chau","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"words":["de-tschuss"]},{"id":"de-a1-u01-words-e10","lesson_id":"de-a1-u01-words","position":10,"type":"match_pairs","skill":"vocabulary","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"guten Abend","right":"buenas noches (al llegar)"},{"left":"tschüss","right":"chau"},{"left":"und Ihnen?","right":"¿y usted?"},{"left":"ich heiße","right":"me llamo"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"words":["de-guten-abend","de-tschuss","de-und-ihnen","de-ich-heisse"]}],"objectives":[],"catalog":{"versions":[{"item_id":"a1-u01-l01-e07","content_hash":"v1:d7b310109ae50ddde6693314a7c62f8aa4dc420acaed9dc95233d25db9a3cab7","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"hello","right":"hola"},{"left":"bye","right":"chau"},{"left":"yes","right":"sí"},{"left":"goodbye","right":"adiós"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":null,"generator_version":null},{"item_id":"a1-u01-l01-e09","content_hash":"v1:d765742673a10bb8edc432c6e9f240c1a6afb4819cc2b394ade4fe0816d89bf8","prompt_es":"Traduce al inglés","payload":{"type":"translate_write","source":"Chau"},"answer":"bye","accepted_answers":["goodbye","bye bye"],"explanation_es":"Bye es más informal que goodbye; las dos sirven para despedirte.","difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":null,"generator_version":null},{"item_id":"en.gen.translation_choice.en-bye","content_hash":"v1:5fa0d6eee9dbe74b37155e19a40975848cb68c6c85104467465595916a1b6d61","prompt_es":"¿Qué significa «bye»?","payload":{"type":"translation_choice","word":"bye","options":["chau","bien","por favor","buenas noches (al despedirse)"]},"answer":"chau","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":"content/path.ts#translationChoice","generator_version":"1.0.0"},{"item_id":"it-a1-u01-l01-e06","content_hash":"v1:acc82dcb2c4c127fbdfee8ff9702bcf0c8e0e692462d7ff7dee3fbf988419243","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"Ciao, a ___!","translation":"¡Chau, hasta pronto!","options":["presto","bene","grazie","sì"]},"answer":"presto","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":15,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"pt-a1-u01-l01-e01","content_hash":"v1:c001dcbe9ea3cd70649eabf615aae333a188975b287ca34b320879084d026eaa","prompt_es":"¿Qué significa «oi»?","payload":{"type":"translation_choice","word":"oi","options":["hola (informal)","chau","sí","hasta luego"]},"answer":"hola (informal)","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"pt-a1-u01-l01-e05","content_hash":"v1:a7171c35c53a0f96cae9cb0273ff8116b29437f3d8401d885325c9c2bab6c087","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"oi","right":"hola"},{"left":"tchau","right":"chau"},{"left":"até logo","right":"hasta luego"},{"left":"sim","right":"sí"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":null,"generator_version":null},{"item_id":"pt-a1-u01-l01-e06","content_hash":"v1:63f52ce7f4a84da6eb231dd5c474759b0f0c60fdf2906bc308dfe638129a308c","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"Tchau, até ___!","translation":"¡Chau, hasta luego!","options":["logo","bem","sim","oi"]},"answer":"logo","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":15,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"pt.gen.match_pairs.set.pt-boa-noite+pt-boa-tarde+pt-bom-dia+pt-tchau","content_hash":"v1:5e4703d59dbb6cf1497bc37857eb94dac406a5fd558676c6afbb11fa15ec5cd4","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"boa tarde","right":"buenas tardes"},{"left":"boa noite","right":"buenas noches"},{"left":"bom dia","right":"buenos días"},{"left":"tchau","right":"chau"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":"content/path.ts#matchPairs","generator_version":"1.0.0"},{"item_id":"pt.gen.translate_write.pt-tchau","content_hash":"v1:3eb542750f93f02b9e2f42cdb3cc72682eda7fc13319fa9d3b970cd2371bac07","prompt_es":"Traduce al portugués","payload":{"type":"translate_write","source":"chau"},"answer":"tchau","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":true},"generator":"content/path.ts#translateWrite","generator_version":"1.0.0"},{"item_id":"pt-a1-u01-l03-e05","content_hash":"v1:bc5b2fa2322d4ee6f09457ecafae025c6d4a6679fe29cab14e026ea8c3b036b2","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"obrigado","right":"gracias"},{"left":"desculpa","right":"perdón"},{"left":"tchau","right":"chau"},{"left":"sim","right":"sí"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":null,"generator_version":null},{"item_id":"pt.gen.translation_choice.pt-tchau","content_hash":"v1:528a15c021d3291e9b9cbf305d1a6b4f9314e5d910dd17dd018b623ec3e7a906","prompt_es":"¿Qué significa «tchau»?","payload":{"type":"translation_choice","word":"tchau","options":["chau","hasta luego","también","yo"]},"answer":"chau","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":"content/path.ts#translationChoice","generator_version":"1.0.0"},{"item_id":"pt.gen.match_pairs.set.pt-como-voce-se-chama+pt-desculpa+pt-meu-nome-e+pt-tchau","content_hash":"v1:e81d4f9737abbddc40709b5b1ae17e146f68a6cfa78085d0c9081b2338f66d15","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"tchau","right":"chau"},{"left":"como você se chama?","right":"¿cómo te llamas?"},{"left":"meu nome é","right":"mi nombre es"},{"left":"desculpa","right":"perdón"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":"content/path.ts#matchPairs","generator_version":"1.0.0"},{"item_id":"pt.gen.match_pairs.set.pt-bem+pt-boa-noite+pt-e-voce+pt-tchau","content_hash":"v1:4ae1c0a96949d9f36531a566152aaba8ea058657593ca70a1e72cb14b98773cd","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"bem","right":"bien"},{"left":"tchau","right":"chau"},{"left":"boa noite","right":"buenas noches"},{"left":"e você?","right":"¿y tú?"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":"content/path.ts#matchPairs","generator_version":"1.0.0"},{"item_id":"de.ex.5n3stvhvvaozoa","content_hash":"v1:5199f368cd24551dd69f2e6d937613dbe49d2367ad53327923b8f81cfd842d0c","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"guten Morgen","right":"buenos días"},{"left":"guten Abend","right":"buenas noches (al llegar)"},{"left":"tschüss","right":"chau"},{"left":"bis bald","right":"hasta pronto"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":null,"generator_version":null},{"item_id":"de.ex.e4eyfxsn0707o6","content_hash":"v1:899ca6856d4b44071543e848b58c5e1f3b41a362c43c09cb1d2d9a8363c3f55f","prompt_es":"¿Qué significa «guten Tag»?","payload":{"type":"translation_choice","word":"guten Tag","options":["buen día","chau","señora","hasta pronto"]},"answer":"buen día","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"de.gen.translation_choice.de-tschuss","content_hash":"v1:de68d6a6b286b180d499ac26ec94f5cfd14fe33320fb6da325e95fa2c65bcc79","prompt_es":"¿Qué significa «tschüss»?","payload":{"type":"translation_choice","word":"tschüss"},"answer":"chau","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":12,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":"content/path.ts#translationChoice","generator_version":"1.0.0"},{"item_id":"de.gen.match_pairs.set.de-guten-abend+de-ich-heisse+de-tschuss+de-und-ihnen","content_hash":"v1:98eeea3f32cba8f1bf7cdf20ebf0f2030cfcbb7fffd39c97a40981e0ba4cd8a3","prompt_es":"Une cada palabra con su significado","payload":{"type":"match_pairs","pairs":[{"left":"guten Abend","right":"buenas noches (al llegar)"},{"left":"tschüss","right":"chau"},{"left":"und Ihnen?","right":"¿y usted?"},{"left":"ich heiße","right":"me llamo"}]},"answer":"","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":30,"grading_spec":{"mode":"pair_set","mode_version":1},"generator":"content/path.ts#matchPairs","generator_version":"1.0.0"}],"current_versions":[{"item_id":"a1-u01-l01-e07","content_hash":"v1:d7b310109ae50ddde6693314a7c62f8aa4dc420acaed9dc95233d25db9a3cab7"},{"item_id":"a1-u01-l01-e09","content_hash":"v1:d765742673a10bb8edc432c6e9f240c1a6afb4819cc2b394ade4fe0816d89bf8"},{"item_id":"en.gen.translation_choice.en-bye","content_hash":"v1:5fa0d6eee9dbe74b37155e19a40975848cb68c6c85104467465595916a1b6d61"},{"item_id":"it-a1-u01-l01-e06","content_hash":"v1:acc82dcb2c4c127fbdfee8ff9702bcf0c8e0e692462d7ff7dee3fbf988419243"},{"item_id":"pt-a1-u01-l01-e01","content_hash":"v1:c001dcbe9ea3cd70649eabf615aae333a188975b287ca34b320879084d026eaa"},{"item_id":"pt-a1-u01-l01-e05","content_hash":"v1:a7171c35c53a0f96cae9cb0273ff8116b29437f3d8401d885325c9c2bab6c087"},{"item_id":"pt-a1-u01-l01-e06","content_hash":"v1:63f52ce7f4a84da6eb231dd5c474759b0f0c60fdf2906bc308dfe638129a308c"},{"item_id":"pt.gen.match_pairs.set.pt-boa-noite+pt-boa-tarde+pt-bom-dia+pt-tchau","content_hash":"v1:5e4703d59dbb6cf1497bc37857eb94dac406a5fd558676c6afbb11fa15ec5cd4"},{"item_id":"pt.gen.translate_write.pt-tchau","content_hash":"v1:3eb542750f93f02b9e2f42cdb3cc72682eda7fc13319fa9d3b970cd2371bac07"},{"item_id":"pt-a1-u01-l03-e05","content_hash":"v1:bc5b2fa2322d4ee6f09457ecafae025c6d4a6679fe29cab14e026ea8c3b036b2"},{"item_id":"pt.gen.translation_choice.pt-tchau","content_hash":"v1:528a15c021d3291e9b9cbf305d1a6b4f9314e5d910dd17dd018b623ec3e7a906"},{"item_id":"pt.gen.match_pairs.set.pt-como-voce-se-chama+pt-desculpa+pt-meu-nome-e+pt-tchau","content_hash":"v1:e81d4f9737abbddc40709b5b1ae17e146f68a6cfa78085d0c9081b2338f66d15"},{"item_id":"pt.gen.match_pairs.set.pt-bem+pt-boa-noite+pt-e-voce+pt-tchau","content_hash":"v1:4ae1c0a96949d9f36531a566152aaba8ea058657593ca70a1e72cb14b98773cd"},{"item_id":"de.ex.5n3stvhvvaozoa","content_hash":"v1:5199f368cd24551dd69f2e6d937613dbe49d2367ad53327923b8f81cfd842d0c"},{"item_id":"de.ex.e4eyfxsn0707o6","content_hash":"v1:899ca6856d4b44071543e848b58c5e1f3b41a362c43c09cb1d2d9a8363c3f55f"},{"item_id":"de.gen.translation_choice.de-tschuss","content_hash":"v1:de68d6a6b286b180d499ac26ec94f5cfd14fe33320fb6da325e95fa2c65bcc79"},{"item_id":"de.gen.match_pairs.set.de-guten-abend+de-ich-heisse+de-tschuss+de-und-ihnen","content_hash":"v1:98eeea3f32cba8f1bf7cdf20ebf0f2030cfcbb7fffd39c97a40981e0ba4cd8a3"}],"placement_versions":[{"exercise_id":"a1-u01-l01-e07","item_id":"a1-u01-l01-e07","content_hash":"v1:d7b310109ae50ddde6693314a7c62f8aa4dc420acaed9dc95233d25db9a3cab7"},{"exercise_id":"a1-u01-l01-e09","item_id":"a1-u01-l01-e09","content_hash":"v1:d765742673a10bb8edc432c6e9f240c1a6afb4819cc2b394ade4fe0816d89bf8"},{"exercise_id":"a1-u01-rev1-e03","item_id":"a1-u01-l01-e09","content_hash":"v1:d765742673a10bb8edc432c6e9f240c1a6afb4819cc2b394ade4fe0816d89bf8"},{"exercise_id":"a1-u01-words-e10","item_id":"en.gen.translation_choice.en-bye","content_hash":"v1:5fa0d6eee9dbe74b37155e19a40975848cb68c6c85104467465595916a1b6d61"},{"exercise_id":"a1-u01-final-e10","item_id":"a1-u01-l01-e09","content_hash":"v1:d765742673a10bb8edc432c6e9f240c1a6afb4819cc2b394ade4fe0816d89bf8"},{"exercise_id":"it-a1-u01-l01-e06","item_id":"it-a1-u01-l01-e06","content_hash":"v1:acc82dcb2c4c127fbdfee8ff9702bcf0c8e0e692462d7ff7dee3fbf988419243"},{"exercise_id":"it-a1-u01-final-e09","item_id":"it-a1-u01-l01-e06","content_hash":"v1:acc82dcb2c4c127fbdfee8ff9702bcf0c8e0e692462d7ff7dee3fbf988419243"},{"exercise_id":"pt-a1-u01-l01-e01","item_id":"pt-a1-u01-l01-e01","content_hash":"v1:c001dcbe9ea3cd70649eabf615aae333a188975b287ca34b320879084d026eaa"},{"exercise_id":"pt-a1-u01-l01-e05","item_id":"pt-a1-u01-l01-e05","content_hash":"v1:a7171c35c53a0f96cae9cb0273ff8116b29437f3d8401d885325c9c2bab6c087"},{"exercise_id":"pt-a1-u01-l01-e06","item_id":"pt-a1-u01-l01-e06","content_hash":"v1:63f52ce7f4a84da6eb231dd5c474759b0f0c60fdf2906bc308dfe638129a308c"},{"exercise_id":"pt-a1-u01-rev1-e03","item_id":"pt.gen.match_pairs.set.pt-boa-noite+pt-boa-tarde+pt-bom-dia+pt-tchau","content_hash":"v1:5e4703d59dbb6cf1497bc37857eb94dac406a5fd558676c6afbb11fa15ec5cd4"},{"exercise_id":"pt-a1-u01-rev1-e05","item_id":"pt.gen.translate_write.pt-tchau","content_hash":"v1:3eb542750f93f02b9e2f42cdb3cc72682eda7fc13319fa9d3b970cd2371bac07"},{"exercise_id":"pt-a1-u01-rev1-e08","item_id":"pt-a1-u01-l01-e06","content_hash":"v1:63f52ce7f4a84da6eb231dd5c474759b0f0c60fdf2906bc308dfe638129a308c"},{"exercise_id":"pt-a1-u01-l03-e05","item_id":"pt-a1-u01-l03-e05","content_hash":"v1:bc5b2fa2322d4ee6f09457ecafae025c6d4a6679fe29cab14e026ea8c3b036b2"},{"exercise_id":"pt-a1-u01-rev2-e08","item_id":"pt.gen.translation_choice.pt-tchau","content_hash":"v1:528a15c021d3291e9b9cbf305d1a6b4f9314e5d910dd17dd018b623ec3e7a906"},{"exercise_id":"pt-a1-u01-rev2-e09","item_id":"pt.gen.match_pairs.set.pt-como-voce-se-chama+pt-desculpa+pt-meu-nome-e+pt-tchau","content_hash":"v1:e81d4f9737abbddc40709b5b1ae17e146f68a6cfa78085d0c9081b2338f66d15"},{"exercise_id":"pt-a1-u01-words-e02","item_id":"pt.gen.match_pairs.set.pt-bem+pt-boa-noite+pt-e-voce+pt-tchau","content_hash":"v1:4ae1c0a96949d9f36531a566152aaba8ea058657593ca70a1e72cb14b98773cd"},{"exercise_id":"de-a1-u01-l01-e03","item_id":"de.ex.5n3stvhvvaozoa","content_hash":"v1:5199f368cd24551dd69f2e6d937613dbe49d2367ad53327923b8f81cfd842d0c"},{"exercise_id":"de-a1-u01-l01-e07","item_id":"de.ex.e4eyfxsn0707o6","content_hash":"v1:899ca6856d4b44071543e848b58c5e1f3b41a362c43c09cb1d2d9a8363c3f55f"},{"exercise_id":"de-a1-u01-rev1-e07","item_id":"de.gen.translation_choice.de-tschuss","content_hash":"v1:de68d6a6b286b180d499ac26ec94f5cfd14fe33320fb6da325e95fa2c65bcc79"},{"exercise_id":"de-a1-u01-words-e10","item_id":"de.gen.match_pairs.set.de-guten-abend+de-ich-heisse+de-tschuss+de-und-ihnen","content_hash":"v1:98eeea3f32cba8f1bf7cdf20ebf0f2030cfcbb7fffd39c97a40981e0ba4cd8a3"}],"option_sets":[{"item_id":"en.gen.translation_choice.en-bye","version_hash":"v1:5fa0d6eee9dbe74b37155e19a40975848cb68c6c85104467465595916a1b6d61","options_hash":"v1:9adf8eb0ce3edf5b5ec00221f7b53015393b396115d57b44b39edfb25fe8db3e","format":"polygo.options.v1","options":[{"text":"chau","reading":null,"audio":null,"image":null},{"text":"bien","reading":null,"audio":null,"image":null},{"text":"por favor","reading":null,"audio":null,"image":null},{"text":"buenas noches (al despedirse)","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":"content/path.ts#translationChoice","generator_version":"1.0.0"},{"item_id":"it-a1-u01-l01-e06","version_hash":"v1:acc82dcb2c4c127fbdfee8ff9702bcf0c8e0e692462d7ff7dee3fbf988419243","options_hash":"v1:ffa00bfb6f5e376bfa2d8af3864aaf4804e0e44a0b71310921a6807751b9961a","format":"polygo.options.v1","options":[{"text":"presto","reading":null,"audio":null,"image":null},{"text":"bene","reading":null,"audio":null,"image":null},{"text":"grazie","reading":null,"audio":null,"image":null},{"text":"sì","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"pt-a1-u01-l01-e01","version_hash":"v1:c001dcbe9ea3cd70649eabf615aae333a188975b287ca34b320879084d026eaa","options_hash":"v1:906d055e7c99b28f7d96f78030a8d975b61b037c32011df31e12e9f5d06a9586","format":"polygo.options.v1","options":[{"text":"hola (informal)","reading":null,"audio":null,"image":null},{"text":"chau","reading":null,"audio":null,"image":null},{"text":"sí","reading":null,"audio":null,"image":null},{"text":"hasta luego","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"pt-a1-u01-l01-e06","version_hash":"v1:63f52ce7f4a84da6eb231dd5c474759b0f0c60fdf2906bc308dfe638129a308c","options_hash":"v1:b917dfbdd8233c85b02f2ec794e59e49e5e325cc9b567132c3c9abaa6bd0d61e","format":"polygo.options.v1","options":[{"text":"logo","reading":null,"audio":null,"image":null},{"text":"bem","reading":null,"audio":null,"image":null},{"text":"sim","reading":null,"audio":null,"image":null},{"text":"oi","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"pt.gen.translation_choice.pt-tchau","version_hash":"v1:528a15c021d3291e9b9cbf305d1a6b4f9314e5d910dd17dd018b623ec3e7a906","options_hash":"v1:8b63d9869f56fbc8d830e5eef31777ba9f152dfafe13a3d4949ec7951709e88f","format":"polygo.options.v1","options":[{"text":"chau","reading":null,"audio":null,"image":null},{"text":"hasta luego","reading":null,"audio":null,"image":null},{"text":"también","reading":null,"audio":null,"image":null},{"text":"yo","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":"content/path.ts#translationChoice","generator_version":"1.0.0"},{"item_id":"de.ex.e4eyfxsn0707o6","version_hash":"v1:899ca6856d4b44071543e848b58c5e1f3b41a362c43c09cb1d2d9a8363c3f55f","options_hash":"v1:c61d00775ac609b2600a7da11f0d8725037867290ac57e8aafd34641eb77a99e","format":"polygo.options.v1","options":[{"text":"buen día","reading":null,"audio":null,"image":null},{"text":"chau","reading":null,"audio":null,"image":null},{"text":"señora","reading":null,"audio":null,"image":null},{"text":"hasta pronto","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null},{"item_id":"de.gen.translation_choice.de-tschuss","version_hash":"v1:de68d6a6b286b180d499ac26ec94f5cfd14fe33320fb6da325e95fa2c65bcc79","options_hash":"v1:a0cb58e020a97cea97b17fa7cd616ae999533dd20afc0201faa5bd6cb8831a7e","format":"polygo.options.v1","options":[{"text":"chau","reading":null,"audio":null,"image":null},{"text":"adiós","reading":null,"audio":null,"image":null},{"text":"bien","reading":null,"audio":null,"image":null},{"text":"gracias","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":"content/path.ts#translationChoice","generator_version":"1.0.0"}],"placement_option_sets":[{"exercise_id":"a1-u01-words-e10","item_id":"en.gen.translation_choice.en-bye","options_hash":"v1:9adf8eb0ce3edf5b5ec00221f7b53015393b396115d57b44b39edfb25fe8db3e"},{"exercise_id":"it-a1-u01-l01-e06","item_id":"it-a1-u01-l01-e06","options_hash":"v1:ffa00bfb6f5e376bfa2d8af3864aaf4804e0e44a0b71310921a6807751b9961a"},{"exercise_id":"it-a1-u01-final-e09","item_id":"it-a1-u01-l01-e06","options_hash":"v1:ffa00bfb6f5e376bfa2d8af3864aaf4804e0e44a0b71310921a6807751b9961a"},{"exercise_id":"pt-a1-u01-l01-e01","item_id":"pt-a1-u01-l01-e01","options_hash":"v1:906d055e7c99b28f7d96f78030a8d975b61b037c32011df31e12e9f5d06a9586"},{"exercise_id":"pt-a1-u01-l01-e06","item_id":"pt-a1-u01-l01-e06","options_hash":"v1:b917dfbdd8233c85b02f2ec794e59e49e5e325cc9b567132c3c9abaa6bd0d61e"},{"exercise_id":"pt-a1-u01-rev1-e08","item_id":"pt-a1-u01-l01-e06","options_hash":"v1:b917dfbdd8233c85b02f2ec794e59e49e5e325cc9b567132c3c9abaa6bd0d61e"},{"exercise_id":"pt-a1-u01-rev2-e08","item_id":"pt.gen.translation_choice.pt-tchau","options_hash":"v1:8b63d9869f56fbc8d830e5eef31777ba9f152dfafe13a3d4949ec7951709e88f"},{"exercise_id":"de-a1-u01-l01-e07","item_id":"de.ex.e4eyfxsn0707o6","options_hash":"v1:c61d00775ac609b2600a7da11f0d8725037867290ac57e8aafd34641eb77a99e"},{"exercise_id":"de-a1-u01-rev1-e07","item_id":"de.gen.translation_choice.de-tschuss","options_hash":"v1:a0cb58e020a97cea97b17fa7cd616ae999533dd20afc0201faa5bd6cb8831a7e"}]}}$content$::jsonb;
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
