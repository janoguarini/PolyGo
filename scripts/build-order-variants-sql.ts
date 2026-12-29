/**
 * Migración con los otros órdenes correctos de «ordenar palabras» (content/order-variants.ts) para lo que
 * ya está cargado: los ítems de lecciones de todos los cursos (versión nueva, la anterior queda) y los dos
 * bancos de Ranked. Escribe también su reversión.
 *
 * Uso: npx tsx scripts/build-order-variants-sql.ts <items.json> <salida.sql> <reversión.sql>
 *
 * `items.json`: las versiones vigentes de los ítems order_words de una base con el contenido de
 * producción (nunca usuarios):
 *   select json_agg(x) from (select i.id, i.language_code l, v.content_hash h, v.prompt_es, v.payload,
 *     v.answer, v.accepted_answers, v.explanation_es, v.difficulty, v.recommended_seconds, v.grading_spec
 *     from exercise_items i join exercise_item_versions v on v.id = i.current_version_id
 *     where i.type = 'order_words' order by i.id) x
 *
 * El hash de cada versión se calcula acá (content/versions.ts) y la base lo guarda. Si la versión vigente
 * de un ítem no es ni la esperada ni la nueva, la migración falla entera: no pisa contenido desconocido.
 */
import { readFileSync, writeFileSync } from 'node:fs';

import { withOrderVariants } from '../content/order-variants';
import { RANKED_BANK_LANGUAGES, rankedBankSentences } from '../content/ranked-bank';
import { versionHash, type VersionContent } from '../content/versions';
import { wordRushSentenceRows } from '../content/word-rush/sql';
import type { GradingSpec } from '../shared/grading';
import { assertNoDelimiters } from './content-sql';

type Item = VersionContent & { id: string; l: string; h: string; grading_spec: GradingSpec };

const [itemsFile, out, down] = process.argv.slice(2);
if (!itemsFile || !out || !down) {
  console.error('Uso: build-order-variants-sql.ts <items.json> <salida.sql> <reversión.sql>');
  process.exit(1);
}

const items = JSON.parse(readFileSync(itemsFile, 'utf8')) as Item[];
/** Lista de respuestas aceptadas → su lugar en `sets` (muchos ítems comparten la misma). */
const sets: string[][] = [];
const setAt = new Map<string, number>();
const setOf = (accepted: string[]) => {
  const key = JSON.stringify(accepted);
  if (!setAt.has(key)) setAt.set(key, sets.push(accepted) - 1);
  return setAt.get(key)!;
};

const lines: string[] = [];
for (const { id, l, h, grading_spec: spec, ...content } of items) {
  if (versionHash(content, spec) !== h)
    throw new Error(`${id}: el hash no coincide con su contenido`);
  const accepted = withOrderVariants(l, content.answer, content.accepted_answers);
  if (accepted.length === content.accepted_answers.length) continue;
  const next = versionHash({ ...content, accepted_answers: accepted }, spec);
  lines.push([id, h, next, setOf(accepted)].join(' '));
}

const bank = [
  ...RANKED_BANK_LANGUAGES.flatMap((l) =>
    rankedBankSentences(l).map((s) => ({ t: 'b', id: s.id, l, s: s.answer, a: s.acceptedAnswers })),
  ),
  ...wordRushSentenceRows().map((s) => ({
    t: 'w',
    id: s.id,
    l: s.language_code as string,
    s: s.answer,
    a: s.accepted_answers,
  })),
].flatMap(({ t, id, l, s, a }) => {
  const added = withOrderVariants(l, s).filter((v) => a.includes(v));
  return added.length ? [{ t, id, a, b: a.filter((v) => !added.includes(v)) }] : [];
});

const payload = JSON.stringify({ sets, bank });
const list = lines.join('\n');
assertNoDelimiters(payload + list);
if (/\$(items|data|run)\$/.test(payload + list))
  throw new Error('el contenido tiene un delimitador');

const head = (
  title: string,
) => `-- =====================================================================
-- ${title}
-- Generada por scripts/build-order-variants-sql.ts (content/order-variants.ts). NO editar a mano.
-- ${lines.length} ítems de lecciones · ${bank.length} frases de los bancos de Ranked
-- =====================================================================
`;
const table = `
create temporary table _order_variants on commit drop as
select split_part(line, ' ', 1) as item_id, split_part(line, ' ', 2) as old_hash,
  split_part(line, ' ', 3) as new_hash, split_part(line, ' ', 4)::int as set_at
from regexp_split_to_table($items$${list}$items$, E'\\n') as line;
create unique index on _order_variants (item_id);
analyze _order_variants;
`;

