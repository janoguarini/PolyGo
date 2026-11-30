import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, StyleSheet, View } from 'react-native';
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
import { FoxRingHero, type RingItem } from '@/features/brand/FoxRingHero';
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

/** Banderas de los idiomas de PolyGo, en ronda alrededor del zorro (0° = arriba). */
const LANGUAGE_RING: readonly RingItem[] = [
  { emoji: '🇺🇸', deg: -60 },
  { emoji: '🇪🇸', deg: 0 },
  { emoji: '🇫🇷', deg: 60 },
  { emoji: '🇮🇹', deg: 120 },
  { emoji: '🇧🇷', deg: 180 },
  { emoji: '🇨🇳', deg: 240 },
];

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
    <View style={styles.overlay} accessibilityViewIsModal>
      <LinearGradient
        colors={[colors.brandSolid, colors.background, colors.backgroundDeep]}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          styles.body,
          { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.lg },
        ]}
      >
        <View style={styles.badge}>
          <Text variant="overline" color="gold">
            🛠️ {t.badge}
          </Text>
        </View>

        <View style={styles.content}>
          {/* Zorro con halo y las banderas de los idiomas alrededor (quieto: sin animación). */}
          <FoxRingHero mascot={mascotThinking} items={LANGUAGE_RING} />

          <Text variant="title" align="center" accessibilityRole="header" style={styles.title}>
            {t.title}
          </Text>
          <Text color="text" align="center" style={styles.message}>
            {custom ?? t.message}
          </Text>

          {remaining !== null ? (
            <View style={styles.countdown} accessibilityLiveRegion="polite">
              {remaining > 0 ? (
                <>
                  <Text variant="overline" color="primarySoft">
                    ⏳ {t.backIn}
                  </Text>
                  <Text style={styles.clock}>{formatCountdown(remaining)}</Text>
                </>
              ) : (
                <Text variant="bodyStrong" align="center">
                  ⏳ {t.almost}
                </Text>
              )}
            </View>
          ) : null}

          <View style={styles.safe}>
            <Text style={styles.safeIcon}>🔒</Text>
            <Text variant="caption" color="text" style={styles.flex}>
              {t.safe}
            </Text>
          </View>
        </View>

        {checking ? (
          <View style={styles.checking}>
            <ActivityIndicator color={colors.primaryBright} />
            <Text variant="caption" color="textMuted">
              {t.checking}
            </Text>
          </View>
        ) : (
          <Button label={`🔄 ${t.retry}`} variant="secondary" onPress={onRetry} />
        )}
      </View>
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
    },
    body: { flex: 1, paddingHorizontal: spacing.xl, justifyContent: 'space-between' },
    flex: { flex: 1 },
    badge: {
      alignSelf: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radii.pill,
      borderWidth: 1,
      borderColor: colors.gold,
      backgroundColor: colors.inset,
    },
    content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
    title: { marginTop: spacing.xs },
    message: { maxWidth: 340 },
    countdown: {
      alignItems: 'center',
      gap: spacing.xxs,
      marginTop: spacing.xs,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.xxl,
      borderRadius: radii.xl,
      backgroundColor: colors.brandSolid,
      borderWidth: 2,
      borderColor: colors.gold,
      minWidth: 220,
    },
    clock: {
      fontSize: 48,
      lineHeight: 56,
      fontWeight: '900',
      color: colors.gold,
      fontVariant: ['tabular-nums'],
    },
    safe: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      maxWidth: 360,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.inset,
      borderWidth: 1,
      borderColor: colors.border,
    },
    safeIcon: { fontSize: 18, lineHeight: 22 },
    checking: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      minHeight: 52,
    },
  }),
);
