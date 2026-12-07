import { HAN } from '../shared/languages';
import { hasKana, jaFold, jaTokenReading, jaTokens } from '../shared/japanese';
import { JA_ALL_COURSE, JA_ALL_LEVELS, JA_B1_PATH, JA_PATH, jaReadings } from './ja-course';
import { jaB1WordForms, jaWordForms } from './ja-forms';
import { AUTHORED_ID } from './ids-lock';
import type { PathUnit } from './index';
import { englishTexts, gradingProblems } from './supplement-checks';
import type { ExerciseDef, WordDef } from './types';

/**
 * Reglas del japonés A1 U1–U16 y A2 U1–U12 (content/ja-course.ts, docs/JA_A1_A2.md). Las usan
 * content/__tests__/ja.test.ts, scripts/ja-check.ts y el generador de SQL. Vacío = válido. Son las del
 * alemán (content/de-checks.ts) con la escritura japonesa:
 *
 * - Estándar de lección, ids propios, 14–20 palabras por unidad, objetivo y gramática declarados.
 * - Palabras: ids ja-, romaji Hepburn que coincide con el kana (las que tienen kanji traen su escritura
 *   en kana en acceptedTexts), verbos en ます con su grupo, adjetivos -i terminados en い.
 * - Vocabulario: el japonés se escribe con espacios entre palabras y partículas; cada palabra es una
 *   forma enseñada antes (o derivada de una: content/ja-forms.ts), una palabra ya introducida en la
 *   unidad, un nombre declarado, el apoyo de la unidad o un número (con un contador enseñado).
 * - Lectura: toda palabra con kanji o con números tiene romaji (vocabulario, formas derivadas o
 *   `readings` de la unidad), así la app puede ponerlo encima.
 * - Corrección del servidor, context_choice sin `words`, con «?» y explicación.
 * - B1 (docs/JA_B1.md): 8–10 ejercicios por lección, 4–5 estímulos por unidad con 2–3 preguntas cada
 *   uno, audio hasta 1.0, y las formas del B1 (potencial, volitiva, pasiva, causativa, ば, なければ…:
 *   jaB1WordForms) cuentan como enseñadas sólo en las unidades B1.
 */

