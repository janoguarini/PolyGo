import { LinearGradient } from 'expo-linear-gradient';
import { ChevronRight, Crown, Trophy } from 'lucide-react-native';
import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { ACHIEVEMENT_FAMILIES, type AchievementFamilyDef } from '@shared/achievements';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { playerStrings } from '@/i18n/screens/player';

import { achievementStrings } from '../strings';
import { FamilyBadge } from './AchievementBadge';

const BADGE = 64;
const HALO = BADGE * 1.25;

interface Earned {
  family: AchievementFamilyDef;
  level: number;
  maxLevel: number;
}

/**
 * Vitrina de logros de otro jugador: contador grande de niveles, cuántas familias lleva y sus
 * distintivos grandes con un halo de su color, el mejor primero (con un halo que late).
 */
export function TrophyCase({
  families,
  onPress,
}: {
  families: readonly Earned[];
  /** Abre todos sus logros (qué consiguió en cada uno). */
  onPress?: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(playerStrings);
  const a = useStrings(achievementStrings);
  const levels = families.reduce((n, f) => n + f.level, 0);
  const total = ACHIEVEMENT_FAMILIES.length;
  const sorted = [...families].sort(
    (x, y) => y.level / y.maxLevel - x.level / x.maxLevel || y.level - x.level,
  );

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityHint={onPress ? t.seeAll : undefined}
      style={({ pressed }) => [styles.glow, pressed && styles.pressed]}
    >
      <LinearGradient
        colors={['#2A1B5E', '#171233']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.header}>
          <View style={styles.trophy}>
            <Trophy color={colors.brandSolid} size={22} strokeWidth={2.4} />
          </View>
          <View style={styles.flex}>
            <Text variant="heading" color="textStrong">
              {t.trophyCase}
            </Text>
            <Text variant="caption" color="textMuted">
              {t.familiesProgress(families.length, total)}
            </Text>
          </View>
          <View style={styles.count} accessible accessibilityLabel={t.achievements(levels)}>
            <Text variant="display" color="gold" style={styles.countNumber}>
              {levels}
            </Text>
            <Text variant="caption" color="gold">
              {t.levelsShort}
            </Text>
          </View>
        </View>

        <View style={styles.track}>
          <LinearGradient
            colors={['#FDE68A', '#F5C542', '#F59E0B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.fill, { width: `${Math.max(4, (families.length / total) * 100)}%` }]}
          />
        </View>

        {sorted.length === 0 ? (
          <Text color="textMuted">{t.noAchievements}</Text>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.badges}
          >
            {sorted.map(({ family, level, maxLevel }, i) => (
              <View
                key={family.metric}
                style={styles.badge}
                accessible
                accessibilityLabel={a.familyA11y(a.familyTitle(family), level, maxLevel)}
              >
                <View style={styles.badgeArt}>
                  <Halo color={family.colors[0]} pulse={i === 0} />
                  <FamilyBadge family={family} level={level} size={BADGE} />
                  {i === 0 ? (
                    <View style={styles.best}>
                      <Crown color={colors.brandSolid} size={10} fill={colors.brandSolid} />
                      <Text variant="overline" style={styles.bestText}>
                        {t.best}
                      </Text>
                    </View>
                  ) : null}
                </View>
                <Text variant="caption" color="textStrong" align="center" numberOfLines={2}>
                  {a.familyTitle(family)}
                </Text>
              </View>
            ))}
          </ScrollView>
        )}
        {onPress ? (
          <View style={styles.seeAll}>
            <Text variant="bodyStrong" color="gold">
              {t.seeAll}
            </Text>
            <ChevronRight color={colors.gold} size={18} />
          </View>
        ) : null}
      </LinearGradient>
    </Pressable>
  );
}

/** Halo del color de la familia detrás del distintivo; el del mejor late despacio. */
function Halo({ color, pulse }: { color: string; pulse: boolean }) {
  const styles = useStyles();
  const reduceMotion = useReducedMotion();
  const v = useSharedValue(0);
  useEffect(() => {
    if (!pulse || reduceMotion) return;
    v.value = withRepeat(
      withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
    return () => cancelAnimation(v);
  }, [pulse, reduceMotion, v]);
  const animated = useAnimatedStyle(() => ({
    opacity: 0.32 + v.value * 0.28,
    transform: [{ scale: 1 + v.value * 0.08 }],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.halo, { backgroundColor: color, shadowColor: color }, animated]}
    />
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    glow: {
      borderRadius: radii.xl,
      backgroundColor: '#171233',
      shadowColor: colors.gold,
      shadowOpacity: 0.35,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 0 },
      elevation: 8,
    },
    card: {
      borderRadius: radii.xl,
      padding: spacing.lg,
      gap: spacing.md,
      borderWidth: 1.5,
      borderColor: 'rgba(245, 197, 66, 0.6)',
      overflow: 'hidden',
    },
    header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    pressed: { opacity: 0.9, transform: [{ scale: 0.99 }] },
    seeAll: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      paddingTop: spacing.xs,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: 'rgba(245, 197, 66, 0.35)',
    },
    flex: { flex: 1, gap: 2 },
    trophy: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.gold,
    },
    count: { alignItems: 'center' },
    countNumber: { fontSize: 34, lineHeight: 38, fontVariant: ['tabular-nums'] },
    track: {
      height: 8,
      borderRadius: 4,
      backgroundColor: 'rgba(0,0,0,0.35)',
      overflow: 'hidden',
    },
    fill: { height: '100%', borderRadius: 4 },
    badges: { gap: spacing.md, paddingTop: spacing.xs, paddingRight: spacing.sm },
    badge: { width: 84, alignItems: 'center', gap: spacing.xs },
    badgeArt: { width: HALO, height: HALO, alignItems: 'center', justifyContent: 'center' },
    halo: {
      position: 'absolute',
      width: HALO * 0.86,
      height: HALO * 0.86,
      borderRadius: HALO,
      shadowOpacity: 0.9,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 0 },
    },
    best: {
      position: 'absolute',
      top: -4,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
      paddingHorizontal: 6,
      paddingVertical: 1,
      borderRadius: radii.pill,
      backgroundColor: colors.gold,
    },
    bestText: { color: colors.brandSolid, fontSize: 9, letterSpacing: 0.5 },
  }),
);
