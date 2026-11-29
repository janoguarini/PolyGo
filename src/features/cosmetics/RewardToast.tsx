import * as Haptics from 'expo-haptics';
import { Gift } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cosmeticById } from '@shared/cosmetics';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { useCosmeticRewards } from './rewards';
import { cosmeticStrings } from './strings';

/** Ya anunciados en esta sesión (la misma respuesta puede volver del caché). */
const announced = new Set<string>();
const VISIBLE_MS = 3200;

/**
 * Aviso «¡Desbloqueaste …!» cuando el servidor entrega una recompensa de racha o idioma
 * (sync_cosmetic_rewards). Va en el layout raíz, como el de Polys.
 */
export function RewardToast() {
  const styles = useStyles();
  const t = useStrings(cosmeticStrings);
  const rewards = useCosmeticRewards();
  const insets = useSafeAreaInsets();
  const [shown, setShown] = useState<{ id: number; text: string } | null>(null);
  const counter = useRef(0);

  const granted = rewards.data?.granted;
  useEffect(() => {
    const fresh = (granted ?? []).filter((id) => !announced.has(id));
    if (fresh.length === 0) return;
    for (const id of fresh) announced.add(id);
    const names = fresh.map((id) => {
      const item = cosmeticById(id);
      return item ? t.name(item) : id;
    });
    counter.current += 1;
    setShown({ id: counter.current, text: t.rewardUnlocked(names.join(', ')) });
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [granted, t]);

  useEffect(() => {
    if (!shown) return;
    const timer = setTimeout(() => setShown(null), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [shown]);

  if (!shown) return null;
  return (
    <View pointerEvents="none" style={[styles.wrap, { top: insets.top + spacing.sm }]}>
      <Animated.View
        key={shown.id}
        entering={FadeInUp.springify().damping(14)}
        exiting={FadeOutUp.duration(200)}
        style={styles.toast}
        accessible
        accessibilityLiveRegion="polite"
        accessibilityLabel={shown.text}
      >
        <Gift color={colors.gold} size={26} />
        <Text variant="bodyStrong" color="gold" style={styles.shrink}>
          {shown.text}
        </Text>
      </Animated.View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', zIndex: 101 },
    shrink: { flexShrink: 1 },
    toast: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      maxWidth: '90%',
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
