import { writingTaskProblems, writingTokens } from '../shared/writing';
import { DE_B1_PATH, DE_LEVELS, DE_PATH } from './de-course';
import { DE_B1_WRITING_TASKS } from './de/b1';
import { DE_WRITING_TASKS } from './de/writing';
import { AUTHORED_ID } from './ids-lock';
import type { PathUnit } from './index';
import { englishTexts, gradingProblems } from './supplement-checks';
import type { ExerciseDef, WordDef } from './types';

/**
 * Reglas del alemán A1 U1–U17 y A2 U1–U13 (content/de-course.ts, docs/DE_A1_A2.md) y de su
 * escritura (content/de/writing.ts). Las usan content/__tests__/de.test.ts, scripts/de-check.ts y el
 * generador de SQL (que no escribe si hay problemas). Vacío = válido. Son las reglas del francés
 * (content/fr-checks.ts) adaptadas al alemán:
 *
 * - Estándar de lección (introducción con dos ejemplos, cierres, 6–10 ejercicios, escucha, los dos
 *   últimos de producción), ids propios, 14–20 palabras por unidad, objetivo y gramática declarados.
 * - Palabras: ids con prefijo de-, traducción y ejemplo; ningún texto repite otro ni coincide con la
 *   traducción de otra palabra; todas se practican.
 * - Vocabulario: todo el alemán (respuestas, opciones, audio, estímulos, ejemplos y repasos generados)
 *   usa formas enseñadas antes (las unidades anteriores y su apoyo), palabras ya introducidas en la
 *   unidad, nombres declarados o el apoyo de la unidad. Acepta la flexión regular de lo enseñado
 *   (`deLemmas`: plurales, terminaciones de adjetivos y de verbos, femeninos en -in, diéresis del
 *   plural); las formas irregulares (bin, ist, hat, war, gegangen…) se enseñan o se declaran.
 * - Corrección del servidor (`gradeWithSpec`), context_choice sin `words`, con conceptos, pregunta con
 *   «?» y explicación; repasos generados sin cognados en traducciones.
 * - B1 (docs/DE_B1.md): 8–10 ejercicios por lección, 4–5 estímulos por unidad con 2–3 preguntas cada
 *   uno y audio hasta 1.0.
 * - Vínculos: sólo palabras del alemán.
 */

const PRODUCTION = new Set(['translate_write', 'short_answer']);
const CONTACT = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|\b\d{3}-\d{4}\b|https?:\/\//i;
const MIN_WORDS = 14;
const MAX_WORDS = 20;
const MAX_SUPPORT = 90;

/** Marcador de redacción ('de.ex.' + 'new'), armado por partes para que content:ids no lo reemplace. */
const ID_PLACEHOLDER = ['de', 'ex', 'new'].join('.');

