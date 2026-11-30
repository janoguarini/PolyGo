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
 * Mismo formato que la pantalla de mantenimiento: degradé, el zorro con la ronda de emojis, la versión
 * nueva en dorado y un botón grande que lleva a la tienda (storeUrl.ts).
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

          {compat.minVersion ? (
            <View style={styles.versions}>
              <View style={styles.versionCol}>
                <Text variant="overline" color="textMuted">
                  {t.yourVersion}
                </Text>
                <Text style={styles.oldVersion}>{compat.installedVersion ?? t.unknownVersion}</Text>
              </View>
              <Text style={styles.arrow}>➜</Text>
              <View style={styles.versionCol}>
                <Text variant="overline" color="primarySoft">
                  {t.newVersion}
                </Text>
                <Text style={styles.newVersion}>{compat.minVersion}</Text>
              </View>
            </View>
          ) : null}

          <View style={styles.perks}>
            {[`⚡ ${t.perkFast}`, `🎁 ${t.perkNew}`, `🛠️ ${t.perkFix}`].map((perk) => (
              <View key={perk} style={styles.perk}>
                <Text variant="caption" color="text">
                  {perk}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.safe}>
            <Text style={styles.safeIcon}>🔒</Text>
            <Text variant="caption" color="text" style={styles.flex}>
              {t.safe}
            </Text>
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
    message: { maxWidth: 340 },
    versions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.lg,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.xl,
      borderRadius: radii.xl,
      backgroundColor: colors.brandSolid,
      borderWidth: 2,
      borderColor: colors.gold,
    },
    versionCol: { alignItems: 'center', gap: spacing.xxs },
    oldVersion: {
      fontSize: 22,
      lineHeight: 28,
      fontWeight: '700',
      color: colors.textMuted,
      textDecorationLine: 'line-through',
    },
    arrow: { fontSize: 24, lineHeight: 28, color: colors.gold },
    newVersion: { fontSize: 32, lineHeight: 38, fontWeight: '900', color: colors.gold },
    perks: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.sm },
    perk: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.brandBorder,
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
    actions: { gap: spacing.xs },
  }),
);
