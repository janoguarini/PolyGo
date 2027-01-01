import { Lock } from 'lucide-react-native';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

import { isCosmeticCompatible } from '@shared/cosmeticCompatibility';

import { Text } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { cosmeticStrings } from '@/features/cosmetics/strings';
import { useInterfaceLanguage, useStrings } from '@/i18n';

import { buyPolysStrings } from '../buyPolysStrings';
import { Accent } from './Accent';
import { DressedAvatar, Figure, type Outfit } from './Figure';
import { formatPolys } from './formatPolys';
import type { Goal } from './goal';
import type { StoreSizes } from './layout';
import { C, STREAK_FLAME } from './theme';

/** Lo que tiene puesto, con el artículo de la meta. Lo suyo que no combina con un avatar nuevo no va. */
export function wearing(goal: Goal, mine: Outfit): Outfit {
  if (goal.kind === 'streak') return { ...mine, backgroundId: null };
  const { id, kind } = goal.item;
  if (kind === 'frame') return { ...mine, frameId: id };
  if (kind === 'background') return { ...mine, backgroundId: id };
  const fits = (own: string | null) => (own && isCosmeticCompatible(id, own) ? own : null);
  return {
    avatarId: id,
    photoUrl: null,
    frameId: fits(mine.frameId),
    backgroundId: fits(mine.backgroundId),
    rating: mine.rating,
  };
}

/** El artículo puesto, o la llama. */
export function GoalFigure({ goal, mine, size }: { goal: Goal; mine: Outfit; size: number }) {
  return (
    <Figure size={size} name={goal.kind === 'item' ? goal.item.id : 'streak'}>
      {goal.kind === 'item' ? (
        <DressedAvatar size={size} outfit={wearing(goal, mine)} />
      ) : (
        <AppImage
          source={STREAK_FLAME}
          style={{ width: size, height: size }}
          resizeMode="contain"
        />
      )}
    </Figure>
  );
}

function Bar({ value, color }: { value: number; color: 'have' | 'new' }) {
  const reduced = useReducedMotion();
  const shown = useSharedValue(value);
  useEffect(() => {
    shown.value = reduced
      ? value
      : withTiming(value, { duration: 500, easing: Easing.bezier(0.2, 0.9, 0.3, 1) });
  }, [value, reduced, shown]);
  const style = useAnimatedStyle(() => ({ width: `${shown.value * 100}%` }));
  return (
    <Animated.View style={[styles.fill, color === 'have' && styles.have, style]}>
      {color === 'new' ? (
        <LinearGradient colors={['#FFE88F', '#FFC62B']} style={StyleSheet.absoluteFill} />
      ) : null}
    </Animated.View>
  );
}

/** La meta, y una barra con lo que tiene y lo que suma el pack elegido. */
export function GoalShowcase({
  goal,
  balance,
  polys,
  mine,
  sizes,
}: {
  goal: Goal;
  balance: number;
  /** Los del pack elegido. */
  polys: number;
  mine: Outfit | null;
  sizes: StoreSizes;
}) {
  const t = useStrings(buyPolysStrings);
  const cosmetics = useStrings(cosmeticStrings);
  const language = useInterfaceLanguage();
  const left = balance + polys - goal.price;
  const enough = left >= 0;
  const rest = formatPolys(Math.abs(left), language);
  const have = Math.min(1, balance / goal.price);
  return (
    <>
      <View style={[styles.stage, { minHeight: sizes.figure }]}>
        {mine ? (
          <View style={{ width: sizes.figure, height: sizes.figure }}>
            <GoalFigure key={String(enough)} goal={goal} mine={mine} size={sizes.figure} />
            {/* Sin color: el filtro de grises de React Native no anda en iPhone, así que va una capa
                oscura sobre la figura y el fondo, igual en los dos. Los textos quedan por encima. */}
            {enough ? null : (
              <>
                <View style={styles.dim} pointerEvents="none" testID="goal-dim" />
                <View style={styles.lock}>
                  <Lock color={C.white} size={20} strokeWidth={2.4} />
                </View>
              </>
            )}
          </View>
        ) : null}
      </View>
      <View style={styles.goal}>
        <Text
          style={[styles.title, { fontSize: sizes.goal, lineHeight: sizes.goalLine }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {goal.kind === 'item' ? cosmetics.name(goal.item) : t.streakGoal(goal.days)}
        </Text>
        <View
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={t.progressA11y(
            formatPolys(balance, language),
            formatPolys(Math.max(0, goal.price - balance), language),
          )}
          accessibilityValue={{ min: 0, max: goal.price, now: Math.min(balance, goal.price) }}
          style={[
            styles.meter,
            { height: sizes.meter, marginTop: sizes.meterTop, marginBottom: sizes.meterBottom },
          ]}
        >
          <Bar value={Math.min(1, (balance + polys) / goal.price)} color="new" />
          <Bar value={have} color="have" />
        </View>
        <Accent
          text={enough ? (left > 0 ? t.enough(rest) : t.enoughExact) : t.stillMissing(rest)}
          accent={enough ? (left > 0 ? t.enoughLead : t.enoughExact) : rest}
          style={styles.say}
          numberOfLines={1}
          adjustsFontSizeToFit
          accessibilityLiveRegion="polite"
        />
      </View>
    </>
  );
}

const shadow = {
  textShadowColor: 'rgba(0,0,0,0.67)',
  textShadowRadius: 8,
  textShadowOffset: { width: 0, height: 1 },
};
const styles = StyleSheet.create({
  stage: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  // Más grande que la vidriera a propósito: lo que la rodea ya es de este color.
  dim: {
    position: 'absolute',
    top: -600,
    bottom: -300,
    left: -600,
    right: -600,
    backgroundColor: 'rgba(12,8,32,0.62)',
  },
  lock: {
    position: 'absolute',
    right: '4%',
    bottom: '2%',
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
    backgroundColor: C.night,
  },
  goal: { alignSelf: 'center', width: '100%', maxWidth: 330 },
  title: {
    fontWeight: '900',
    letterSpacing: -0.4,
    color: C.white,
    textAlign: 'center',
    ...shadow,
  },
  meter: {
    borderRadius: 99,
    overflow: 'hidden',
    backgroundColor: 'rgba(7,6,15,0.7)',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 99,
    overflow: 'hidden',
  },
  have: { backgroundColor: '#F59E0B', borderRightWidth: 2, borderRightColor: C.night },
  say: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
    color: C.white,
    textAlign: 'center',
    ...shadow,
  },
});