writeFileSync(
  out,
  `${head('Otros órdenes correctos de «ordenar palabras»: lecciones y Ranked')}
begin;
set local lock_timeout = '5s';
${table}
do $run$
declare
  d constant jsonb := $data$${payload}$data$::jsonb;
  v_bad text;
begin

perform 1 from public.exercise_items i join _order_variants o on o.item_id = i.id order by i.id for update of i;

select string_agg(item_id, ', ') into v_bad from (
  select o.item_id from _order_variants o
  left join public.exercise_items i on i.id = o.item_id
  left join public.exercise_item_versions v on v.id = i.current_version_id
  where v.content_hash is null or v.content_hash not in (o.old_hash, o.new_hash)
  order by 1 limit 5
) z;
if v_bad is not null then
  raise exception 'order_variants: ítems con otra versión vigente: %', v_bad;
end if;

-- Versión nueva: la anterior con más respuestas aceptadas. Si ya existe, se reutiliza.
insert into public.exercise_item_versions (item_id, version, content_hash, prompt_es, payload, answer,
  accepted_answers, explanation_es, difficulty, recommended_seconds, grading_spec, generator, generator_version)
select v.item_id, (select max(m.version) + 1 from public.exercise_item_versions m where m.item_id = v.item_id),
  o.new_hash, v.prompt_es, v.payload, v.answer,
  array(select jsonb_array_elements_text(d -> 'sets' -> o.set_at)),
  v.explanation_es, v.difficulty, v.recommended_seconds, v.grading_spec, v.generator, v.generator_version
from _order_variants o
join public.exercise_item_versions v on v.item_id = o.item_id and v.content_hash = o.old_hash
where not exists (select 1 from public.exercise_item_versions n
                  where n.item_id = o.item_id and n.content_hash = o.new_hash);

update public.exercise_items i set current_version_id = v.id
from _order_variants o
join public.exercise_item_versions v on v.item_id = o.item_id and v.content_hash = o.new_hash
where i.id = o.item_id and i.current_version_id is distinct from v.id;

-- La copia que leen la app y Ranked, junto con su versión.
update public.exercises e set accepted_answers = v.accepted_answers, item_version_id = v.id
from _order_variants o
join public.exercise_item_versions v on v.item_id = o.item_id and v.content_hash = o.new_hash
where e.item_id = o.item_id and e.item_version_id is distinct from v.id;

-- Bancos de Ranked.
update public.ranked_bank_sentences s set accepted_answers = array(select jsonb_array_elements_text(x.a))
from jsonb_to_recordset(d -> 'bank') as x(t text, id text, a jsonb)
where x.t = 'b' and s.id = x.id;
update public.word_rush_sentences s set accepted_answers = array(select jsonb_array_elements_text(x.a))
from jsonb_to_recordset(d -> 'bank') as x(t text, id text, a jsonb)
where x.t = 'w' and s.id = x.id;

end
$run$;
commit;
`,
  'utf8',
);

writeFileSync(
  down,
  `${head('Vuelta atrás: cada ítem vuelve a su versión anterior y los bancos, a sus respuestas')}
-- Las versiones nuevas quedan guardadas (hay respuestas de personas que las usan); dejan de estar vigentes.
begin;
set local lock_timeout = '5s';
${table}
do $run$
declare
  d constant jsonb := $data$${JSON.stringify({ bank })}$data$::jsonb;
begin

update public.exercise_items i set current_version_id = v.id
from _order_variants o
join public.exercise_item_versions v on v.item_id = o.item_id and v.content_hash = o.old_hash
where i.id = o.item_id and i.current_version_id is distinct from v.id;

update public.exercises e set accepted_answers = v.accepted_answers, item_version_id = v.id
from _order_variants o
join public.exercise_item_versions v on v.item_id = o.item_id and v.content_hash = o.old_hash
where e.item_id = o.item_id and e.item_version_id is distinct from v.id;

update public.ranked_bank_sentences s set accepted_answers = array(select jsonb_array_elements_text(x.b))
from jsonb_to_recordset(d -> 'bank') as x(t text, id text, b jsonb)
where x.t = 'b' and s.id = x.id;
update public.word_rush_sentences s set accepted_answers = array(select jsonb_array_elements_text(x.b))
from jsonb_to_recordset(d -> 'bank') as x(t text, id text, b jsonb)
where x.t = 'w' and s.id = x.id;

end
$run$;
commit;
`,
  'utf8',
);
console.log(
  `OK: ${lines.length} de ${items.length} ítems, ${bank.length} frases de Ranked, ${sets.length} listas`,
);
