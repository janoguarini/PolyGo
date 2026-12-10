import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { supportId } from '../en-src/strings';
import { mapSupport } from '../en-src/support';
import type { ExampleDef, UnitDef } from '../types';
import { courseSpec, type CourseKey } from './namespaces';
import { targetSource, type SourceUnit } from './sources';
import { buildFromEnCatalog } from './strings';

/**
 * Curso localizado al inglés (docs/FROM_EN.md §2): el curso de siempre con la capa de apoyo
 * reemplazada por las traducciones de content/from-en/<destino>/<unidad>.json, más sus problemas.
 */

export interface UnitTranslation {
  unit: string;
  strings: Record<string, string>;
  /** Palabra en el idioma de destino → otras traducciones al inglés válidas. */
  accepted?: Record<string, string[]>;
  notes?: string;
}

export function readFromEnTranslation(
  target: CourseKey,
  unit: string,
): UnitTranslation | undefined {
  const file = join(__dirname, target, `${unit}.json`);
  return existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as UnitTranslation) : undefined;
}

/**
 * Restos del español (heurística): palabras y signos que no existen en inglés. Lo que es del idioma
 * de destino depende del curso (la «y» francesa, «para» y «está» en portugués, la «á» portuguesa).
 */
const BASE =
  'el|los|las|usted|ustedes|tú|muy|pero|también|hola|gracias|puedes|usas|dices|hay|palabra|oración|español|cuando';
const residueRe = (chars: string, extra: string) =>
  new RegExp(`[${chars}]|(?<![-\\p{L}])(${BASE}|${extra})(?![-\\p{L}])`, 'iu');
/**
 * Restos del inglés en el francés (es-fr): palabras que no existen en francés. «a», «on», «or», «son»
 * quedan fuera a propósito.
 */
const ENGLISH = new RegExp(
  String.raw`(?<![-\p{L}])(the|and|you|your|with|what|this|that|which|is|are|means|mean|word|words|sentence|spanish|when|how|also|very|please|thank|thanks|hello|of|it's|don't|say|said|for|from|here|there|then|they|we|she|his|her|have|to|in|into|answer|translate|write|listen)(?![-\p{L}])`,
  'iu',
);
/** Restos del inglés en el portugués (es-pt): como ENGLISH sin «for» («se for», «quando for»). */
const ENGLISH_PT = new RegExp(ENGLISH.source.replace('|for|', '|'), 'iu');
// Restos del inglés en el italiano: «in» es italiano.
const ENGLISH_IT = new RegExp(ENGLISH.source.replace('|in|', '|'), 'iu');
const SPANISH: Record<CourseKey, RegExp> = {
  fr: residueRe('ñ¿¡áíóú', 'significa|para|porque|está'),
  it: residueRe('ñ¿¡áíú', 'y|para|porque|está'),
  pt: residueRe('ñ¿¡', 'y'),
  // El pinyin lleva tildes (má, nín): en chino no se marcan las vocales acentuadas.
  zh: residueRe('ñ¿¡', 'y|para|porque|está|significa|qué|cómo|también'),
  de: residueRe('ñ¿¡áéíóú', 'y|para|porque|está|significa'),
  ja: residueRe('ñ¿¡áéíóú', 'y|para|porque|está|significa'),
  'es-fr': ENGLISH,
  'es-pt': ENGLISH_PT,
  'es-it': ENGLISH_IT,
  // Restos del español en el italiano: sólo signos, tildes que el italiano no usa y palabras que no son italianas.
  'pt-it': residueRe('ñ¿¡', 'qué|cómo|unos|unas|ella|ellos|nosotros|ahora|aquí|esto|eso|tienes|quiero|muy|también'),
  'zh-it': residueRe('ñ¿¡', 'qué|cómo|unos|unas|ella|ellos|nosotros|ahora|aquí|esto|eso|tienes|quiero|muy|también'),
  'de-it': residueRe('ñ¿¡áíóú', 'qué|cómo|unos|unas|ella|ellos|nosotros|ahora|aquí|esto|eso|tienes|quiero|muy|también|porque|está'),
  'ja-it': residueRe('ñ¿¡áíóú', 'qué|cómo|unos|unas|ella|ellos|nosotros|ahora|aquí|esto|eso|tienes|quiero|muy|también|porque|está'),
  'fr-it': residueRe('ñ¿¡áíóú', 'qué|cómo|unos|unas|ella|ellos|nosotros|ahora|aquí|esto|eso|tienes|quiero|muy|porque|está|también'),
  // Restos del español en el portugués: español y portugués comparten muchas palabras; sólo signos y
  // palabras que no existen en portugués («y» queda fuera: es francesa, «il y a»).
  // Italiano para lusófonos: mismas palabras que fr-pt (el italiano tiene «una», no se busca).
  'it-pt': residueRe('ñ¿¡', 'qué|cómo|unos|unas|ella|ellos|nosotros|ahora|aquí|esto|eso|tienes|quiero'),
  // Chino para lusófonos: el pinyin lleva tildes; mismas palabras que fr-pt.
  'zh-pt': residueRe('ñ¿¡', 'qué|cómo|unos|unas|ella|ellos|nosotros|ahora|aquí|esto|eso|tienes|quiero'),
  // Alemán para lusófonos: mismas palabras que fr-pt.
  'de-pt': residueRe('ñ¿¡', 'qué|cómo|unos|unas|ella|ellos|nosotros|ahora|aquí|esto|eso|tienes|quiero'),
  // Japonés para lusófonos: el romaji va sin tildes (ō, ū); mismas palabras que fr-pt.
  'ja-pt': residueRe('ñ¿¡', 'qué|cómo|unos|unas|ella|ellos|nosotros|ahora|aquí|esto|eso|tienes|quiero'),
  'fr-pt': residueRe('ñ¿¡', 'qué|cómo|unos|unas|ella|ellos|nosotros|ahora|aquí|esto|eso|tienes|quiero'),
  // Restos del español en el francés: el francés no usa á í ó ú ni ñ ¿ ¡ (la «y» es francesa).
  'it-fr': residueRe('ñ¿¡áíóú', 'para|porque|está|significa|qué|cómo|una|pero|muy'),
  // El portugués usa á í ó ú: sólo signos y palabras que no son portuguesas ni francesas.
  'pt-fr': residueRe('ñ¿¡', 'significa|qué|cómo|una|pero|muy|cuando|también'),
  // El pinyin lleva tildes (má, nín): sólo signos y palabras del español.
  'zh-fr': residueRe('ñ¿¡', 'para|porque|está|significa|qué|cómo|una|pero|muy|cuando'),
  // El francés no usa á í ó ú ni ñ ¿ ¡; el romaji va sin tildes (ō, ū).
  'ja-fr': residueRe('ñ¿¡áíóú', 'para|porque|está|significa|qué|cómo|una|pero|muy|cuando'),
  // El alemán no usa á í ó ú (sí ä ö ü ß); «die» y «sie» son alemanas, no restos.
  'de-fr': residueRe('ñ¿¡áíóú', 'para|porque|está|significa|qué|cómo|una|pero|muy|cuando'),
};

