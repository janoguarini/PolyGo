import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { nextStarChest } from '@shared/starChests';

import { ProgressBar, Text, gradients, radii, spacing, themedStyles } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { useCountUp } from '@/features/learning/useCountUp';
import { PolyAmount } from '@/features/polys/PolyAmount';
import { useLocale, useStrings } from '@/i18n';

import { STAR_CHEST_ART } from './art';
import { starProgress, type LessonStarGain } from './lessonStars';
import { ShakingChest } from './ShakingChest';
import { STAR_CARD } from './StarCard';
import { starChestStrings } from './strings';

/**
 * Las estrellas en los resultados de una lección, en una fila: el total que sube con las nuevas, la barra
 * y el cofre. `offered`: ya se puede abrir (la lección quedó guardada); `opened`: ya lo abrió.
 */
export function LessonStarsRow({
  gain,
  offered,
  opened,
  waits,
}: {
  gain: LessonStarGain;
  offered: boolean;
  opened: boolean;
  /** El cofre queda en el perfil: subir de nivel va primero, o prefirió abrirlo más tarde. */
  waits: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(starChestStrings);
  const nf = new Intl.NumberFormat(useLocale());
  const { before, after, completed } = gain;
  // Al ritmo de las estrellas de arriba.
  const total = useCountUp(after, { from: before, duration: 840, delay: 350 });
  const goal = completed && !opened ? completed : nextStarChest(after);
  const left = goal.stars - after;
  const text =
    completed && !opened
      ? waits
        ? t.waits
        : offered
          ? t.chestReady
          : t.reached(completed.stars)
      : opened
        ? t.left(left)
        : t.leftYours(left);
  return (
    <View
      accessible
      accessibilityLabel={`${nf.format(after)} ${t.stars(after)}. ${text}`}
      style={styles.box}
    >
      <LinearGradient
        colors={STAR_CARD.colors}
        locations={STAR_CARD.locations}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <AppImage source={STAR_CHEST_ART.starSmall} style={styles.star} resizeMode="contain" />
      <View style={styles.body}>
        <View style={styles.line}>
          <Text style={styles.total} numberOfLines={1}>
            {nf.format(total)}
            <Text style={styles.unit}> {t.stars(after)}</Text>
          </Text>
          <PolyAmount amount={goal.polys} size={15} />
        </View>
        <ProgressBar value={starProgress(after, goal.stars)} height={8} colors={gradients.gold} />
        <Text
          variant="caption"
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
          style={styles.text}
        >
          {text}
        </Text>
      </View>
      <ShakingChest size={48} shaking={offered && !opened} />
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    box: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1.5,
      borderColor: STAR_CARD.border,
      overflow: 'hidden',
    },
    star: { width: 36, height: 36 },
    body: { flex: 1, minWidth: 0, gap: 3 },
    line: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    total: {
      color: '#FFFFFF',
      fontSize: 19,
      lineHeight: 23,
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
    },
    unit: { color: STAR_CARD.soft, fontSize: 14, fontWeight: '700' },
    text: { color: STAR_CARD.soft, fontWeight: '700' },
  }),
);
