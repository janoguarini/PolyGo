import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { renderTrialBanks } from '../content/trial-bank/render';

/**
 * Regenera content/trial-bank/banks.generated.ts (palabras y frases de la partida de prueba del registro,
 * que viajan con la app) a partir del contenido publicado (content/trial-bank/select.ts). Determinista.
 * content/__tests__/trialBank.test.ts falla si quedó desactualizado.
 *
 *   npm run content:trial
 */
const target = fileURLToPath(new URL('../content/trial-bank/banks.generated.ts', import.meta.url));
writeFileSync(target, renderTrialBanks());
console.log(`trial banks → ${target}`);