/**
 * Quita lo que está citado (*…*, “…”, «…», "…", ‘…’): ahí va el idioma de destino o el inglés.
 */
const unquoted = (s: string) => s.replace(/\*[^*]*\*|“[^”]*”|«[^»]*»|"[^"]*"|‘[^’]*’/g, ' ');

/**
 * Notas en español dentro de un ejemplo en el idioma de destino: «Obrigado, Ana! (lo dice Pedro)» →
 * «(said by Pedro)». La voz no lee lo que va entre paréntesis (shared/tts.ts), así que el audio es el
 * mismo.
 */
const WHO: Record<string, string> = { 'un hombre': 'a man', 'una mujer': 'a woman' };
const WHO_FR: Record<string, string> = { 'un hombre': 'un homme', 'una mujer': 'une femme' };
const WHO_PT: Record<string, string> = { 'un hombre': 'um homem', 'una mujer': 'uma mulher' };
const WHO_IT: Record<string, string> = { 'un hombre': 'un uomo', 'una mujer': 'una donna' };
export const targetNotes = (text: string, support: 'en' | 'fr' | 'pt' | 'it' = 'en') =>
  text.replace(/\((?:lo|la) dice ([^)]+)\)/g, (_, who: string) =>
    support === 'fr'
      ? `(dit par ${WHO_FR[who] ?? who})`
      : support === 'pt'
        ? `(dito por ${WHO_PT[who] ?? who})`
        : support === 'it'
          ? `(detto da ${WHO_IT[who] ?? who})`
          : `(said by ${WHO[who] ?? who})`,
  );

const withTargetNotes = (u: UnitDef, support: 'en' | 'fr' | 'pt' | 'it'): UnitDef => {
  const ex = (list: ExampleDef[]) =>
    list.map((e) => ({ ...e, target: targetNotes(e.target, support) }));
  return {
    ...u,
    ...(u.grammar ? { grammar: { ...u.grammar, examples: ex(u.grammar.examples) } } : {}),
    lessons: u.lessons.map((l) =>
      l.intro ? { ...l, intro: { ...l.intro, examples: ex(l.intro.examples) } } : l,
    ),
  };
};

export interface Localized {
  units: SourceUnit[];
  problems: string[];
  /** Unidades sin archivo de traducción todavía. */
  missing: string[];
}

