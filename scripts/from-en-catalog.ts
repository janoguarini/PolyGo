/**
 * Escribe el catálogo de textos a localizar al inglés de un curso (content/from-en/strings.ts), un JSON
 * por unidad en content/from-en/catalog/<destino>/. Determinista.
 * Uso: npx tsx scripts/from-en-catalog.ts fr
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { FROM_EN_READY } from '../content/from-en/sources';
import { buildFromEnCatalog } from '../content/from-en/strings';
import type { FromEnTarget } from '../content/from-en/namespaces';

const target = process.argv[2] as FromEnTarget;
if (!FROM_EN_READY.includes(target)) {
  console.error(`Uso: npx tsx scripts/from-en-catalog.ts <${FROM_EN_READY.join('|')}>`);
  process.exit(1);
}
const dir = join(__dirname, '..', 'content', 'from-en', 'catalog', target);
mkdirSync(dir, { recursive: true });
let n = 0;
let chars = 0;
for (const c of buildFromEnCatalog(target)) {
  writeFileSync(join(dir, `${c.unit}.json`), `${JSON.stringify(c, null, 1)}\n`);
  n += c.strings.length;
  chars += c.strings.reduce((a, s) => a + s.es.length, 0);
}
console.log(`catálogo en ${dir}: ${n} textos, ${chars} caracteres`);