const PRODUCTION = new Set(['translate_write', 'short_answer']);
const CONTACT = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|\b\d{3}-\d{4}\b|https?:\/\//i;
const MIN_WORDS = 14;
const MAX_WORDS = 20;
const MAX_SUPPORT = 90;
const ROMAJI = /^[A-Za-zāīūēōĀĪŪĒŌ' -]+$/;
const ID_PLACEHOLDER = ['ja', 'ex', 'new'].join('.');

/** Para comparar textos y traducciones: sin tildes, mayúsculas, paréntesis ni signos. */
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-̇̉-ͯ]/g, '')
    .normalize('NFC')
    .replace(/\(.*?\)/g, '')
    .replace(/[¿?¡!.,。、？！]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const isJaToken = (t: string) => hasKana(t) || HAN.test(t) || /\d/.test(t);

/** Palabras japonesas (y números) de un texto. Las letras latinas sueltas se informan aparte. */
export const jaWords = (text: string) => jaTokens(text).filter(isJaToken);
const latinWords = (text: string) =>
  hasKana(text) || HAN.test(text) ? jaTokens(text).filter((t) => /^[A-Za-z]+$/.test(t)) : [];

/** Formas de una palabra: sus palabras y lo que se deriva (conjugaciones). */
const formsOf = (w: WordDef) => [
  ...new Set([
    ...(jaWordForms(w) ?? []).map((f) => f.text),
    ...[w.text, ...(w.acceptedTexts ?? [])].flatMap(jaWords),
  ]),
];

const jaTexts = (e: ExerciseDef) => englishTexts(e);

function addPathForms(out: Set<string>, p: PathUnit) {
  p.unit.words.flatMap(formsOf).forEach((t) => out.add(t));
  p.unit.words.flatMap((w) => jaWords(w.exampleEn)).forEach((t) => out.add(t));
  for (const l of p.lessons) {
    for (const x of l.intro?.examples ?? []) jaWords(x.target).forEach((t) => out.add(t));
    for (const e of l.exercises)
      jaTexts(e)
        .flatMap(jaWords)
        .forEach((t) => out.add(t));
  }
}

/** Formas del B1 de una palabra (sólo cuentan en las unidades B1). */
const b1FormsOf = (w: WordDef) => jaB1WordForms(w).map((f) => f.text);

/** Orden de las unidades: A1 U1–U16, A2 U1–U12, B1 U1–U12 (0…39). */
const ORDER = JA_ALL_COURSE.flatMap((l) =>
  l.units.map((u) => ({ level: l.level, position: u.unit.position, def: u })),
);
const indexOf = (level: string, position: number) =>
  ORDER.findIndex((o) => o.level === level && o.position === position);
const ALL_PATHS = [...JA_PATH, ...JA_B1_PATH];
const pathOf = (level: string, position: number) =>
  ALL_PATHS.find((p) => p.level === level && p.unit.position === position);

/** Formas del B1 de todas las palabras enseñadas antes de la unidad número `index`. */
function jaB1FormsBefore(index: number): Set<string> {
  return new Set(ORDER.slice(0, Math.max(0, index)).flatMap((o) => o.def.unit.words.flatMap(b1FormsOf)));
}

/** Formas enseñadas antes de la unidad número `index` (0 = A1 U1). */
export function jaTaughtFormsBefore(index: number): Set<string> {
  const out = new Set<string>();
  ORDER.slice(0, Math.max(0, index)).forEach((o) => {
    const p = pathOf(o.level, o.position);
    if (p) addPathForms(out, p);
    o.def.support.forEach((s) => jaWords(s).forEach((t) => out.add(t)));
    o.def.names.forEach((s) => jaWords(s).forEach((t) => out.add(t)));
  });
  return out;
}

/** Un número solo o un número delante de una forma conocida (3時, 20さい, 1000円). */
const numberOk = (t: string, known: (form: string) => boolean) => {
  const m = /^(\d+)(.*)$/.exec(t);
  if (!m) return false;
  return m[2] === '' || known(m[2]!);
};

/** Problemas de las unidades. Con `only` (p. ej. «ja A1 U5»), sólo los de esa unidad. */
export function jaProblems(only?: string): string[] {
  const problems: string[] = [];
  const byId = new Map<string, WordDef>();
  const linkable = new Set(
    JA_ALL_COURSE.flatMap((l) => l.units.flatMap((u) => u.unit.words.map((w) => w.id))),
  );
  const texts = new Map<string, string>();
  const translations = new Map<string, string>();
  const stimuli = new Map<string, string>();
  const dict = jaReadings();
  const readingOf = (t: string) => jaTokenReading(t, dict.get);

  for (const { level, first, units } of JA_ALL_LEVELS)
    units.forEach(({ unit, names: unitNames, support, readings }, ui) => {
      const where = `ja ${level} U${unit.position}`;
      const report = (p: string) => {
        if (!only || where === only) problems.push(p);
      };
      const index = indexOf(level, unit.position);
      if (unit.position !== first + ui) report(`${where}: las unidades van seguidas`);
      if (!unit.objective?.trim()) report(`${where}: falta el objetivo comunicativo`);
      if (!unit.grammar) report(`${where}: falta la estructura principal`);
      if (unit.review?.status !== 'draft') report(`${where}: tiene que estar en draft`);
      if (unit.lessons.length !== 5) report(`${where}: ${unit.lessons.length} lecciones (5)`);
      const n = unit.words.length;
      if (n < MIN_WORDS || n > MAX_WORDS)
        report(`${where}: ${n} palabras (${MIN_WORDS}–${MAX_WORDS})`);
      if (support.length > MAX_SUPPORT)
        report(`${where}: ${support.length} formas de apoyo (máximo ${MAX_SUPPORT})`);

      // --- Palabras propias
      const own = new Map<string, WordDef>();
      for (const w of unit.words) {
        if (!w.id.startsWith('ja-')) report(`${w.id}: falta el prefijo ja-`);
        if (byId.has(w.id) || own.has(w.id)) report(`${w.id}: id de palabra repetido`);
        own.set(w.id, w);
        const same = texts.get(plain(w.text));
        if (same && same !== w.id) report(`${w.id}: «${w.text}» ya es la palabra ${same}`);
        for (const t of [w.translation, ...(w.acceptedTranslations ?? [])]) {
          const twin = translations.get(plain(t));
          if (twin && twin !== w.id && own.has(twin))
            report(`${w.id}: la traducción «${t}» repite la de ${twin}`);
        }
        if (!w.translation.trim() || !w.exampleEn.trim() || !w.exampleEs.trim())
          report(`${w.id}: falta traducción o ejemplo`);
        if (w.ipa) report(`${w.id}: sin IPA`);
        // Romaji: Hepburn, coincide con el kana.
        const r = w.romanization ?? '';
        if (!r || !ROMAJI.test(r)) report(`${w.id}: romaji «${r}» inválido (letras, ō/ū, espacios)`);
        else {
          const kana = [w.text, ...(w.acceptedTexts ?? [])].filter(
            (t) => hasKana(t) && !HAN.test(t),
          );
          if (!kana.length)
            report(`${w.id}: tiene kanji; su escritura en kana va en acceptedTexts`);
          else if (!kana.some((k) => jaFold(k) === jaFold(r)))
            report(`${w.id}: el romaji «${r}» no coincide con «${kana.join(' / ')}»`);
          if (jaTokens(w.text).length !== r.split(/\s+/).length)
            report(`${w.id}: el romaji tiene que separar las mismas palabras que el texto`);
        }
        const isVerb = w.tags.some((t) => t.startsWith('verb-'));
        if (/ます$/.test(w.text) && !isVerb && !w.tags.includes('expression'))
          report(`${w.id}: un verbo en ます lleva verb-godan, verb-ichidan o verb-irregular`);
        if ((isVerb || w.tags.includes('i-adjective')) && jaWordForms(w) === null)
          report(`${w.id}: no se puede conjugar con sus etiquetas`);
        for (const t of [w.translation, ...(w.acceptedTranslations ?? [])])
          translations.set(plain(t), w.id);
      }
      for (const w of unit.words) {
        texts.set(plain(w.text), w.id);
        byId.set(w.id, w);
      }

      // --- Apoyo y lecturas
      const b1 = level === 'B1';
      // En el B1, las palabras traen también sus formas del B1 (飲める, 飲もう, 飲まれる…).
      const unitFormsOf = (w: WordDef) => (b1 ? [...formsOf(w), ...b1FormsOf(w)] : formsOf(w));
      const taught = jaTaughtFormsBefore(index);
      if (b1) jaB1FormsBefore(index).forEach((t) => taught.add(t));
      const supportSet = new Set(support);
      if (supportSet.size !== support.length) report(`${where}: apoyo con formas repetidas`);
      const ownForms = new Set([...own.values()].flatMap(unitFormsOf));
      for (const s of supportSet) {
        if (jaWords(s).join(' ') !== s)
          report(`${where}: «${s}» en el apoyo tiene que ser una sola palabra`);
        if (taught.has(s)) report(`${where}: «${s}» ya está enseñada (sacarla del apoyo)`);
        if (ownForms.has(s)) report(`${where}: «${s}» es palabra de la unidad (sacarla del apoyo)`);
      }
      for (const [k, v] of Object.entries(readings)) {
        if (!ROMAJI.test(v)) report(`${where}: lectura «${k}» = «${v}» no es romaji`);
        if (!HAN.test(k) && !/\d/.test(k))
          report(`${where}: «${k}» no tiene kanji ni números: no necesita lectura`);
      }

      const names = new Set(unitNames.flatMap(jaWords));
      const known = (c: string, forms: ReadonlySet<string>) =>
        taught.has(c) || forms.has(c) || names.has(c) || supportSet.has(c);
      const allowed = (t: string, forms: ReadonlySet<string>) =>
        known(t, forms) || numberOk(t, (c) => known(c, forms));
      const introduced = new Set<string>();
      const introducedForms = new Set<string>();
      const unitTokens = new Set<string>();
      const stimulusPrefix = `ja.stim.${level.toLowerCase()}-u${unit.position}-`;
      const stimulusQuestions = new Map<string, number>();

      const checkText = (at: string, textList: string[], forms: ReadonlySet<string>) => {
        const toks = [...new Set(textList.flatMap(jaWords))];
        toks.forEach((t) => unitTokens.add(t));
        const bad = toks.filter((t) => !allowed(t, forms));
        if (bad.length) report(`${at}: vocabulario no enseñado todavía: ${bad.join(', ')}`);
        const unread = toks.filter((t) => allowed(t, forms) && !readingOf(t));
        if (unread.length) report(`${at}: sin romaji (agregar a readings): ${unread.join(', ')}`);
        const latin = [...new Set(textList.flatMap(latinWords))];
        if (latin.length) report(`${at}: letras latinas en el japonés: ${latin.join(', ')}`);
      };

      unit.lessons.forEach((lesson, li) => {
        const at = `${where} L${li + 1} «${lesson.title}»`;
        for (const e of lesson.exercises)
          for (const id of [...e.words, ...(e.concepts ?? [])])
            if (own.has(id) && !introduced.has(id)) {
              introduced.add(id);
              unitFormsOf(own.get(id)!).forEach((t) => introducedForms.add(t));
            }

        lesson.exercises.forEach((e, ei) => {
          const ex = `${at} e${ei + 1}`;
          if (
            !e.id ||
            !(AUTHORED_ID.test(e.id) || e.id === ID_PLACEHOLDER) ||
            !e.id.startsWith('ja.')
          )
            report(`${ex}: falta el id propio`);
          if (e.personalData) report(`${ex}: muestra o pide datos personales`);
          const targets = [...e.words, ...(e.concepts ?? [])];
          if (!targets.length) report(`${ex}: sin palabras ni conceptos target`);
          for (const id of targets) {
            if (!byId.has(id)) report(`${ex}: palabra ${id} inexistente`);
            else if (!linkable.has(id)) report(`${ex}: enlaza ${id}, que no es de japonés`);
          }
          if (e.type === 'context_choice') {
            if (e.words.length) report(`${ex}: context_choice va sin words (SRS v1)`);
            const p = e.payload as Extract<ExerciseDef['payload'], { type: 'context_choice' }>;
            if (!p.question.endsWith('?')) report(`${ex}: la pregunta termina en «?»`);
            if (!p.stimulus.id.startsWith(stimulusPrefix))
              report(`${ex}: el estímulo ${p.stimulus.id} no es de la unidad`);
            const key = JSON.stringify(p.stimulus);
            const prev = stimuli.get(p.stimulus.id);
            if (prev && prev !== key) report(`${ex}: ${p.stimulus.id} con otro contenido`);
            stimuli.set(p.stimulus.id, key);
            if (!e.explanation) report(`${ex}: falta la explicación con la evidencia`);
            const maxRate = b1 ? 1 : 0.9;
            if (
              p.stimulus.kind === 'listening' &&
              (p.stimulus.rate < 0.75 || p.stimulus.rate > maxRate)
            )
              report(`${ex}: velocidad del audio fuera de 0.75–${maxRate.toFixed(1)}`);
            stimulusQuestions.set(p.stimulus.id, (stimulusQuestions.get(p.stimulus.id) ?? 0) + 1);
          }
          if (PRODUCTION.has(e.type) && !/[ぁ-ゖァ-ヺ]|[一-鿿]/.test(e.answer))
            report(`${ex}: la respuesta escrita va en japonés (el romaji se agrega solo)`);
          checkText(ex, jaTexts(e), introducedForms);
          const text = JSON.stringify(e.payload) + e.answer + (e.acceptedAnswers ?? []).join(' ');
          if (CONTACT.test(text)) report(`${ex}: dato de contacto`);
          gradingProblems(e, ex).forEach(report);
        });

        checkText(
          `${at} (ejemplos)`,
          (lesson.intro?.examples ?? []).map((x) => x.target),
          introducedForms,
        );

        // --- Estándar de lección
        const count = lesson.exercises.length;
        const minCount = b1 ? 8 : 6;
        if (count < minCount || count > 10) report(`${at}: ${count} ejercicios (${minCount}–10)`);
        if (!lesson.intro?.explanation.trim() || (lesson.intro?.examples.length ?? 0) < 2)
          report(`${at}: falta la introducción con dos ejemplos`);
        if ((lesson.takeaways?.length ?? 0) < 2) report(`${at}: faltan los cierres`);
        if (!lesson.exercises.some((e) => e.type === 'listen_choice')) report(`${at}: sin escucha`);
        if (!lesson.exercises.slice(-2).every((e) => PRODUCTION.has(e.type)))
          report(`${at}: los dos últimos ejercicios tienen que ser de producción`);
      });

      for (const id of own.keys())
        if (!introduced.has(id)) report(`${where}: la palabra ${id} no se practica`);
      if (b1) {
        if (stimulusQuestions.size < 4 || stimulusQuestions.size > 5)
          report(`${where}: ${stimulusQuestions.size} estímulos (4–5)`);
        for (const [id, n] of stimulusQuestions)
          if (n < 2 || n > 3) report(`${where}: ${id} con ${n} preguntas (2–3)`);
      }

      // Ejemplos de las palabras, gramática y consolidación generada: vocabulario de toda la unidad.
      const generated = pathOf(level, unit.position);
      if (generated?.lessons.length !== 10)
        report(`${where}: el camino tiene ${generated?.lessons.length} lecciones (10)`);
      checkText(`${where} ejemplos de palabras`, unit.words.map((w) => w.exampleEn), ownForms);
      checkText(
        `${where} gramática`,
        (unit.grammar?.examples ?? []).map((x) => x.target),
        ownForms,
      );
      for (const l of generated?.lessons ?? [])
        if (l.kind !== 'lesson')
          l.exercises.forEach((e, i) => {
            checkText(`${l.id} e${i + 1}`, jaTexts(e), ownForms);
            gradingProblems(e, `${l.id} e${i + 1}`).forEach(report);
          });

      for (const s of supportSet)
        if (!unitTokens.has(s)) report(`${where}: la forma de apoyo «${s}» no se usa`);
      for (const k of Object.keys(readings))
        if (!unitTokens.has(k) && !unitNames.includes(k) && !supportSet.has(k))
          report(`${where}: la lectura de «${k}» no se usa`);
    });
  return problems;
}
