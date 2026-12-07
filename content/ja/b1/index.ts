import type { JaUnitDef } from '../../ja-course';
import { JA_B1_U01 } from './unit01-omoide';
import { JA_B1_U02 } from './unit02-dekiru';
import { JA_B1_U03 } from './unit03-kesshin';
import { JA_B1_U04 } from './unit04-shigoto';
import { JA_B1_U05 } from './unit05-tabi';
import { JA_B1_U06 } from './unit06-ukemi';
import { JA_B1_U07 } from './unit07-oyako';
import { JA_B1_U08 } from './unit08-nyuusu';
import { JA_B1_U09 } from './unit09-kankyou';
import { JA_B1_U10 } from './unit10-kimochi';
import { JA_B1_U11 } from './unit11-iken';
import { JA_B1_U12 } from './unit12-keigo';

/** Japonés B1 U1–U12 (docs/JA_B1.md). Vive fuera de COURSES (content/ja-course.ts). */
export const JA_B1_UNITS: readonly JaUnitDef[] = [
  JA_B1_U01,
  JA_B1_U02,
  JA_B1_U03,
  JA_B1_U04,
  JA_B1_U05,
  JA_B1_U06,
  JA_B1_U07,
  JA_B1_U08,
  JA_B1_U09,
  JA_B1_U10,
  JA_B1_U11,
  JA_B1_U12,
];
