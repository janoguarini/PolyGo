/**
 * Escribe las tareas de escritura de un curso para angloparlantes como archivo estático para la app
 * (content/from-en/generated/writing-<destino>.ts): el bundle no puede leer los JSON de traducción.
 * Uso: npx tsx scripts/build-from-en-writing.ts fr
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { fromEnWritingTasks } from '../content/from-en/course';
import { courseSpec, type CourseKey } from '../content/from-en/namespaces';
import { FROM_EN_READY } from '../content/from-en/sources';

const target = process.argv[2] as CourseKey;
if (!FROM_EN_READY.includes(target)) {
  console.error(`Uso: npx tsx scripts/build-from-en-writing.ts <${FROM_EN_READY.join('|')}>`);
  process.exit(1);
}
const tasks = fromEnWritingTasks(target);
const spec = courseSpec(target);
const name =
  spec.support === 'en'
    ? `${target.toUpperCase()}_FROM_EN_WRITING_TASKS`
    : `${spec.target.toUpperCase()}_FROM_${spec.support.toUpperCase()}_WRITING_TASKS`;
const dir = join(__dirname, '..', 'content', 'from-en', 'generated');
mkdirSync(dir, { recursive: true });
const file = join(dir, `writing-${target}.ts`);
writeFileSync(
  file,
  `// GENERADO por scripts/build-from-en-writing.ts: no editar a mano (docs/FROM_EN.md).
import type { WritingTaskDef } from '../../../shared/writing';

export const ${name}: readonly WritingTaskDef[] = ${JSON.stringify(tasks, null, 2)};
`,
);
console.log(`${file}: ${tasks.length} tareas`);
