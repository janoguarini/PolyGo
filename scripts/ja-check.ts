/**
 * Validador del japonés para la redacción (content/ja-checks.ts), sin correr Jest.
 *
 *   npx tsx scripts/ja-check.ts                 todas las unidades
 *   npx tsx scripts/ja-check.ts "ja A1 U5"      sólo esa unidad
 */
import { jaProblems } from '../content/ja-checks';

const only = process.argv[2];
const problems = jaProblems(only || undefined);
console.log(problems.length ? problems.join('\n') : 'OK');
console.log(`${problems.length} problemas`);
process.exit(problems.length ? 1 : 0);
