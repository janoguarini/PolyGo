import type { WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { PT_B1_U01, PT_B1_U01_WRITING } from './unit01-experiencias';
import { PT_B1_U02, PT_B1_U02_WRITING } from './unit02-habitos-passatempos';
import { PT_B1_U03, PT_B1_U03_WRITING } from './unit03-historias';
import { PT_B1_U04, PT_B1_U04_WRITING } from './unit04-planos-metas';
import { PT_B1_U05, PT_B1_U05_WRITING } from './unit05-trabalho-estudos';
import { PT_B1_U06, PT_B1_U06_WRITING } from './unit06-viagens-cultura';
import { PT_B1_U07, PT_B1_U07_WRITING } from './unit07-saude-bem-estar';
import { PT_B1_U08, PT_B1_U08_WRITING } from './unit08-tecnologia';
import { PT_B1_U09, PT_B1_U09_WRITING } from './unit09-meio-ambiente';
import { PT_B1_U10, PT_B1_U10_WRITING } from './unit10-noticias';
import { PT_B1_U11, PT_B1_U11_WRITING } from './unit11-opinioes-relacoes';
import { PT_B1_U12, PT_B1_U12_WRITING } from './unit12-problemas-solucoes';

/** Portugués de Brasil B1 U1–U12 (docs/PT_B1.md). Vive en su propio camino (PT_B1_PATH, content/pt-course.ts). */
export const PT_B1_UNITS: readonly PtUnitDef[] = [
  PT_B1_U01,
  PT_B1_U02,
  PT_B1_U03,
  PT_B1_U04,
  PT_B1_U05,
  PT_B1_U06,
  PT_B1_U07,
  PT_B1_U08,
  PT_B1_U09,
  PT_B1_U10,
  PT_B1_U11,
  PT_B1_U12,
];

/** Escritura del B1: una guiada por unidad y tres libres (U4, U8 y U12). */
export const PT_B1_WRITING_TASKS: readonly WritingTaskDef[] = [
  ...PT_B1_U01_WRITING,
  ...PT_B1_U02_WRITING,
  ...PT_B1_U03_WRITING,
  ...PT_B1_U04_WRITING,
  ...PT_B1_U05_WRITING,
  ...PT_B1_U06_WRITING,
  ...PT_B1_U07_WRITING,
  ...PT_B1_U08_WRITING,
  ...PT_B1_U09_WRITING,
  ...PT_B1_U10_WRITING,
  ...PT_B1_U11_WRITING,
  ...PT_B1_U12_WRITING,
];
