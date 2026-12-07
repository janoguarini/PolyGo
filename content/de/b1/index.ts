import type { WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_U01, DE_B1_U01_WRITING } from './unit01-erlebnisse';
import { DE_B1_U02, DE_B1_U02_WRITING } from './unit02-freizeit';
import { DE_B1_U03, DE_B1_U03_WRITING } from './unit03-anekdoten';
import { DE_B1_U04, DE_B1_U04_WRITING } from './unit04-traeume-plaene';
import { DE_B1_U05, DE_B1_U05_WRITING } from './unit05-arbeitswelt';
import { DE_B1_U06, DE_B1_U06_WRITING } from './unit06-reisen-kultur';
import { DE_B1_U07, DE_B1_U07_WRITING } from './unit07-gesundheit';
import { DE_B1_U08, DE_B1_U08_WRITING } from './unit08-medien-technik';
import { DE_B1_U09, DE_B1_U09_WRITING } from './unit09-umwelt';
import { DE_B1_U10, DE_B1_U10_WRITING } from './unit10-nachrichten';
import { DE_B1_U11, DE_B1_U11_WRITING } from './unit11-meinungen';
import { DE_B1_U12, DE_B1_U12_WRITING } from './unit12-beschwerden';

/** Alemán B1 U1–U12 (docs/DE_B1.md). Vive en su propio camino (DE_B1_PATH, content/de-course.ts). */
export const DE_B1_UNITS: readonly DeUnitDef[] = [
  DE_B1_U01,
  DE_B1_U02,
  DE_B1_U03,
  DE_B1_U04,
  DE_B1_U05,
  DE_B1_U06,
  DE_B1_U07,
  DE_B1_U08,
  DE_B1_U09,
  DE_B1_U10,
  DE_B1_U11,
  DE_B1_U12,
];

/** Escritura del B1: una guiada por unidad (tras la L5) y tres libres (tras el repaso final de U4, U8 y U12). */
export const DE_B1_WRITING_TASKS: readonly WritingTaskDef[] = [
  ...DE_B1_U01_WRITING,
  ...DE_B1_U02_WRITING,
  ...DE_B1_U03_WRITING,
  ...DE_B1_U04_WRITING,
  ...DE_B1_U05_WRITING,
  ...DE_B1_U06_WRITING,
  ...DE_B1_U07_WRITING,
  ...DE_B1_U08_WRITING,
  ...DE_B1_U09_WRITING,
  ...DE_B1_U10_WRITING,
  ...DE_B1_U11_WRITING,
  ...DE_B1_U12_WRITING,
];
