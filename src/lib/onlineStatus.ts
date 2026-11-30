import { onlineManager } from '@tanstack/react-query';
import { Platform } from 'react-native';

/**
 * React Query sabe si hay red (expo-network). Sin esto, en React Native siempre se cree en línea: sin
 * conexión, cada consulta gastaba sus reintentos y terminaba en error, y una mutación (guardar la lección)
 * fallaba en vez de esperar. Con esto, sin red las consultas se pausan y las mutaciones se reanudan solas
 * al volver la conexión (resumePausedMutations).
 *
 * Sólo `isConnected === false` cuenta como sin red: `isInternetReachable` da falsos negativos en algunos
 * dispositivos y dejaría la app "sin conexión" teniendo conexión. Ante la duda, en línea (como antes).
 * En web, React Query ya usa navigator.onLine.
 */
export function isOnlineState(state: { isConnected?: boolean | null } | null | undefined): boolean {
  return state?.isConnected !== false;
}

type NetworkModule = typeof import('expo-network');

/**
 * Mantenimiento (shared/maintenance.ts): mientras está activo, React Query se cree sin red. Así las
 * consultas se PAUSAN en vez de fallar contra una base que se está reiniciando, y al terminar se
 * reanudan solas (como al volver la conexión). La red real se sigue escuchando aparte.
 */
let networkOnline = true;
let maintenanceOffline = false;
const applyOnline = () => onlineManager.setOnline(networkOnline && !maintenanceOffline);

export function setMaintenanceOffline(active: boolean): void {
  if (maintenanceOffline === active) return;
  maintenanceOffline = active;
  applyOnline();
}

export function setupOnlineManager(load: () => NetworkModule | null = defaultLoad): void {
  if (Platform.OS === 'web') return;
  const network = load();
  if (!network) return;
  onlineManager.setEventListener((setOnline) => {
    const update = (online: boolean) => {
      networkOnline = online;
      setOnline(online && !maintenanceOffline);
    };
    network
      .getNetworkStateAsync()
      .then((s) => update(isOnlineState(s)))
      .catch(() => {});
    const sub = network.addNetworkStateListener((s) => update(isOnlineState(s)));
    return () => sub.remove();
  });
}

function defaultLoad(): NetworkModule | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('expo-network') as NetworkModule;
  } catch {
    // Build vieja sin el módulo nativo: React Query sigue creyéndose en línea, como antes.
    return null;
  }
}
