/** Lista de frases de ejemplo de los temas de dos palabras, por curso: npx tsx tools/dev-local/pairs.mts */
import { pairDrills, type PairPhrases } from '../../shared/coachPairs';
import { DB, pg, PORTS } from './config.mjs';

const PAIRS: Record<string, [string, [string, string]][]> = {
  'en<es': [
    ['confusion', ['am', 'are']],
    ['confusion', ['they', 'we']],
    ['confusion', ['night', 'morning']],
    ['vocab_meaning', ['goodbye', 'sí']],
    ['vocab_meaning', ['kitchen', 'baño']],
    ['confusion', ['his', 'her']],
  ],
  'en<pt': [
    ['confusion', ['am', 'are']],
    ['confusion', ['night', 'morning']],
    ['confusion', ['Monday', 'Tuesday']],
  ],
  'en<it': [
    ['confusion', ['am', 'are']],
    ['confusion', ['night', 'morning']],
    ['confusion', ['Monday', 'Tuesday']],
  ],
  'en<fr': [
    ['confusion', ['am', 'are']],
    ['confusion', ['night', 'morning']],
    ['confusion', ['Monday', 'Tuesday']],
  ],
  'es<en': [
    ['confusion', ['madre', 'padre']],
    ['confusion', ['lunes', 'martes']],
    ['confusion', ['agua', 'leche']],
  ],
  'fr<es': [
    ['confusion', ['mère', 'père']],
    ['confusion', ['lundi', 'mardi']],
    ['confusion', ['eau', 'lait']],
  ],
  'it<es': [
    ['confusion', ['madre', 'padre']],
    ['confusion', ['lunedì', 'martedì']],
    ['confusion', ['acqua', 'latte']],
  ],
  'pt<es': [
    ['confusion', ['mãe', 'pai']],
    ['confusion', ['segunda-feira', 'terça-feira']],
    ['confusion', ['água', 'leite']],
  ],
  'zh<es': [
    ['confusion', ['妈妈', '爸爸']],
    ['confusion', ['他', '她']],
    ['confusion', ['水', '茶']],
  ],
};
const db = new pg.Client({ host: '127.0.0.1', port: PORTS.db, user: 'postgres', database: DB });
await db.connect();
for (const [course, list] of Object.entries(PAIRS)) {
  const [target, source] = course.split('<');
  console.log(`\n## ${course}`);
  for (const [pattern, pair] of list) {
    const t0 = Date.now();
    const { rows } = await db.query('select public.coach_pair_phrases($1, $2, $3) as j', [
      target,
      source,
      pair,
    ]);
    const duels = pairDrills(pattern, pair, rows[0].j as PairPhrases)?.duels ?? [];
    console.log(`\n**${pair.join(' / ')}** · ${duels.length} frases · ${Date.now() - t0} ms`);
    for (const d of duels.slice(0, 5))
      console.log(`- ${d.sentence} → ${d.answer} (no ${d.options[1]}) · ${d.help}`);
  }
}
await db.end();
