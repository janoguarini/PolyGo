import { useEffect } from 'react';

import { recordAdActivity } from './index';
import type { AdActivity } from './pacing';

/**
 * Cuenta una sesión terminada para el ritmo del intersticial (pacing.ts). Se dibuja junto a una
 * pantalla de resultados; no muestra nada. `sessionKey` único por sesión: no cuenta dos veces.
 */
export function AdActivityRecorder({ kind, sessionKey }: { kind: AdActivity; sessionKey: string }) {
  useEffect(() => {
    recordAdActivity(kind, `${kind}:${sessionKey}`);
  }, [kind, sessionKey]);
  return null;
}
