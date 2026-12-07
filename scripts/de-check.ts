/**
 * Validador del alemán para la redacción (content/de-checks.ts), sin correr Jest.
 *
 *   npx tsx scripts/de-check.ts                 todas las unidades
 *   npx tsx scripts/de-check.ts "de A1 U5"      sólo esa unidad
 *   npx tsx scripts/de-check.ts writing         las tareas de escritura
 */
import { deProblems, deWritingProblems } from '../content/de-checks';

const only = process.argv[2];
const problems = only === 'writing' ? deWritingProblems() : deProblems(only || undefined);
console.log(problems.length ? problems.join('\n') : 'OK');
console.log(`${problems.length} problemas`);
process.exit(problems.length ? 1 : 0);