/**
 * Para comparar textos: sin tildes, mayúsculas, paréntesis ni signos. La diéresis SÍ cuenta: en
 * alemán distingue palabras (schon «ya» / schön «lindo», zahlen / zählen).
 */
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-̇̉-ͯ]/g, '')
    .normalize('NFC')
    .replace(/\(.*?\)/g, '')
    .replace(/[¿?¡!.,]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

/** Fichas de un texto en alemán: letras (con diéresis y ß), en minúscula; apóstrofos y guiones separan. */
export const deTokens = (text: string): string[] =>
  text
    .normalize('NFC')
    .toLowerCase()
    .match(/\p{L}+/gu) ?? [];

/** Terminaciones regulares: plural, adjetivos (-e, -en, -er, -es, -em) y verbos (-e, -st, -t, -en, -et). */
const ENDINGS = ['innen', 'nen', 'est', 'en', 'em', 'er', 'es', 'st', 'et', 'e', 'n', 's', 't'];
const UMLAUT: Record<string, string> = { ä: 'a', ö: 'o', ü: 'u' };

/** Quita la diéresis de la última vocal con diéresis (Brüder → Bruder, Äpfel → Apfel). */
const withoutLastUmlaut = (s: string) => {
  const i = Math.max(s.lastIndexOf('ä'), s.lastIndexOf('ö'), s.lastIndexOf('ü'));
  return i < 0 ? s : `${s.slice(0, i)}${UMLAUT[s[i]!]}${s.slice(i + 1)}`;
};

/**
 * Formas de las que puede venir una ficha: ella misma, su raíz sin terminación regular (con o sin
 * la diéresis del plural) y la forma de diccionario de esa raíz (raíz + -en / -e / -n), y el
 * masculino de un femenino en -in (Lehrerin → Lehrer, Ärztin → Arzt). Así wohnst, wohnt y wohne
 * vienen de wohnen; Kinder de Kind; Brüder de Bruder; kleinen de klein; Freundinnen de Freundin.
 * Es permisiva a propósito: sólo decide si una forma ya se enseñó.
 */
export function deLemmas(token: string): string[] {
  const out = new Set([token]);
  const stems = new Set([token]);
  for (const end of ENDINGS)
    if (token.endsWith(end) && token.length - end.length >= 3)
      stems.add(token.slice(0, -end.length));
  for (const s of [...stems]) {
    if (s.endsWith('in') && s.length > 5) stems.add(s.slice(0, -2));
    if (s.endsWith('inn') && s.length > 6) stems.add(s.slice(0, -3));
  }
  for (const s of [...stems]) stems.add(withoutLastUmlaut(s));
  for (const s of stems) {
    out.add(s);
    out.add(`${s}en`);
    out.add(`${s}e`);
    out.add(`${s}n`);
    out.add(`${s}in`);
  }
  return [...out].filter((s) => s.length > 1 || s === token);
}

const isDeToken = (token: string, known: (form: string) => boolean) => deLemmas(token).some(known);

const formsOf = (w: WordDef) => [w.text, ...(w.acceptedTexts ?? [])].flatMap(deTokens);

/** Texto en alemán de un ejercicio (sin las aclaraciones en español entre paréntesis). */
const deTexts = (e: ExerciseDef) => englishTexts(e);

function addPathForms(out: Set<string>, p: PathUnit) {
  p.unit.words.flatMap(formsOf).forEach((t) => out.add(t));
  p.unit.words.flatMap((w) => deTokens(w.exampleEn)).forEach((t) => out.add(t));
  for (const l of p.lessons) {
    for (const x of l.intro?.examples ?? []) deTokens(x.target).forEach((t) => out.add(t));
    for (const e of l.exercises)
      deTexts(e)
        .flatMap(deTokens)
        .forEach((t) => out.add(t));
  }
}

/** Orden de las unidades: A1 U1–U17, A2 U1–U13 y B1 U1–U12 (0…41). */
const ORDER = DE_LEVELS.flatMap((l) =>
  l.units.map((u) => ({ level: l.level, position: u.unit.position, def: u })),
);
const indexOf = (level: string, position: number) =>
  ORDER.findIndex((o) => o.level === level && o.position === position);
const ALL_PATHS = [...DE_PATH, ...DE_B1_PATH];
const pathOf = (level: string, position: number) =>
  ALL_PATHS.find((p) => p.level === level && p.unit.position === position);

/** Formas enseñadas antes de la unidad número `index` (0 = A1 U1): las unidades anteriores. */
export function deTaughtFormsBefore(index: number): Set<string> {
  const out = new Set<string>();
  ORDER.slice(0, Math.max(0, index)).forEach((o) => {
    const p = pathOf(o.level, o.position);
    if (p) addPathForms(out, p);
    o.def.support.forEach((s) => deTokens(s).forEach((t) => out.add(t)));
    o.def.names.forEach((s) => deTokens(s).forEach((t) => out.add(t)));
  });
  return out;
}

const cognate = (w: WordDef) =>
  [w.translation, ...(w.acceptedTranslations ?? [])]
    .map(plain)
    .includes(plain(w.text).replace(/^(der|die|das) /, ''));

/** Problemas de las unidades. Con `only` (p. ej. «de A1 U5»), sólo los de esa unidad. */
export function deProblems(only?: string): string[] {
  const problems: string[] = [];
  const byId = new Map<string, WordDef>();
  const linkable = new Set(
    DE_LEVELS.flatMap((l) => l.units.flatMap((u) => u.unit.words.map((w) => w.id))),
  );
  const texts = new Map<string, string>();
  const translations = new Map<string, string>();
  const stimuli = new Map<string, string>();

  for (const { level, first, units } of DE_LEVELS)
    units.forEach(({ unit, names: unitNames, support }, ui) => {
      const where = `de ${level} U${unit.position}`;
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
        if (!w.id.startsWith('de-')) report(`${w.id}: falta el prefijo de-`);
        if (byId.has(w.id) || own.has(w.id)) report(`${w.id}: id de palabra repetido`);
        own.set(w.id, w);
        const same = texts.get(plain(w.text));
        if (same && same !== w.id) report(`${w.id}: «${w.text}» ya es la palabra ${same}`);
        const asTranslation = translations.get(plain(w.text));
        if (asTranslation && asTranslation !== w.id && !cognate(w))
          report(`${w.id}: «${w.text}» es la traducción de ${asTranslation}`);
        for (const t of [w.translation, ...(w.acceptedTranslations ?? [])]) {
          const clash = texts.get(plain(t));
          if (clash && clash !== w.id && !cognate(w))
            report(`${w.id}: la traducción «${t}» es el texto de ${clash}`);
          const twin = translations.get(plain(t));
          if (twin && twin !== w.id && own.has(twin))
            report(`${w.id}: la traducción «${t}» repite la de ${twin}`);
        }
        if (!w.translation.trim() || !w.exampleEn.trim() || !w.exampleEs.trim())
          report(`${w.id}: falta traducción o ejemplo`);
        if (w.ipa) report(`${w.id}: sin IPA (la pronunciación se explica en las lecciones)`);
        for (const t of [w.translation, ...(w.acceptedTranslations ?? [])])
          translations.set(plain(t), w.id);
      }
      for (const w of unit.words) {
        texts.set(plain(w.text), w.id);
        byId.set(w.id, w);
      }

      // --- Vocabulario de apoyo: usado, no enseñado ya, no repetido como palabra.
      const taught = deTaughtFormsBefore(index);
      const supportSet = new Set(support.map((s) => s.normalize('NFC').toLowerCase()));
      if (supportSet.size !== support.length) report(`${where}: apoyo con formas repetidas`);
      const ownForms = new Set([...own.values()].flatMap(formsOf));
      for (const s of supportSet) {
        if (deTokens(s).join(' ') !== s)
          report(`${where}: «${s}» en el apoyo tiene que ser una sola forma`);
        if (taught.has(s)) report(`${where}: «${s}» ya está enseñada (sacarla del apoyo)`);
        if (ownForms.has(s)) report(`${where}: «${s}» es palabra de la unidad (sacarla del apoyo)`);
      }

      const names = new Set(unitNames.flatMap(deTokens));
      const allowed = (t: string, forms: ReadonlySet<string>) =>
        isDeToken(t, (c) => taught.has(c) || forms.has(c) || names.has(c) || supportSet.has(c));
      const introduced = new Set<string>();
      const introducedForms = new Set<string>();
      const unitTokens = new Set<string>();
      const stimulusPrefix = `de.stim.${level.toLowerCase()}-u${unit.position}-`;
      const stimulusQuestions = new Map<string, number>();

      unit.lessons.forEach((lesson, li) => {
        const at = `${where} L${li + 1} «${lesson.title}»`;
        for (const e of lesson.exercises)
          for (const id of [...e.words, ...(e.concepts ?? [])])
            if (own.has(id) && !introduced.has(id)) {
              introduced.add(id);
              formsOf(own.get(id)!).forEach((t) => introducedForms.add(t));
            }

        lesson.exercises.forEach((e, ei) => {
          const ex = `${at} e${ei + 1}`;
          if (
            !e.id ||
            !(AUTHORED_ID.test(e.id) || e.id === ID_PLACEHOLDER) ||
            !e.id.startsWith('de.')
          )
            report(`${ex}: falta el id propio`);
          if (e.personalData) report(`${ex}: muestra o pide datos personales`);
          const targets = [...e.words, ...(e.concepts ?? [])];
          if (!targets.length) report(`${ex}: sin palabras ni conceptos target`);
          for (const id of targets) {
            if (!byId.has(id)) report(`${ex}: palabra ${id} inexistente`);
            else if (!linkable.has(id)) report(`${ex}: enlaza ${id}, que no es de alemán`);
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
            const maxRate = level === 'B1' ? 1 : 0.9;
            if (
              p.stimulus.kind === 'listening' &&
              (p.stimulus.rate < 0.75 || p.stimulus.rate > maxRate)
            )
              report(`${ex}: velocidad del audio fuera de 0.75–${maxRate.toFixed(1)}`);
            stimulusQuestions.set(p.stimulus.id, (stimulusQuestions.get(p.stimulus.id) ?? 0) + 1);
          }
          const tokens = [...new Set(deTexts(e).flatMap(deTokens))];
          tokens.forEach((t) => unitTokens.add(t));
          const bad = tokens.filter((t) => !allowed(t, introducedForms));
          if (bad.length) report(`${ex}: vocabulario no enseñado todavía: ${bad.join(', ')}`);
          const text = JSON.stringify(e.payload) + e.answer + (e.acceptedAnswers ?? []).join(' ');
          if (CONTACT.test(text)) report(`${ex}: dato de contacto`);
          gradingProblems(e, ex).forEach(report);
        });

        const introTokens = [
          ...new Set((lesson.intro?.examples ?? []).flatMap((x) => deTokens(x.target))),
        ];
        introTokens.forEach((t) => unitTokens.add(t));
        const badIntro = introTokens.filter((t) => !allowed(t, introducedForms));
        if (badIntro.length)
          report(`${at}: ejemplos con vocabulario no enseñado: ${badIntro.join(', ')}`);

        // --- Estándar de lección
        const count = lesson.exercises.length;
        const minCount = level === 'B1' ? 8 : 6;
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
      if (level === 'B1') {
        if (stimulusQuestions.size < 4 || stimulusQuestions.size > 5)
          report(`${where}: ${stimulusQuestions.size} estímulos (4–5)`);
        for (const [id, n] of stimulusQuestions)
          if (n < 2 || n > 3) report(`${where}: ${id} con ${n} preguntas (2–3)`);
      }

      // Ejemplos de las palabras, gramática y consolidación generada: vocabulario de toda la unidad.
      const generated = pathOf(level, unit.position);
      if (generated?.lessons.length !== 10)
        report(`${where}: el camino tiene ${generated?.lessons.length} lecciones (10)`);
      const extra = [
        ...unit.words.map((w) => ({ at: `${w.id} (ejemplo)`, texts: [w.exampleEn] })),
        ...(unit.grammar?.examples ?? []).map((x) => ({
          at: `${where} gramática`,
          texts: [x.target],
        })),
        ...(generated?.lessons ?? [])
          .filter((l) => l.kind !== 'lesson')
          .flatMap((l) =>
            l.exercises.map((e, i) => ({ at: `${l.id} e${i + 1}`, texts: deTexts(e) })),
          ),
      ];
      for (const { at, texts: t } of extra) {
        const toks = [...new Set(t.flatMap(deTokens))];
        toks.forEach((x) => unitTokens.add(x));
        const bad = toks.filter((x) => !allowed(x, ownForms));
        if (bad.length) report(`${at}: vocabulario fuera de la unidad: ${bad.join(', ')}`);
      }

      // Repasos generados: sin traducir cognados (das Hotel → el hotel no enseña nada).
      for (const l of generated?.lessons ?? [])
        if (l.kind !== 'lesson')
          l.exercises.forEach((e, i) => {
            if (
              ['translation_choice', 'translate_write', 'complete_word', 'match_pairs'].includes(
                e.type,
              ) &&
              e.words.some((id) => {
                const w = byId.get(id);
                return w && cognate(w);
              })
            )
              report(`${l.id} e${i + 1}: el repaso traduce un cognado`);
          });

      const used = new Set([...unitTokens].flatMap((t) => deLemmas(t)));
      for (const s of supportSet)
        if (!used.has(s)) report(`${where}: la forma de apoyo «${s}» no se usa`);
    });
  return problems;
}

/** Lo enseñado hasta la unidad de la lección tras la que se ofrece una tarea (incluida). */
function taughtForLesson(lesson: string): Set<string> | null {
  const m = /^de-(a[12]|b1)-u(\d{2})-/.exec(lesson);
  if (!m) return null;
  const index = indexOf(m[1]!.toUpperCase(), Number(m[2]));
  return index >= 0 ? deTaughtFormsBefore(index + 1) : null;
}

/** Problemas de la escritura: definición, lección existente y vocabulario enseñado. */
export function deWritingProblems(): string[] {
  const problems: string[] = [];
  const lessons = new Set(ALL_PATHS.flatMap((p) => p.lessons.map((l) => l.id)));
  const ids = new Set<string>();
  for (const task of [...DE_WRITING_TASKS, ...DE_B1_WRITING_TASKS]) {
    problems.push(...writingTaskProblems(task));
    if (ids.has(task.id)) problems.push(`${task.id}: id repetido`);
    ids.add(task.id);
    if (task.language !== 'de' || !/^de\.(a[12]|b1)\.wt\./.test(task.id))
      problems.push(`${task.id}: no es una tarea de alemán A1/A2/B1`);
    if (!task.lesson || !lessons.has(task.lesson)) {
      problems.push(`${task.id}: la lección ${task.lesson} no existe`);
      continue;
    }
    if (!task.id.startsWith(`de.${task.lesson.slice(3, 5)}.`))
      problems.push(`${task.id}: el nivel del id no es el de su lección`);
    const taught = taughtForLesson(task.lesson)!;
    const glossary = new Set(
      (task.glossary ?? []).flatMap((g) => writingTokens(g.term)).flatMap(deTokens),
    );
    const bad = [...new Set([task.model, ...task.prompts].flatMap(deTokens))].filter(
      (t) => !glossary.has(t) && !isDeToken(t, (c) => taught.has(c)),
    );
    if (bad.length) problems.push(`${task.id}: vocabulario no enseñado: ${bad.join(', ')}`);
  }
  return problems;
}
