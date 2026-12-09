-- =====================================================================
-- Español neutro en el contenido de los cursos (docs/NEUTRAL_SPANISH.md). Generada por
-- scripts/build-neutral-spanish-sql.ts (diff contra la foto previa). NO editar a mano.
-- 0 unidades · 2 lecciones · 1 palabras · 4 ejercicios · 0 objetivos
-- Versiones nuevas: 2 · ubicaciones con versión: 4 · conjuntos de opciones: 1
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
  d constant jsonb := $content${"units":[],"lessons":[{"id":"de-a1-u01-l05","unit_id":"de-a1-u01","position":7,"title_es":"Una conversación completa","objective_es":"Saludar, presentarse y despedirse en una conversación.","intro":{"explanation":"Una conversación corta en alemán: saludo (guten Tag / hallo), pregunta (wie geht's?), presentación (ich heiße…) y despedida (tschüss, auf Wiedersehen, bis bald). Recuerda el registro: du con amigos, Sie con desconocidos. Y vielen Dank es muchas gracias.","examples":[{"target":"Guten Abend, Frau Weber! Wie geht's?","base":"¡Buenas noches, señora Weber! ¿Qué tal?"},{"target":"Vielen Dank! Bis bald!","base":"¡Muchas gracias! ¡Hasta pronto!"}]},"takeaways":["Armas una conversación corta del saludo a la despedida.","Usas du o Sie según con quién hablas."]},{"id":"de-a1-u03-l02","unit_id":"de-a1-u03","position":2,"title_es":"Sechs bis zwölf","objective_es":"Contar del 6 al 12.","intro":{"explanation":"Del 6 al 12: sechs, sieben, acht, neun, zehn, elf, zwölf. Sechs se dice «zeks»: la s del principio es zumbada y chs suena ks; la ch de acht es áspera, como la j de «ajo»; la s delante de vocal suena como una s zumbada: sieben. Elf (11) y zwölf (12) son irregulares, como once y doce. Ojo: elf es un número, no un duende.","examples":[{"target":"Sechs, sieben, acht, neun, zehn.","base":"6, 7, 8, 9, 10."},{"target":"Elf und eins ist zwölf.","base":"Once más uno son doce."}]},"takeaways":["Cuentas del 6 al 12: sechs, sieben, acht, neun, zehn, elf, zwölf.","Elf y zwölf son irregulares, como once y doce."]}],"words":[{"id":"de-er-hat","language_code":"de","unit_id":"de-a1-u04","text":"er hat","translation_es":"él tiene","accepted_translations":[],"ipa":null,"romanization":null,"emoji":null,"example_en":"Er hat zwei Kinder.","example_es":"Él tiene dos hijos.","difficulty":1,"tags":["verbs"]}],"exercises":[{"id":"de-a2-u11-l01-e06","lesson_id":"de-a2-u11-l01","position":6,"type":"fill_blank","skill":"grammar","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"Ich freue mich ___ das Geschenk. Danke!","translation":"Me alegra el regalo. ¡Gracias!","options":["über","auf","mit","in"]},"answer":"über","accepted_answers":[],"explanation_es":"El regalo ya está aquí: sich freuen über. Con auf se habla de algo que todavía viene.","difficulty":1,"recommended_seconds":15,"words":["de-sich-freuen"]},{"id":"de-a2-u11-final-e10","lesson_id":"de-a2-u11-final","position":10,"type":"fill_blank","skill":"grammar","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"Ich freue mich ___ das Geschenk. Danke!","translation":"Me alegra el regalo. ¡Gracias!","options":["über","auf","mit","in"]},"answer":"über","accepted_answers":[],"explanation_es":"El regalo ya está aquí: sich freuen über. Con auf se habla de algo que todavía viene.","difficulty":1,"recommended_seconds":15,"words":["de-sich-freuen"]},{"id":"de-b1-u05-l04-e06","lesson_id":"de-b1-u05-l04","position":6,"type":"order_words","skill":"sentence_building","prompt_es":"Ordena las palabras","payload":{"type":"order_words","tokens":["Ich","weiß","nicht","wo","mein","Lebenslauf","ist"],"translation":"No sé dónde está mi currículum."},"answer":"Ich weiß nicht, wo mein Lebenslauf ist.","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":25,"words":["de-lebenslauf"]},{"id":"de-b1-u05-rev2-e01","lesson_id":"de-b1-u05-rev2","position":1,"type":"order_words","skill":"sentence_building","prompt_es":"Ordena las palabras","payload":{"type":"order_words","tokens":["Ich","weiß","nicht","wo","mein","Lebenslauf","ist"],"translation":"No sé dónde está mi currículum."},"answer":"Ich weiß nicht, wo mein Lebenslauf ist.","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":25,"words":["de-lebenslauf"]}],"objectives":[],"catalog":{"versions":[{"item_id":"de.ex.4cq3qocvmy2q44","content_hash":"v1:74d8fafe1e6d5bb775caf082d026457cb35bfbf900a2256d820870d295badce7","prompt_es":"Completa la frase","payload":{"type":"fill_blank","sentence":"Ich freue mich ___ das Geschenk. Danke!","translation":"Me alegra el regalo. ¡Gracias!","options":["über","auf","mit","in"]},"answer":"über","accepted_answers":[],"explanation_es":"El regalo ya está aquí: sich freuen über. Con auf se habla de algo que todavía viene.","difficulty":1,"recommended_seconds":15,"grading_spec":{"mode":"exact_option","mode_version":1},"generator":null,"generator_version":null},{"item_id":"de.ex.l1c9ry0gi62hm7","content_hash":"v1:471f6d91d0e0c9757b635da99f9a5e243d4f870bbfb838a13c16d7ce5246167d","prompt_es":"Ordena las palabras","payload":{"type":"order_words","tokens":["Ich","weiß","nicht","wo","mein","Lebenslauf","ist"],"translation":"No sé dónde está mi currículum."},"answer":"Ich weiß nicht, wo mein Lebenslauf ist.","accepted_answers":[],"explanation_es":null,"difficulty":1,"recommended_seconds":25,"grading_spec":{"mode":"normalized_text","mode_version":1,"normalizer":"polygo.answers.v1","typo_tolerance":false},"generator":null,"generator_version":null}],"current_versions":[{"item_id":"de.ex.4cq3qocvmy2q44","content_hash":"v1:74d8fafe1e6d5bb775caf082d026457cb35bfbf900a2256d820870d295badce7"},{"item_id":"de.ex.l1c9ry0gi62hm7","content_hash":"v1:471f6d91d0e0c9757b635da99f9a5e243d4f870bbfb838a13c16d7ce5246167d"}],"placement_versions":[{"exercise_id":"de-a2-u11-l01-e06","item_id":"de.ex.4cq3qocvmy2q44","content_hash":"v1:74d8fafe1e6d5bb775caf082d026457cb35bfbf900a2256d820870d295badce7"},{"exercise_id":"de-a2-u11-final-e10","item_id":"de.ex.4cq3qocvmy2q44","content_hash":"v1:74d8fafe1e6d5bb775caf082d026457cb35bfbf900a2256d820870d295badce7"},{"exercise_id":"de-b1-u05-l04-e06","item_id":"de.ex.l1c9ry0gi62hm7","content_hash":"v1:471f6d91d0e0c9757b635da99f9a5e243d4f870bbfb838a13c16d7ce5246167d"},{"exercise_id":"de-b1-u05-rev2-e01","item_id":"de.ex.l1c9ry0gi62hm7","content_hash":"v1:471f6d91d0e0c9757b635da99f9a5e243d4f870bbfb838a13c16d7ce5246167d"}],"option_sets":[{"item_id":"de.ex.4cq3qocvmy2q44","version_hash":"v1:74d8fafe1e6d5bb775caf082d026457cb35bfbf900a2256d820870d295badce7","options_hash":"v1:103dab3db4de73e9bd69a3fbba95e4564c9bafa66f247d0af063a108547b4ab3","format":"polygo.options.v1","options":[{"text":"über","reading":null,"audio":null,"image":null},{"text":"auf","reading":null,"audio":null,"image":null},{"text":"mit","reading":null,"audio":null,"image":null},{"text":"in","reading":null,"audio":null,"image":null}],"answer_index":0,"origin":"catalog","generator":null,"generator_version":null}],"placement_option_sets":[{"exercise_id":"de-a2-u11-l01-e06","item_id":"de.ex.4cq3qocvmy2q44","options_hash":"v1:103dab3db4de73e9bd69a3fbba95e4564c9bafa66f247d0af063a108547b4ab3"},{"exercise_id":"de-a2-u11-final-e10","item_id":"de.ex.4cq3qocvmy2q44","options_hash":"v1:103dab3db4de73e9bd69a3fbba95e4564c9bafa66f247d0af063a108547b4ab3"}]}}$content$::jsonb;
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
