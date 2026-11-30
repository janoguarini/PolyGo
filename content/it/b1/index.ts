import type { WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { IT_B1_U01, IT_B1_U01_WRITING } from './unit01-esperienze';
import { IT_B1_U02, IT_B1_U02_WRITING } from './unit02-passatempi';
import { IT_B1_U03, IT_B1_U03_WRITING } from './unit03-aneddoti';
import { IT_B1_U04, IT_B1_U04_WRITING } from './unit04-progetti';
import { IT_B1_U05, IT_B1_U05_WRITING } from './unit05-lavoro-studio';
import { IT_B1_U06, IT_B1_U06_WRITING } from './unit06-viaggi-cultura';
import { IT_B1_U07, IT_B1_U07_WRITING } from './unit07-salute-benessere';
import { IT_B1_U08, IT_B1_U08_WRITING } from './unit08-tecnologia';
import { IT_B1_U09, IT_B1_U09_WRITING } from './unit09-ambiente';
import { IT_B1_U10, IT_B1_U10_WRITING } from './unit10-notizie';
import { IT_B1_U11, IT_B1_U11_WRITING } from './unit11-opinioni';
import { IT_B1_U12, IT_B1_U12_WRITING } from './unit12-problemi';

/** Italiano B1 U1–U12 (docs/IT_B1.md). Vive en su propio camino (IT_B1_PATH, content/it-course.ts). */
export const IT_B1_UNITS: readonly ItUnitDef[] = [
  IT_B1_U01,
  IT_B1_U02,
  IT_B1_U03,
  IT_B1_U04,
  IT_B1_U05,
  IT_B1_U06,
  IT_B1_U07,
  IT_B1_U08,
  IT_B1_U09,
  IT_B1_U10,
  IT_B1_U11,
  IT_B1_U12,
];

/** Escritura del B1: una guiada por unidad y tres libres (U4, U8 y U12). */
export const IT_B1_WRITING_TASKS: readonly WritingTaskDef[] = [
  ...IT_B1_U01_WRITING,
  ...IT_B1_U02_WRITING,
  ...IT_B1_U03_WRITING,
  ...IT_B1_U04_WRITING,
  ...IT_B1_U05_WRITING,
  ...IT_B1_U06_WRITING,
  ...IT_B1_U07_WRITING,
  ...IT_B1_U08_WRITING,
  ...IT_B1_U09_WRITING,
  ...IT_B1_U10_WRITING,
  ...IT_B1_U11_WRITING,
  ...IT_B1_U12_WRITING,
];
