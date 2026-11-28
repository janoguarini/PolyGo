import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { hydrateFromDisk, persistToDisk } from '@/lib/queryDiskCache';

/**
 * Camino y banco de palabras desde el disco (src/lib/queryDiskCache.ts). La carga es síncrona y se hace en
 * el PRIMER render del layout de pestañas, antes de que monten las pantallas que piden esas consultas: si
 * fuera después, React Query ya habría salido a la red. Una vez por usuario.
 */
export function useQueryDiskCache(): void {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  const [hydrated] = useState(() => new Set<string>());
  if (userId && !hydrated.has(userId)) {
    hydrated.add(userId);
    hydrateFromDisk(qc, userId);
  }
  useEffect(() => {
    if (!userId) return;
    return persistToDisk(qc, userId);
  }, [qc, userId]);
}
