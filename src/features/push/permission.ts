import Constants, { ExecutionEnvironment } from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { useEffect, useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { track } from '@/lib/analytics';

import { loadPushHistory, updatePushHistory } from './history';

/** En web no hay avisos; las locales sí funcionan en Expo Go. */
export const notificationsSupported = Platform.OS !== 'web';
/** Avisos del servidor: sólo en una build de la app (en Expo Go no existen). */
export const pushSupported =
  notificationsSupported && Constants.executionEnvironment !== ExecutionEnvironment.StoreClient;

export interface PhonePermission {
  granted: boolean;
  canAskAgain: boolean;
}

export type PermissionResult = 'granted' | 'denied' | 'blocked';

export async function getPhonePermission(): Promise<PhonePermission> {
  if (!notificationsSupported) return { granted: false, canAskAgain: false };
  const { granted, canAskAgain } = await Notifications.getPermissionsAsync();
  return { granted, canAskAgain };
}

let current: PhonePermission | null = null;
const listeners = new Set<(permission: PhonePermission) => void>();

/** Avisa cada vez que se lee el permiso (el registro del teléfono se engancha acá). */
export function onPermissionRead(listener: (permission: PhonePermission) => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** El permiso del teléfono, siempre al día: se vuelve a leer al pedirlo y al volver a la app. */
export function usePhonePermission(): PhonePermission | null {
  const permission = useSyncExternalStore(
    onPermissionRead,
    () => current,
    () => null,
  );
  useEffect(() => {
    void refreshPermission().catch(() => {});
  }, []);
  return permission;
}

/**
 * Lee el permiso y lo publica en la app. Si cambió desde la última vez, se mide: `source` es quién lo pidió
 * o 'phone' si se cambió en los ajustes del teléfono.
 */
export async function refreshPermission(source = 'phone'): Promise<PhonePermission> {
  const permission = await getPhonePermission();
  const { granted: before } = await loadPushHistory();
  if (before !== permission.granted) {
    await updatePushHistory({
      granted: permission.granted,
      // Lo dio después en los ajustes: aquel «no» ya no vale.
      ...(permission.granted ? { deniedAt: null } : null),
    });
    if (before !== null) track(permission.granted ? 'push_opt_in' : 'push_opt_out', { source });
  }
  if (current?.granted !== permission.granted || current.canAskAgain !== permission.canAskAgain) {
    current = permission;
  }
  listeners.forEach((l) => l(permission));
  return permission;
}

/** Abre el permiso del teléfono si todavía se puede. `blocked`: sólo se cambia desde los ajustes. */
export async function requestPhonePermission(source: string): Promise<PermissionResult> {
  if (!notificationsSupported) return 'denied';
  const current = await getPhonePermission();
  if (!current.granted && current.canAskAgain) {
    const asked = await Notifications.requestPermissionsAsync({
      ios: { allowAlert: true, allowSound: true, allowBadge: false },
    });
    if (!asked.granted) await updatePushHistory({ deniedAt: Date.now() });
  }
  const { granted, canAskAgain } = await refreshPermission(source);
  return granted ? 'granted' : canAskAgain ? 'denied' : 'blocked';
}
