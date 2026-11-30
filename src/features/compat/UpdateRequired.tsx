import Constants from 'expo-constants';
import * as Linking from 'expo-linking';
import { LinearGradient } from 'expo-linear-gradient';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { mascotCelebrate } from '@/design-system/imageData.generated';
import { FoxRingHero, type RingItem } from '@/features/brand/FoxRingHero';
import { useInterfaceLanguage, useStrings } from '@/i18n';

import type { ClientCompatibility } from './status';
import { resolveUpdateUrl, type StoreConfig } from './storeUrl';
import { compatStrings } from './strings';

/** Lo nuevo, en ronda alrededor del zorro festejando (0° = arriba). */
const NEWS_RING: readonly RingItem[] = [
  { emoji: '🚀', deg: 0 },
  { emoji: '🎁', deg: 60 },
  { emoji: '⚡', deg: 120 },
  { emoji: '🏆', deg: 180 },
  { emoji: '🔥', deg: 240 },
  { emoji: '💎', deg: 300 },
];

/**
 * Actualización obligatoria (versión o nivel curricular por debajo del mínimo de app_client_policy).
 * Mismo formato que la pantalla de mantenimiento: degradé, el zorro con la ronda de emojis y un botón
 * grande «Actualizar PolyGo» que lleva a la tienda (storeUrl.ts).
 */
export function UpdateRequired({
  compat,
  onRetry,
}: {
  compat: ClientCompatibility;
  onRetry: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(compatStrings);
  const insets = useSafeAreaInsets();
  // El mensaje del servidor (app_client_policy.message_es) está en español: en los otros, el propio.
  const message =
    useInterfaceLanguage() === 'es' && compat.message ? compat.message : t.defaultMessage;
  const storeUrl = resolveUpdateUrl(
    compat.updateUrl,
    Platform.OS,
    Constants.expoConfig as StoreConfig | null,
  );

  return (
    <View style={styles.screen}>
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
            🚀 {t.badge}
          </Text>
        </View>

        <View style={styles.content}>
          <FoxRingHero mascot={mascotCelebrate} items={NEWS_RING} sparkleDegs={[30, 210]} />

          <Text variant="title" align="center" accessibilityRole="header">
            {t.title}
          </Text>
          <Text color="text" align="center" style={styles.message}>
            {message}
          </Text>

          <View style={styles.perks}>
            {[`⚡ ${t.perkFast}`, `🎁 ${t.perkNew}`, `🛠️ ${t.perkFix}`].map((perk) => (
              <View key={perk} style={styles.perk}>
                <Text variant="caption" color="text">
                  {perk}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.actions}>
          {storeUrl ? (
            <Button
              label={`⬇️ ${t.update}`}
              onPress={() => void Linking.openURL(storeUrl).catch(() => undefined)}
            />
          ) : null}
          <Button label={t.retry} variant="ghost" onPress={onRetry} />
        </View>
      </View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    body: { flex: 1, paddingHorizontal: spacing.xl, justifyContent: 'space-between' },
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
    message: { maxWidth: 340 },
    perks: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.sm },
    perk: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    actions: { gap: spacing.xs },
  }),
);
