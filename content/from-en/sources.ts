import type { WritingTaskDef } from '../../shared/writing';
import { DE_B1_WRITING_TASKS } from '../de/b1';
import { DE_WRITING_TASKS } from '../de/writing';
import { DE_LEVELS } from '../de-course';
import { ES_B1_WRITING_TASKS } from '../es/b1';
import { ES_WRITING_TASKS } from '../es/writing';
import { ES_LEVELS } from '../es-course';
import { FR_B1_WRITING_TASKS } from '../fr/b1';
import { FR_WRITING_TASKS } from '../fr/writing';
import { FR_LEVELS } from '../fr-course';
import { CURRICULUM_PATH } from '../index';
import { IT_B1_WRITING_TASKS } from '../it/b1';
import { IT_WRITING_TASKS } from '../it/writing';
import { IT_LEVELS } from '../it-course';
import { JA_ALL_LEVELS } from '../ja-course';
import { PT_B1_WRITING_TASKS } from '../pt/b1';
import { PT_WRITING_TASKS } from '../pt/writing';
import { PT_LEVELS } from '../pt-course';
import type { Level, UnitDef } from '../types';
import { ZH_B1_WRITING_TASKS } from '../zh/b1';
import { ZH_WRITING_TASKS } from '../zh/writing';
import { ZH_LEVELS } from '../zh-course';
import type { CourseKey } from './namespaces';

/**
 * El curso de siempre (desde español) de cada idioma, unidad por unidad: lo que se localiza al inglés
 * (docs/FROM_EN.md). Lo que se enseña queda igual; sólo cambia la capa de apoyo.
 */

export interface SourceUnit {
  level: Level;
  /** Unidad en el curso desde español, sin el prefijo del idioma: a1-u01, b1-u12. */
  source: string;
  unit: UnitDef;
}

export interface TargetSource {
  units: SourceUnit[];
  /** Tareas de escritura, con la unidad a la que pertenecen. */
  writing: { unit: string; task: WritingTaskDef }[];
}

const pad = (n: number) => String(n).padStart(2, '0');

function fromLevels(
  levels: readonly { level: Level; units: readonly { unit: UnitDef }[] }[],
): SourceUnit[] {
  return levels.flatMap(({ level, units }) =>
    units.map(({ unit }) => ({
      level,
      source: `${level.toLowerCase()}-u${pad(unit.position)}`,
      unit,
    })),
  );
}

function withUnits(target: string, tasks: readonly WritingTaskDef[]) {
  const re = new RegExp(`^${target}-([ab]\\d-u\\d{2})-`);
  return tasks.map((task) => {
    const unit = re.exec(task.lesson ?? '')?.[1];
    if (!unit) throw new Error(`${task.id}: sin lección de unidad`);
    return { unit, task };
  });
}

const SOURCES: Partial<Record<CourseKey, () => TargetSource>> = {
  fr: () => ({
    units: fromLevels(FR_LEVELS),
    writing: withUnits('fr', [...FR_WRITING_TASKS, ...FR_B1_WRITING_TASKS]),
  }),
  // Italiano: como el portugués, A1 U1–U12 del piloto y después content/it-course.ts.
  it: () => ({
    units: [
      ...fromLevels([
        {
          level: 'A1',
          units: CURRICULUM_PATH.filter((p) => p.language === 'it').map((p) => ({ unit: p.unit })),
        },
      ]),
      ...fromLevels(IT_LEVELS),
    ],
    writing: withUnits('it', [...IT_WRITING_TASKS, ...IT_B1_WRITING_TASKS]),
  }),
  // Portugués: A1 U1–U12 del piloto (CURRICULUM_PATH) y después A1 U13–U16, A2 y B1 (content/pt-course.ts).
  pt: () => ({
    units: [
      ...fromLevels([
        {
          level: 'A1',
          units: CURRICULUM_PATH.filter((p) => p.language === 'pt').map((p) => ({ unit: p.unit })),
        },
      ]),
      ...fromLevels(PT_LEVELS),
    ],
    writing: withUnits('pt', [...PT_WRITING_TASKS, ...PT_B1_WRITING_TASKS]),
  }),
  // Alemán: como el francés, sin piloto (content/de-course.ts).
  de: () => ({
    units: fromLevels(DE_LEVELS),
    writing: withUnits('de', [...DE_WRITING_TASKS, ...DE_B1_WRITING_TASKS]),
  }),
  // Japonés: como el alemán, sin piloto; con el romaji aceptado en las respuestas escritas (lo que se
  // carga). No tiene tareas de escritura.
  ja: () => ({ units: fromLevels(JA_ALL_LEVELS), writing: [] }),
  // Chino: A1 U1–U12 del piloto y después A1 U13–U16, A2 y B1 (content/zh-course.ts).
  zh: () => ({
    units: [
      ...fromLevels([
        {
          level: 'A1',
          units: CURRICULUM_PATH.filter((p) => p.language === 'zh').map((p) => ({ unit: p.unit })),
        },
      ]),
      ...fromLevels(ZH_LEVELS),
    ],
    writing: withUnits('zh', [...ZH_WRITING_TASKS, ...ZH_B1_WRITING_TASKS]),
  }),
  // Italiano para francófonos: el mismo origen que el italiano para angloparlantes.
  'it-fr': () => SOURCES.it!(),
  // Portugués para francófonos: el mismo origen que el portugués para angloparlantes.
  'pt-fr': () => SOURCES.pt!(),
  // Chino para francófonos: el mismo origen que el chino para angloparlantes.
  'zh-fr': () => SOURCES.zh!(),
  // Japonés para francófonos: el mismo origen que el japonés para angloparlantes.
  'ja-fr': () => SOURCES.ja!(),
  // Alemán para francófonos: el mismo origen que el alemán para angloparlantes.
  'de-fr': () => SOURCES.de!(),
  // Español para francófonos: el curso de español (apoyo en inglés) A1, A2 y B1 (content/es-course.ts).
  'es-fr': () => ({
    units: fromLevels(ES_LEVELS),
    writing: withUnits('es', [...ES_WRITING_TASKS, ...ES_B1_WRITING_TASKS]),
  }),
  // Español para lusófonos: el mismo origen que el español para francófonos.
  'es-pt': () => SOURCES['es-fr']!(),
  // Francés para lusófonos: el mismo origen que el francés para angloparlantes.
  'fr-pt': () => SOURCES.fr!(),
  // Italiano para lusófonos: el mismo origen que el italiano para angloparlantes.
  'it-pt': () => SOURCES.it!(),
  'zh-pt': () => SOURCES.zh!(),
  'de-pt': () => SOURCES.de!(),
  'ja-pt': () => SOURCES.ja!(),
  'es-it': () => SOURCES['es-fr']!(),
  // Francés para italohablantes: el mismo origen que el francés para angloparlantes.
  'fr-it': () => SOURCES.fr!(),
  'ja-it': () => SOURCES.ja!(),
  'de-it': () => SOURCES.de!(),
  'zh-it': () => SOURCES.zh!(),
  'pt-it': () => SOURCES.pt!(),
};

const cache = new Map<CourseKey, TargetSource>();

export function targetSource(target: CourseKey): TargetSource {
  const make = SOURCES[target];
  if (!make) throw new Error(`${target}: todavía sin curso localizado`);
  let s = cache.get(target);
  if (!s) cache.set(target, (s = make()));
  return s;
}

export const FROM_EN_READY = Object.keys(SOURCES) as CourseKey[];
