/**
 * Valida las traducciones al inglés de un curso (content/from-en/localize.ts).
 * Uso: npx tsx scripts/from-en-check.ts fr [a1-u01 a1-u02 …]
 */
import { localizeFromEn } from '../content/from-en/localize';
import type { FromEnTarget } from '../content/from-en/namespaces';
import { FROM_EN_READY } from '../content/from-en/sources';

const [target, ...only] = process.argv.slice(2);
if (!FROM_EN_READY.includes(target as FromEnTarget)) {
  console.error(`Uso: npx tsx scripts/from-en-check.ts <${FROM_EN_READY.join('|')}> [unidades…]`);
  process.exit(1);
}
const { units, problems, missing } = localizeFromEn(target as FromEnTarget, only.length ? only : undefined);
const shown = only.length ? problems.filter((p) => only.some((u) => p.startsWith(u))) : problems;
for (const p of shown) console.log(`- ${p}`);
console.log(`${units.length} unidades localizadas · ${missing.length} sin traducir · ${shown.length} problemas`);
process.exit(shown.length ? 1 : 0);
