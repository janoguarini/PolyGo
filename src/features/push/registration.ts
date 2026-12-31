import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { ensureChallengeChannel } from '@/features/friends/push';
import { rememberPushToken } from '@/features/friends/pushToken';
import { onAccountChange } from '@/lib/accountChange';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';
import { requireSupabase } from '@/lib/supabase';

import { onPermissionRead, pushSupported, refreshPermission } from './permission';

/**
 * Registro de este teléfono para los avisos del servidor. Un solo lugar, que corre al iniciar sesión, al
 * volver a la app, al cambiar el permiso y al cambiar el token; reintenta si falla y no repite nada si no
 * cambió la cuenta, el token ni la zona horaria.
 */
const RETRY_MS = [5_000, 30_000, 120_000];

let userId: string | null = null;
let granted = false;
/** Cuenta y zona ya registradas en esta apertura de la app. */
let done: string | null = null;
let running = false;
let again = false;
let failures = 0;
let timer: ReturnType<typeof setTimeout> | null = null;
/** El token del teléfono (de Apple o Google) que se vio por última vez. */
let deviceToken: unknown = null;

const timeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
const wanted = () => (userId && granted ? `${userId}|${timeZone()}` : null);

async function register(): Promise<void> {
  // El canal de los desafíos (Android): acá y no al pedir el permiso, que puede estar dado desde antes.
  await ensureChallengeChannel().catch(() => {});
  const projectId =
    (Constants.expoConfig?.extra?.eas as { projectId?: string } | undefined)?.projectId ??
    Constants.easConfig?.projectId;
  const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
  const args = { p_token: token, p_platform: Platform.OS === 'ios' ? 'ios' : 'android' } as const;
  try {
    await callPendingRpc('register_push_device', { ...args, p_time_zone: timeZone() });
  } catch (e) {
    // Base sin 20270430120000_push_delivery: el registro de siempre.
    if (!isMissingRpc(e)) throw e;
    const { error } = await requireSupabase().rpc('register_push_token', args);
    if (error) throw error;
  }
  await rememberPushToken(token);
}

/** Registra si hace falta. Nunca falla: si no pudo, vuelve a probar solo. */
export async function syncRegistration(): Promise<void> {
  if (!pushSupported) return;
  if (running) {
    again = true;
    return;
  }
  const target = wanted();
  if (!target || target === done) return;
  if (timer) clearTimeout(timer);
  timer = null;
  running = true;
  try {
    await register();
    // Si en el medio cambió la cuenta, lo registrado era para la otra.
    if (target === wanted()) done = target;
    failures = 0;
  } catch {
    const wait = RETRY_MS[failures++];
    // Agotados los intentos, se vuelve a probar al volver a la app.
    if (wait !== undefined) timer = setTimeout(() => void syncRegistration(), wait);
  } finally {
    running = false;
  }
  if (again) {
    again = false;
    await syncRegistration();
  }
}

function forget() {
  done = null;
  failures = 0;
  if (timer) clearTimeout(timer);
  timer = null;
}

onAccountChange(() => {
  userId = null;
  forget();
});
onPermissionRead((permission) => {
  if (permission.granted !== granted) forget();
  granted = permission.granted;
  void syncRegistration();
});

/** Va en la raíz de la app: no depende de qué pantalla esté montada. */
export function usePushRegistration() {
  const current = useAuth().session?.user.id ?? null;

  useEffect(() => {
    if (userId !== current) forget();
    userId = current;
    void refreshPermission().catch(() => {});
  }, [current]);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    const state = AppState.addEventListener('change', (next) => {
      if (next !== 'active') return;
      failures = 0;
      void refreshPermission().catch(() => {});
    });
    // También avisa cuando lo pedimos nosotros: sólo importa si es otro.
    const token = pushSupported
      ? Notifications.addPushTokenListener(({ data }) => {
          const changed = deviceToken !== null && data !== deviceToken;
          deviceToken = data;
          if (!changed) return;
          forget();
          void syncRegistration();
        })
      : null;
    return () => {
      state.remove();
      token?.remove();
    };
  }, []);
}
