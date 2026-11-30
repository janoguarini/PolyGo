import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, Image, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  MAINTENANCE_OFF,
  MAINTENANCE_POLL_MS,
  MAINTENANCE_STATUS_URL,
  formatCountdown,
  maintenanceRemainingMs,
  parseMaintenance,
  type MaintenanceStatus,
} from '@shared/maintenance';

import { Button, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { mascotThinking } from '@/design-system/imageData.generated';
import { useInterfaceLanguage, useStrings } from '@/i18n';
import { setMaintenanceOffline } from '@/lib/onlineStatus';
import { queryClient } from '@/lib/queryClient';
import { supabase } from '@/lib/supabase';

import { maintenanceStrings } from './strings';

const FETCH_TIMEOUT_MS = 6_000;

/** Lee el interruptor del sitio web. Devuelve null si no se pudo leer (sin red, error, timeout). */
export async function fetchMaintenanceStatus(
  fetcher: typeof fetch = fetch,
): Promise<MaintenanceStatus | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    // ?t= salta el caché del CDN de GitHub Pages: el cambio se ve en ~1 minuto, no en 10.
    const res = await fetcher(`${MAINTENANCE_STATUS_URL}?t=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return parseMaintenance(await res.json());
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Pantalla de mantenimiento (shared/maintenance.ts). Envuelve toda la app y, si el interruptor del sitio
 * está prendido, la tapa con el aviso y la cuenta regresiva. La app sigue montada debajo: al apagarse,
 * el aviso desaparece y la persona sigue donde estaba.
 *
 * Mientras dura: React Query se cree sin red (las consultas se pausan en vez de fallar) y se frena la
 * renovación automática de la sesión (nada intenta refrescar el token contra una base caída). Al
 * terminar se reanuda todo. La sesión nunca se toca: nadie tiene que volver a iniciar sesión.
 *
 * Si el archivo no se puede leer, se mantiene el último estado conocido (al abrir: sin mantenimiento).
 */
export function MaintenanceGate() {
  const [status, setStatus] = useState<MaintenanceStatus>(MAINTENANCE_OFF);
  const [checking, setChecking] = useState(false);
  const active = status.active;

  // En segundo plano (al abrir, cada tanto, al volver): sin indicador.
  const check = useCallback(async () => {
    const next = await fetchMaintenanceStatus();
    if (next) setStatus(next);
  }, []);
  // El botón «Reintentar»: con «Comprobando…».
  const retry = useCallback(async () => {
    setChecking(true);
    await check();
    setChecking(false);
  }, [check]);

  // Al abrir, cada tanto (más seguido durante el mantenimiento) y al volver a la app.
  useEffect(() => {
    const first = setTimeout(() => void check(), 0);
    const timer = setInterval(
      () => void check(),
      active ? MAINTENANCE_POLL_MS.active : MAINTENANCE_POLL_MS.normal,
    );
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') void check();
    });
    return () => {
      clearTimeout(first);
      clearInterval(timer);
      sub.remove();
    };
  }, [active, check]);

  // Pausar la red de la app y la renovación de la sesión mientras dura; reanudar al terminar.
  const wasActive = useRef(false);
  useEffect(() => {
    if (active === wasActive.current) return;
    wasActive.current = active;
    setMaintenanceOffline(active);
    if (active) {
      void supabase?.auth.stopAutoRefresh();
    } else {
      void supabase?.auth.startAutoRefresh();
      void queryClient.refetchQueries({ type: 'active' });
    }
  }, [active]);

  if (!active) return null;
  return <MaintenanceScreen status={status} checking={checking} onRetry={() => void retry()} />;
}

function MaintenanceScreen({
  status,
  checking,
  onRetry,
}: {
  status: MaintenanceStatus;
  checking: boolean;
  onRetry: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(maintenanceStrings);
  const language = useInterfaceLanguage();
  const insets = useSafeAreaInsets();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1_000);
    return () => clearInterval(timer);
  }, []);

  const custom = status.message?.[language] ?? status.message?.[language.split('-')[0]!] ?? null;
  const remaining = maintenanceRemainingMs(status, now);

  return (
    <View
      style={[
        styles.overlay,
        { paddingTop: insets.top + spacing.xl, paddingBottom: insets.bottom + spacing.xl },
      ]}
      accessibilityViewIsModal
    >
      <View style={styles.content}>
        <Image
          source={mascotThinking}
          style={styles.mascot}
          resizeMode="contain"
          accessible={false}
        />
        <Text variant="title" align="center" accessibilityRole="header">
          {t.title}
        </Text>
        <Text color="textMuted" align="center">
          {custom ?? t.message}
        </Text>
        {remaining !== null ? (
          <View style={styles.countdown} accessibilityLiveRegion="polite">
            {remaining > 0 ? (
              <>
                <Text variant="overline" color="primarySoft">
                  {t.backIn}
                </Text>
                <Text style={styles.clock}>{formatCountdown(remaining)}</Text>
              </>
            ) : (
              <Text variant="bodyStrong" align="center">
                {t.almost}
              </Text>
            )}
          </View>
        ) : null}
        <Text variant="caption" color="textMuted" align="center">
          {t.safe}
        </Text>
      </View>
      {checking ? (
        <View style={styles.checking}>
          <ActivityIndicator color={colors.primaryBright} />
          <Text variant="caption" color="textMuted">
            {t.checking}
          </Text>
        </View>
      ) : (
        <Button label={t.retry} variant="ghost" onPress={onRetry} />
      )}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1000,
      elevation: 1000,
      backgroundColor: colors.background,
      paddingHorizontal: spacing.xl,
      justifyContent: 'space-between',
    },
    content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg },
    mascot: { width: 180, height: 180 },
    countdown: {
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.xxl,
      borderRadius: radii.xl,
      backgroundColor: colors.brandSolid,
      borderWidth: 1,
      borderColor: colors.brandBorder,
      minWidth: 200,
    },
    clock: {
      fontSize: 44,
      lineHeight: 52,
      fontWeight: '800',
      color: colors.textStrong,
      fontVariant: ['tabular-nums'],
    },
    checking: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      minHeight: 48,
    },
  }),
);
