import type { WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { FR_B1_U01, FR_B1_U01_WRITING } from './unit01-experiences';
import { FR_B1_U02, FR_B1_U02_WRITING } from './unit02-loisirs';
import { FR_B1_U03, FR_B1_U03_WRITING } from './unit03-anecdotes';
import { FR_B1_U04, FR_B1_U04_WRITING } from './unit04-projets';
import { FR_B1_U05, FR_B1_U05_WRITING } from './unit05-travail-etudes';
import { FR_B1_U06, FR_B1_U06_WRITING } from './unit06-voyages-culture';
import { FR_B1_U07, FR_B1_U07_WRITING } from './unit07-sante-bien-etre';
import { FR_B1_U08, FR_B1_U08_WRITING } from './unit08-technologie';
import { FR_B1_U09, FR_B1_U09_WRITING } from './unit09-environnement';
import { FR_B1_U10, FR_B1_U10_WRITING } from './unit10-actualites';
import { FR_B1_U11, FR_B1_U11_WRITING } from './unit11-opinions';
import { FR_B1_U12, FR_B1_U12_WRITING } from './unit12-problemes';

/** Francés B1 U1–U12 (docs/FR_B1.md). Vive en su propio camino (FR_B1_PATH, content/fr-course.ts). */
export const FR_B1_UNITS: readonly FrUnitDef[] = [
  FR_B1_U01,
  FR_B1_U02,
  FR_B1_U03,
  FR_B1_U04,
  FR_B1_U05,
  FR_B1_U06,
  FR_B1_U07,
  FR_B1_U08,
  FR_B1_U09,
  FR_B1_U10,
  FR_B1_U11,
  FR_B1_U12,
];

/** Escritura del B1: una guiada por unidad y tres libres (U4, U8 y U12). */
export const FR_B1_WRITING_TASKS: readonly WritingTaskDef[] = [
  ...FR_B1_U01_WRITING,
  ...FR_B1_U02_WRITING,
  ...FR_B1_U03_WRITING,
  ...FR_B1_U04_WRITING,
  ...FR_B1_U05_WRITING,
  ...FR_B1_U06_WRITING,
  ...FR_B1_U07_WRITING,
  ...FR_B1_U08_WRITING,
  ...FR_B1_U09_WRITING,
  ...FR_B1_U10_WRITING,
  ...FR_B1_U11_WRITING,
  ...FR_B1_U12_WRITING,
];
