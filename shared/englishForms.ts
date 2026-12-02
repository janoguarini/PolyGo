/**
 * Formas del inglés que comparten el corrector (shared/answers.ts, corrector 1.2.0) y el detector de
 * patrones del Coach (shared/errorPatternsEnEs.ts): verbos irregulares frecuentes, cuándo dos
 * palabras son formas del mismo verbo, y pares que se confunden aunque difieran en una letra.
 * Sin dependencias, para que lo importen los dos sin ciclos.
 */

const IRREGULAR = `
be was/were been; become became become; begin began begun; break broke broken; bring brought brought;
build built built; buy bought bought; catch caught caught; choose chose chosen; come came come;
cost cost cost; cut cut cut; do did done; draw drew drawn; drink drank drunk; drive drove driven;
eat ate eaten; fall fell fallen; feel felt felt; fight fought fought; find found found; fly flew flown;
forget forgot forgotten; forgive forgave forgiven; get got got/gotten; give gave given; go went gone;
grow grew grown; have had had; hear heard heard; hide hid hidden; hit hit hit; hold held held;
hurt hurt hurt; keep kept kept; know knew known; learn learnt/learned learnt/learned; leave left left;
lend lent lent; let let let; lose lost lost; make made made; mean meant meant; meet met met;
pay paid paid; put put put; read read read; ride rode ridden; ring rang rung; rise rose risen;
run ran run; say said said; see saw seen; sell sold sold; send sent sent; set set set; shake shook shaken;
shut shut shut; sing sang sung; sit sat sat; sleep slept slept; speak spoke spoken; spend spent spent;
stand stood stood; steal stole stolen; swim swam swum; take took taken; teach taught taught;
tear tore torn; tell told told; think thought thought; throw threw thrown; understand understood understood;
wake woke woken; wear wore worn; win won won; write wrote written
`;

interface Verb {
  base: string;
  past: string[];
  participle: string[];
}

const VERBS: Verb[] = IRREGULAR.split(';')
  .map((v) => v.trim().split(/\s+/))
  .filter((p) => p.length === 3)
  .map(([base, past, participle]) => ({
    base: base!,
    past: past!.split('/'),
    participle: participle!.split('/'),
  }));

export const FORM_TO_BASE = new Map<string, string>();
for (const v of VERBS) {
  for (const form of [v.base, ...v.past, ...v.participle, `${v.base}s`, `${v.base}ing`]) {
    if (!FORM_TO_BASE.has(form)) FORM_TO_BASE.set(form, v.base);
  }
  // -ing con la e muda («take» → «taking»).
  if (v.base.endsWith('e')) FORM_TO_BASE.set(`${v.base.slice(0, -1)}ing`, v.base);
}
export const IRREGULAR_PARTICIPLES = new Set(VERBS.flatMap((v) => v.participle));
export const IRREGULAR_PASTS = new Set(VERBS.flatMap((v) => v.past));

/** Bases posibles de una palabra (irregulares por tabla; regulares quitando -ed, -ing, -s). */
function lemmas(word: string): Set<string> {
  const out = new Set<string>([word]);
  const irregular = FORM_TO_BASE.get(word);
  if (irregular) out.add(irregular);
  const strip = (suffix: string) => (word.endsWith(suffix) ? word.slice(0, -suffix.length) : null);
  for (const stem of [strip('ing'), strip('ed'), strip('es'), strip('s')]) {
    if (!stem || stem.length < 2) continue;
    out.add(stem);
    out.add(`${stem}e`); // «liked» → «like»
    if (/(.)\1$/.test(stem)) out.add(stem.slice(0, -1)); // «stopped» → «stop»
  }
  const ies = strip('ies');
  if (ies) out.add(`${ies}y`);
  const ied = strip('ied');
  if (ied) out.add(`${ied}y`);
  return out;
}

/** ¿Son dos formas del mismo verbo? («went» y «gone», «taking» y «taken»). */
export function sameVerb(a: string, b: string): boolean {
  if (a === b) return false;
  const la = lemmas(a);
  for (const l of lemmas(b)) {
    // Una base sólo cuenta si es un verbo conocido o si la otra palabra es esa base (regulares).
    if (la.has(l) && (FORM_TO_BASE.has(l) || l === a || l === b)) return true;
  }
  return false;
}

/**
 * Palabras distintas que se escriben casi igual y se confunden de verdad: nunca son tipeo entre sí.
 */
const CONFUSABLE_PAIRS: readonly (readonly [string, string])[] = [
  ['than', 'then'],
  ['were', 'where'],
  ['were', 'we'],
  ['your', "you're"],
  ['your', 'youre'],
  ['its', "it's"],
  ['there', 'their'],
  ['there', "they're"],
  ['their', "they're"],
  ['to', 'too'],
  ['of', 'off'],
  ['quite', 'quiet'],
  ['lose', 'loose'],
  ['who', 'how'],
  ['want', 'went'],
  ['live', 'life'],
  ['form', 'from'],
  ['through', 'though'],
  ['bought', 'brought'],
  ['week', 'weak'],
  ['buy', 'by'],
  ['hear', 'here'],
  ['know', 'now'],
  ['since', 'science'],
];

const CONFUSABLE = new Set(CONFUSABLE_PAIRS.flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));

/** ¿Son dos palabras que se confunden de verdad (no un tipeo)? */
export const confusable = (a: string, b: string) => CONFUSABLE.has(`${a}|${b}`);
