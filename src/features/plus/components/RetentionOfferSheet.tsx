import { X } from 'lucide-react-native';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { Card, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { plusFox } from '@/design-system/imageData.generated';
import { useStrings } from '@/i18n';
import { plusRetentionStrings } from '@/i18n/screens/plusRetention';

import type { RetentionOffer } from '../purchases';
import { GoldButton, PLUS_INK } from './GoldButton';
import { AppImage } from '@/design-system/components/AppImage';

/** Ancho / alto de assets/plus/plus-fox.webp. */
const FOX_ASPECT = 531 / 451;

/**
 * «¡Espera! No te vayas»: 50 % de Plus antes de ir a la tienda a darse de baja. Rechazarla abre la
 * gestión de la tienda igual que antes (Apple exige que cancelar siga a un toque).
 */
export function RetentionOfferSheet(props: {
  offer: RetentionOffer | null;
  busy: boolean;
  error: boolean;
  onAccept: () => void;
  onDecline: () => void;
  onClose: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(plusRetentionStrings);
  const offer = props.offer;
  return (
    <Modal
      transparent
      visible={offer !== null}
      animationType="fade"
      onRequestClose={props.busy ? undefined : props.onClose}
    >
      <View style={styles.backdrop}>
        {offer ? (
          <Card style={styles.sheet}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t.close}
              hitSlop={10}
              disabled={props.busy}
              onPress={props.onClose}
              style={styles.close}
            >
              <X color={colors.textStrong} size={18} />
            </Pressable>
            <AppImage
              source={plusFox}
              style={styles.fox}
              resizeMode="contain"
              fadeDuration={0}
              accessible={false}
            />
            <Text variant="heading" color="textStrong" align="center" accessibilityRole="header">
              {t.title}
            </Text>
            <Text color="text" align="center">
              {t.subtitle}
            </Text>

            <View style={styles.deal}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{t.badge}</Text>
              </View>
              <Text color="textStrong" style={styles.price} align="center">
                {t.price(offer.priceString, offer.period)}
              </Text>
              <Text color="textMuted" style={styles.regular} align="center">
                {t.regular(t.price(offer.regularPriceString, offer.period))}
              </Text>
              <Text color="textStrong" style={styles.duration} align="center">
                {t.duration(offer.cycles, offer.period)}
              </Text>
            </View>

            <Text variant="caption" color="text" align="center">
              {t.keep}
            </Text>
            {props.error ? (
              <Text
                variant="caption"
                color="textStrong"
                align="center"
                accessibilityLiveRegion="polite"
              >
                {t.failed}
              </Text>
            ) : null}

            <GoldButton
              label={props.busy ? t.accepting : t.accept}
              disabled={props.busy}
              onPress={props.onAccept}
            />
            <Pressable
              accessibilityRole="button"
              disabled={props.busy}
              onPress={props.onDecline}
              hitSlop={8}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <Text variant="caption" color="textMuted" align="center" style={styles.underline}>
                {t.decline}
              </Text>
            </Pressable>
            <Text color="textMuted" align="center" style={styles.fine}>
              {t.note}
            </Text>
          </Card>
        ) : null}
      </View>
    </Modal>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: colors.overlay,
      justifyContent: 'center',
      padding: spacing.lg,
    },
    sheet: { gap: spacing.sm, width: '100%', maxWidth: 420, alignSelf: 'center' },
    close: {
      position: 'absolute',
      top: spacing.sm,
      right: spacing.sm,
      zIndex: 2,
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(139,92,246,0.22)',
    },
    fox: { width: 96, height: 96 / FOX_ASPECT, alignSelf: 'center' },
    deal: {
      alignItems: 'center',
      gap: 2,
      paddingTop: spacing.md,
      paddingBottom: spacing.sm,
      paddingHorizontal: spacing.md,
      marginTop: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 2,
      borderColor: colors.gold,
      backgroundColor: 'rgba(139,92,246,0.14)',
    },
    badge: {
      position: 'absolute',
      top: -12,
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: radii.pill,
      backgroundColor: colors.gold,
    },
    badgeText: { color: PLUS_INK, fontWeight: '900', fontSize: 12, letterSpacing: 0.4 },
    price: { fontSize: 28, lineHeight: 33, fontWeight: '900' },
    regular: { fontSize: 13 },
    duration: { fontSize: 14, fontWeight: '800' },
    pressed: { opacity: 0.85 },
    underline: { textDecorationLine: 'underline' },
    fine: { fontSize: 11, lineHeight: 14 },
  }),
);
