import { QueryClient } from '@tanstack/react-query';

import { retryDelayWithJitter, shouldRetry } from './network';
import { setupOnlineManager } from './onlineStatus';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Lo ya visto queda en memoria 30 min (antes 5): volver a una pantalla la muestra al instante
      // con lo último conocido y la refresca en segundo plano, sin «Cargando…».
      gcTime: 30 * 60_000,
      // Red y 5xx: 2 reintentos con espera exponencial y jitter. Permisos, validación y errores de
      // negocio no se reintentan (src/lib/network.ts).
      retry: shouldRetry(2),
      retryDelay: (attempt, error) => retryDelayWithJitter(attempt, error),
      refetchOnWindowFocus: false,
    },
  },
});

// Sin red, las consultas se pausan y las mutaciones esperan (src/lib/onlineStatus.ts).
setupOnlineManager();
