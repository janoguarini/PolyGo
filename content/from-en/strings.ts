import type { ContextStimulus } from '../../shared/exercises';
import { supportId } from '../en-src/strings';
import { mapSupport, type SupportKind } from '../en-src/support';
import { mapWritingSupport } from '../en-src/writing';
import type { CourseKey } from './namespaces';
import { targetSource, type SourceUnit } from './sources';

/**
 * Catálogo de textos a localizar al inglés (docs/FROM_EN.md §3): cada texto de apoyo único del curso
 * desde español, con un id estable (el hash de content/en-src/strings.ts), qué es y el texto en el
 * idioma de destino al que acompaña. Cada texto se asigna a la primera unidad donde aparece.
 *
 * Las traducciones viven en content/from-en/<destino>/<unidad>.json como `{ id: texto }`.
 */

export interface CatalogString {
  id: string;
  /** El texto de apoyo del curso de origen: español (desde inglés) o inglés (es-fr, es-pt, es-it). */
  es: string;
  kinds: SupportKind[];
  /** El texto en el idioma de destino que acompaña (o el id del estímulo, en comprensión). */
  target?: string;
}

export interface UnitCatalog {
  unit: string;
  level: string;
  /** Título de la unidad en el idioma de destino. */
  titleTarget: string;
  strings: CatalogString[];
  /** Estímulos de comprensión de la unidad, para leer las preguntas en contexto. */
  stimuli: Record<string, { setting: string; lines: string[] }>;
}

function stimuliOf(u: SourceUnit) {
  const out: UnitCatalog['stimuli'] = {};
  for (const l of u.unit.lessons) {
    for (const e of l.exercises) {
      if (e.payload.type !== 'context_choice') continue;
      const s: ContextStimulus = e.payload.stimulus;
      out[s.id] = {
        setting: s.setting,
        lines: s.kind === 'listening' ? s.lines.map((x) => `${x.speaker}: ${x.text}`) : s.lines,
      };
    }
  }
  return out;
}

export function buildFromEnCatalog(target: CourseKey): UnitCatalog[] {
  const { units, writing } = targetSource(target);
  const seen = new Map<string, CatalogString>();
  return units.map((u) => {
    const strings: CatalogString[] = [];
    const add = (text: string, kind: SupportKind, context?: string) => {
      const id = supportId(text);
      const prev = seen.get(id);
      if (prev) {
        if (prev.es !== text) throw new Error(`colisión de hash: «${prev.es}» / «${text}»`);
        if (!prev.kinds.includes(kind)) prev.kinds.push(kind);
        return text;
      }
      const entry: CatalogString = {
        id,
        es: text,
        kinds: [kind],
        ...(context ? { target: context } : {}),
      };
      seen.set(id, entry);
      strings.push(entry);
      return text;
    };
    mapSupport(u.unit, add);
    for (const w of writing.filter((x) => x.unit === u.source)) mapWritingSupport(w.task, add);
    return {
      unit: u.source,
      level: u.level,
      titleTarget: u.unit.titleEn,
      strings,
      stimuli: stimuliOf(u),
    };
  });
}
