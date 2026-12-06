import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { calmEnter, PolyCoin, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { getStrings, useStrings } from '@/i18n';

import { trackPolysSync } from './analytics';
import { usePolys, type PolyGrant } from './api';
import { newlyCapped, type PolyDailyBuckets } from './daily';
import { polysDailyStrings } from './dailyStrings';
import { polysStrings } from './strings';

/** Ganancias ya anunciadas en esta sesión (la misma respuesta puede volver del caché). */
const announced = new Set<string>();
/** Ganancias ya contadas en la analítica (aparte: una se puede anunciar antes de acreditarse). */
const tracked = new Set<string>();

const VISIBLE_MS = 2800;

/** Pantallas que acreditan Polys por su cuenta (p. ej. reclamar una misión de Amigos). */
const listeners = new Set<(grants: PolyGrant[]) => void>();

/** Muestra el aviso de arriba con Polys que no llegan por sync_polys. */
export function announcePolys(grants: PolyGrant[]) {
  for (const l of listeners) l(grants);
}

/** Resume varias ganancias en una línea: "Misión completada ×3" o "Recompensas". */
export function grantSummary(grants: PolyGrant[]): { total: number; label: string } {
  const t = getStrings(polysStrings);
  const total = grants.reduce((n, g) => n + g.amount, 0);
  const reasons = [...new Set(grants.map((g) => g.reason))];
  const label =
    reasons.length === 1
      ? `${t.reasons[reasons[0]!]}${grants.length > 1 ? ` ×${grants.length}` : ''}`
      : t.rewards;
  return { total, label };
}

/**
 * Aviso flotante arriba de todo cuando la base acredita Polys (después de una lección, una
 * partida o al abrir la app). Va en el layout raíz para verse también sobre lecciones y partidas.
 */
export function PolysToast() {
  const styles = useStyles();
  const t = useStrings(polysStrings);
  const polys = usePolys();
  const insets = useSafeAreaInsets();
  const daily = useStrings(polysDailyStrings);
  const [shown, setShown] = useState<{
    id: number;
    total: number;
    label: string;
    note: string | null;
  } | null>(null);
  const counter = useRef(0);
  /** Presupuestos del día de la sincronización anterior (economía v2). */
  const lastDaily = useRef<PolyDailyBuckets | undefined>(undefined);

  useEffect(() => {
    const show = (grants: PolyGrant[]) => {
      const fresh = grants.filter((g) => g.amount > 0 && !announced.has(`${g.reason}:${g.ref}`));
      if (fresh.length === 0) return;
      for (const g of fresh) announced.add(`${g.reason}:${g.ref}`);
      counter.current += 1;
      setShown({ id: counter.current, ...grantSummary(fresh), note: null });
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    };
    listeners.add(show);
    return () => {
      listeners.delete(show);
    };
  }, []);

  const data = polys.data;
  useEffect(() => {
    if (!data) return;
    // Llegar al máximo siempre ocurre con una ganancia, así que el aviso va junto con ella.
    const capped = newlyCapped(lastDaily.current, data.daily);
    lastDaily.current = data.daily;
    // Cada ganancia se cuenta una vez por sesión, aunque ya se haya anunciado al instante (lección
    // nueva: grantLessonPolysInstantly).
    const untracked = data.granted.filter((g) => !tracked.has(`${g.reason}:${g.ref}`));
    for (const g of untracked) tracked.add(`${g.reason}:${g.ref}`);
    if (untracked.length > 0 || capped.length > 0) trackPolysSync(untracked, data.daily, capped);
    const fresh = data.granted.filter((g) => !announced.has(`${g.reason}:${g.ref}`));
    const capNote = capped.length
      ? capped.map((b) => daily.capToast(daily.buckets[b])).join(' · ')
      : null;
    if (fresh.length === 0) {
      // El tope lo alcanzó una ganancia ya anunciada al instante: la nota va en ese mismo aviso.
      if (capNote) setShown((prev) => (prev ? { ...prev, note: capNote } : prev));
      return;
    }
    for (const g of fresh) announced.add(`${g.reason}:${g.ref}`);
    counter.current += 1;
    setShown({
      id: counter.current,
      ...grantSummary(fresh),
      note: capNote,
    });
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [data, daily]);

  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setShown(null), VISIBLE_MS);
    return () => clearTimeout(t);
  }, [shown]);

  if (!shown) return null;
  return (
    <View pointerEvents="none" style={[styles.wrap, { top: insets.top + spacing.sm }]}>
      <Animated.View
        key={shown.id}
        entering={calmEnter()}
        exiting={FadeOutUp.duration(200)}
        style={styles.toast}
        accessible
        accessibilityLiveRegion="polite"
        accessibilityLabel={`${t.toastA11y(shown.total, shown.label)}${shown.note ? `. ${shown.note}` : ''}`}
      >
        <PolyCoin size={30} />
        <View style={styles.shrink}>
          <Text variant="bodyStrong" color="gold">
            +{shown.total} Polys
          </Text>
          <Text variant="caption" color="text">
            {shown.label}
          </Text>
          {shown.note ? (
            <Text variant="caption" color="success">
              {shown.note}
            </Text>
          ) : null}
        </View>
      </Animated.View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', zIndex: 100 },
    shrink: { flexShrink: 1 },
    toast: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1.5,
      borderColor: colors.goldStrong,
      shadowColor: '#000',
      shadowOpacity: 0.4,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 6 },
      elevation: 8,
    },
  }),
);