export function localizeFromEn(target: CourseKey, only?: readonly string[]): Localized {
  const catalogs = buildFromEnCatalog(target);
  const all = new Map<string, string>();
  const problems: string[] = [];
  const missing: string[] = [];
  // Palabras del idioma de destino: pueden aparecer sin comillas en la explicación en inglés.
  const targetWords = new Set(
    targetSource(target).units.flatMap((u) =>
      u.unit.words.flatMap((w) => w.text.toLowerCase().split(/[\s'’]+/)),
    ),
  );
  // Nombres propios del texto en el idioma de destino (personajes: «Martín», «Lucía»).
  const names = new Set(
    catalogs
      .flatMap((c) => [
        ...c.strings.map((s) => s.target ?? ''),
        ...Object.values(c.stimuli).flatMap((s) => s.lines),
      ])
      .flatMap((x) => x.match(/\p{Lu}\p{Ll}+/gu) ?? []),
  );
  // Y los nombres que el texto de origen escribe con mayúscula a mitad de oración en alguna parte
  // («con María»): también valen al principio («María vient du Mexique», ja-fr).
  for (const c of catalogs)
    for (const s of c.strings)
      for (const n of s.es.match(/(?<=[\p{Ll},] )\p{Lu}\p{Ll}+/gu) ?? []) names.add(n);
  const residue = (v: string, context = '', source = '') => {
    // Palabras del texto en el idioma de destino que acompaña (nombres: «Córdoba»), y nombres propios
    // del texto de origen que no están al principio de una oración.
    const near = new Set([
      ...context.toLowerCase().split(/[^\p{L}]+/u),
      ...(source.match(/(?<=[\p{Ll},] )\p{Lu}\p{Ll}+/gu) ?? []).map((x) => x.toLowerCase()),
    ]);
    const text = unquoted(v)
      .split(/(?<![-\p{L}])|(?![-\p{L}])/u)
      .filter(
        (t) => !targetWords.has(t.toLowerCase()) && !near.has(t.toLowerCase()) && !names.has(t),
      )
      .join('');
    return SPANISH[target].exec(text)?.[0];
  };
  for (const catalog of catalogs) {
    const { unit } = catalog;
    const t = readFromEnTranslation(target, unit);
    if (!t) {
      missing.push(unit);
      continue;
    }
    if (t.unit !== unit) problems.push(`${unit}: el archivo dice unit=${t.unit}`);
    const ids = new Set(catalog.strings.map((s) => s.id));
    for (const s of catalog.strings) {
      const v = t.strings[s.id];
      // Una variante aceptada que sólo existe en español puede quedar vacía: se descarta.
      if (v === '' && s.kinds.every((k) => k === 'word.accepted')) {
        all.set(s.id, '');
        continue;
      }
      if (typeof v !== 'string' || !v.trim()) {
        problems.push(`${unit} ${s.id}: falta la traducción de «${s.es}»`);
        continue;
      }
      const left = v !== s.es ? residue(v, s.target, s.es) : undefined;
      if (left) problems.push(`${unit} ${s.id}: ¿queda español («${left}»)? «${v}»`);
      all.set(s.id, v);
    }
    for (const id of Object.keys(t.strings))
      if (!ids.has(id)) problems.push(`${unit} ${id}: id que no está en el catálogo`);
  }

  const units = targetSource(target)
    .units.filter((u) => !missing.includes(u.source) && (!only || only.includes(u.source)))
    .map((u) => {
      const accepted = readFromEnTranslation(target, u.source)?.accepted ?? {};
      const mapped = mapSupport(u.unit, (text) => all.get(supportId(text)) ?? text);
      // Las notas «(lo dice …)» son del contenido desde español; el español (es-fr, es-pt) no las tiene.
      const spec = courseSpec(target);
      const unit = spec.target === 'es' ? mapped : withTargetNotes(mapped, spec.support);
      unit.words = unit.words.map((w) => {
        const list = [
          ...new Set([...(w.acceptedTranslations ?? []), ...(accepted[w.text] ?? [])]),
        ].filter((x) => x !== '' && x !== w.translation);
        return { ...w, acceptedTranslations: list.length ? list : undefined };
      });
      for (const [i, l] of unit.lessons.entries()) {
        for (const [j, e] of l.exercises.entries()) {
          const where = `${u.source} L${i + 1} E${j + 1} (${e.type})`;
          const p = e.payload;
          const options = 'options' in p ? p.options : [];
          if (new Set(options).size !== options.length)
            problems.push(`${where}: opciones repetidas tras traducir: ${options.join(' / ')}`);
          if (p.type === 'match_pairs') {
            const rights = p.pairs.map((x) => x.right);
            if (new Set(rights).size !== rights.length)
              problems.push(`${where}: pares repetidos tras traducir: ${rights.join(' / ')}`);
          }
        }
      }
      return { ...u, unit };
    });
  return { units, problems, missing };
}
