import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { syncCosmetics } from '@/features/cosmetics/api';

import { syncMyReferral } from './api';
import { processPendingReferral } from './smartLinks';

/**
 * Montado con la sesión lista (registro terminado). Al abrir la app y al volver a primer plano:
 * - canjea el código guardado por un enlace o por Google Play (una vez; el servidor decide si vale),
 * - reevalúa la propia invitación (para que el referente reciba su premio cuando cumplís),
 * - concilia los exclusivos de Plus (si venció, se pausan sin borrar nada).
 * Todo es idempotente en el servidor; los errores no interrumpen al usuario.
 */
export function ReferralBootstrap() {
  const qc = useQueryClient();
  useEffect(() => {
    let running = false;
    const run = async () => {
      if (running) return;
      running = true;
      try {
        // Quien invitó y quien llegó quedan amigos: la lista se vuelve a pedir.
        if (await processPendingReferral()) {
          void qc.invalidateQueries({ queryKey: ['friends'] });
        }
        await syncMyReferral().catch(() => null);
        const res = await syncCosmetics().catch(() => null);
        if (res && (res.suspended.length || res.restored.length)) {
          await qc.invalidateQueries({ queryKey: ['profile'] });
        }
      } finally {
        running = false;
      }
    };
    void run();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') void run();
    });
    return () => sub.remove();
  }, [qc]);
  return null;
}
