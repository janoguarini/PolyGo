import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { ZH_B1_U01, ZH_B1_U01_WRITING } from './unit01-jingli';
import { ZH_B1_U02, ZH_B1_U02_WRITING } from './unit02-aihao';
import { ZH_B1_U03, ZH_B1_U03_WRITING } from './unit03-gushi';
import { ZH_B1_U04, ZH_B1_U04_WRITING } from './unit04-jihua';
import { ZH_B1_U05, ZH_B1_U05_WRITING } from './unit05-gongzuo';
import { ZH_B1_U06, ZH_B1_U06_WRITING } from './unit06-lvxing';
import { ZH_B1_U07, ZH_B1_U07_WRITING } from './unit07-jiankang';
import { ZH_B1_U08, ZH_B1_U08_WRITING } from './unit08-keji';
import { ZH_B1_U09, ZH_B1_U09_WRITING } from './unit09-huanjing';
import { ZH_B1_U10, ZH_B1_U10_WRITING } from './unit10-xinwen';
import { ZH_B1_U11, ZH_B1_U11_WRITING } from './unit11-guandian';
import { ZH_B1_U12, ZH_B1_U12_WRITING } from './unit12-wenti';

/** Chino B1 U1–U12 (docs/ZH_B1.md). Vive en su propio camino (ZH_B1_PATH, content/zh-course.ts). */
export const ZH_B1_UNITS: readonly ZhUnitDef[] = [
  ZH_B1_U01,
  ZH_B1_U02,
  ZH_B1_U03,
  ZH_B1_U04,
  ZH_B1_U05,
  ZH_B1_U06,
  ZH_B1_U07,
  ZH_B1_U08,
  ZH_B1_U09,
  ZH_B1_U10,
  ZH_B1_U11,
  ZH_B1_U12,
];

/** Escritura del B1: una guiada por unidad (L5) y tres libres (U4, U8 y U12). */
export const ZH_B1_WRITING_TASKS: readonly WritingTaskDef[] = [
  ...ZH_B1_U01_WRITING,
  ...ZH_B1_U02_WRITING,
  ...ZH_B1_U03_WRITING,
  ...ZH_B1_U04_WRITING,
  ...ZH_B1_U05_WRITING,
  ...ZH_B1_U06_WRITING,
  ...ZH_B1_U07_WRITING,
  ...ZH_B1_U08_WRITING,
  ...ZH_B1_U09_WRITING,
  ...ZH_B1_U10_WRITING,
  ...ZH_B1_U11_WRITING,
  ...ZH_B1_U12_WRITING,
];
