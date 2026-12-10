import type { WritingTaskDef } from '../shared/writing';
import { EN_A1_WRITING_TASKS } from './en/a1/writing';
import { EN_A2_WRITING_TASKS } from './en/a2/writing';
import { EN_B1_WRITING_TASKS } from './en/b1/writing';
import { EN_B2_WRITING_TASKS } from './en/b2/writing';
import { EN_FROM_FR_WRITING_TASKS } from './en-src/generated/writing-fr';
import { EN_FROM_IT_WRITING_TASKS } from './en-src/generated/writing-it';
import { EN_FROM_PT_WRITING_TASKS } from './en-src/generated/writing-pt';
import { DE_FROM_EN_WRITING_TASKS } from './from-en/generated/writing-de';
import { ES_FROM_FR_WRITING_TASKS } from './from-en/generated/writing-es-fr';
import { ES_FROM_PT_WRITING_TASKS } from './from-en/generated/writing-es-pt';
import { FR_FROM_PT_WRITING_TASKS } from './from-en/generated/writing-fr-pt';
import { IT_FROM_PT_WRITING_TASKS } from './from-en/generated/writing-it-pt';
import { ZH_FROM_PT_WRITING_TASKS } from './from-en/generated/writing-zh-pt';
import { DE_FROM_PT_WRITING_TASKS } from './from-en/generated/writing-de-pt';
import { ES_FROM_IT_WRITING_TASKS } from './from-en/generated/writing-es-it';
import { FR_FROM_IT_WRITING_TASKS } from './from-en/generated/writing-fr-it';
import { DE_FROM_IT_WRITING_TASKS } from './from-en/generated/writing-de-it';
import { ZH_FROM_IT_WRITING_TASKS } from './from-en/generated/writing-zh-it';
import { PT_FROM_IT_WRITING_TASKS } from './from-en/generated/writing-pt-it';
import { IT_FROM_FR_WRITING_TASKS } from './from-en/generated/writing-it-fr';
import { DE_FROM_FR_WRITING_TASKS } from './from-en/generated/writing-de-fr';
import { PT_FROM_FR_WRITING_TASKS } from './from-en/generated/writing-pt-fr';
import { ZH_FROM_FR_WRITING_TASKS } from './from-en/generated/writing-zh-fr';
import { FR_FROM_EN_WRITING_TASKS } from './from-en/generated/writing-fr';
import { IT_FROM_EN_WRITING_TASKS } from './from-en/generated/writing-it';
import { JA_FROM_EN_WRITING_TASKS } from './from-en/generated/writing-ja';
import { PT_FROM_EN_WRITING_TASKS } from './from-en/generated/writing-pt';
import { ZH_FROM_EN_WRITING_TASKS } from './from-en/generated/writing-zh';
import { ES_WRITING_TASKS } from './es/writing';
import { DE_B1_WRITING_TASKS } from './de/b1';
import { ES_B1_WRITING_TASKS } from './es/b1';
import { FR_B1_WRITING_TASKS } from './fr/b1';
import { FR_WRITING_TASKS } from './fr/writing';
import { IT_B1_WRITING_TASKS } from './it/b1';
import { IT_WRITING_TASKS } from './it/writing';
import { PT_B1_WRITING_TASKS } from './pt/b1';
import { PT_WRITING_TASKS } from './pt/writing';
import { ZH_B1_WRITING_TASKS } from './zh/b1';
import { ZH_WRITING_TASKS } from './zh/writing';

/**
 * Todas las tareas de escritura que viajan con la app (A1: docs/A1_EN_CLOSURE.md §6; A2:
 * docs/A2_EN_COMPLETION.md §5; B1: docs/B1_EN.md; B2: docs/B2_EN.md). Práctica opcional: no se guardan ni cuentan para el progreso.
 */
export const WRITING_TASKS: readonly WritingTaskDef[] = [
  ...EN_A1_WRITING_TASKS,
  ...EN_A2_WRITING_TASKS,
  ...EN_B1_WRITING_TASKS,
  ...EN_B2_WRITING_TASKS,
  // Portugués de Brasil A1 y A2 (docs/PT_A1_A2.md).
  ...PT_WRITING_TASKS,
  // Italiano A1 y A2 (docs/IT_A1_A2.md).
  ...IT_WRITING_TASKS,
  ...IT_B1_WRITING_TASKS,
  // Chino mandarín A1 y A2 (docs/ZH_A1_A2.md).
  ...ZH_WRITING_TASKS,
  ...ZH_B1_WRITING_TASKS,
  // Francés A1 y A2 (docs/FR_A1_A2.md).
  ...FR_WRITING_TASKS,
  ...FR_B1_WRITING_TASKS,
  // Español rioplatense A1 y A2, con apoyo en inglés (docs/ES_A1_A2.md).
  ...ES_WRITING_TASKS,
  ...ES_B1_WRITING_TASKS,
  // Portugués de Brasil B1, con apoyo en español (docs/PT_B1.md).
  ...PT_B1_WRITING_TASKS,
  // Inglés para hablantes de portugués, italiano y francés, A1–B1 (docs/EN_MULTI_SOURCE.md), generadas.
  ...EN_FROM_PT_WRITING_TASKS,
  ...EN_FROM_IT_WRITING_TASKS,
  ...EN_FROM_FR_WRITING_TASKS,
  // Francés, portugués, italiano, chino, alemán y japonés (sin tareas) para angloparlantes (docs/FROM_EN.md), generadas: cursos ocultos hasta publicarlos.
  ...FR_FROM_EN_WRITING_TASKS,
  ...PT_FROM_EN_WRITING_TASKS,
  ...IT_FROM_EN_WRITING_TASKS,
  ...ZH_FROM_EN_WRITING_TASKS,
  ...DE_FROM_EN_WRITING_TASKS,
  ...JA_FROM_EN_WRITING_TASKS,
  ...ES_FROM_FR_WRITING_TASKS,
  ...ES_FROM_PT_WRITING_TASKS,
  ...FR_FROM_PT_WRITING_TASKS,
  ...IT_FROM_PT_WRITING_TASKS,
  ...ZH_FROM_PT_WRITING_TASKS,
  ...DE_FROM_PT_WRITING_TASKS,
  ...ES_FROM_IT_WRITING_TASKS,
  ...FR_FROM_IT_WRITING_TASKS,
  ...DE_FROM_IT_WRITING_TASKS,
  ...ZH_FROM_IT_WRITING_TASKS,
  ...PT_FROM_IT_WRITING_TASKS,
  ...IT_FROM_FR_WRITING_TASKS,
  ...PT_FROM_FR_WRITING_TASKS,
  ...ZH_FROM_FR_WRITING_TASKS,
  ...DE_FROM_FR_WRITING_TASKS,
  // Alemán B1 (docs/DE_B1.md): oculto en la app hasta una versión futura (nadie llega a esas lecciones).
  ...DE_B1_WRITING_TASKS,
];

export const writingTask = (id: string) => WRITING_TASKS.find((t) => t.id === id);

/** Tareas que se ofrecen al terminar una lección (la guiada de la lección o la libre del bloque). */
export const writingTasksForLesson = (lessonId: string) =>
  WRITING_TASKS.filter((t) => t.lesson === lessonId);
