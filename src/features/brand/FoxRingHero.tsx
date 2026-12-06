import { StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { Text, colors, themedStyles } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';

/** Una burbuja de la ronda: emoji y ángulo en grados (0 = arriba, sentido horario). */
export interface RingItem {
  emoji: string;
  deg: number;
}

const HERO = 280;
const RING_RADIUS = 118;
const BUBBLE = 50;

/**
 * El zorro con halo y una ronda de emojis alrededor (banderas, regalos…), con brillitos en los huecos.
 * Quieto, sin animación. Lo comparten las pantallas de mantenimiento y de actualización obligatoria.
 */
export function FoxRingHero({
  mascot,
  items,
  sparkleDegs = [30, 210],
}: {
  mascot: ImageSourcePropType;
  items: readonly RingItem[];
  sparkleDegs?: readonly number[];
}) {
  const styles = useStyles();
  const at = (deg: number, size: number) => {
    const rad = (deg * Math.PI) / 180;
    return {
      left: HERO / 2 + RING_RADIUS * Math.sin(rad) - size / 2,
      top: HERO / 2 - RING_RADIUS * Math.cos(rad) - size / 2,
    };
  };
  return (
    <View style={styles.hero} accessible={false} importantForAccessibility="no-hide-descendants">
      <View style={styles.haloOuter} />
      <View style={styles.haloInner} />
      {items.map(({ emoji, deg }) => (
        <View key={`${emoji}-${deg}`} style={[styles.bubble, at(deg, BUBBLE)]}>
          <Text style={styles.emoji}>{emoji}</Text>
        </View>
      ))}
      {sparkleDegs.map((deg) => (
        <Text key={deg} style={[styles.spark, at(deg, 24)]}>
          ✨
        </Text>
      ))}
      <AppImage source={mascot} style={styles.mascot} resizeMode="contain" />
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    hero: { width: HERO, height: HERO, alignItems: 'center', justifyContent: 'center' },
    haloOuter: {
      position: 'absolute',
      width: 230,
      height: 230,
      borderRadius: 115,
      backgroundColor: colors.primary,
      opacity: 0.16,
    },
    haloInner: {
      position: 'absolute',
      width: 170,
      height: 170,
      borderRadius: 85,
      backgroundColor: colors.primaryBright,
      opacity: 0.22,
      borderWidth: 2,
      borderColor: colors.brandBorder,
    },
    bubble: {
      position: 'absolute',
      width: BUBBLE,
      height: BUBBLE,
      borderRadius: BUBBLE / 2,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceRaised,
      borderWidth: 2,
      borderColor: colors.brandBorder,
    },
    emoji: { fontSize: 26, lineHeight: 32 },
    spark: { position: 'absolute', fontSize: 20, lineHeight: 24 },
    mascot: { width: 150, height: 150 },
  }),
);
