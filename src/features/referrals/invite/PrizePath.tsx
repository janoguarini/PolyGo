import { LinearGradient } from 'expo-linear-gradient';
import { Check } from 'lucide-react-native';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/design-system';
import { C } from '@/features/polys/store/theme';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';

import { pathFill, type InvitePrize } from '../prizes';
import { GREEN, INK_GREEN } from './colors';
import type { InviteSizes } from './layout';
import { PrizeIcon, usePrizeTexts } from './PrizeArt';

const NODE = 78;
const RAIL = 8;

function Rail({ fill }: { fill: number }) {
  const reduced = useReducedMotion();
  const k = useSharedValue(reduced ? fill : 0);
  useEffect(() => {
    k.value = reduced
      ? fill
      : withTiming(fill, { duration: 800, easing: Easing.bezier(0.2, 0.9, 0.3, 1) });
  }, [fill, k, reduced]);
  const style = useAnimatedStyle(() => ({ width: `${k.value * 100}%` }));
  return (
    <Animated.View style={[styles.fill, style]}>
      <LinearGradient
        colors={['#F59E0B', C.gold]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
}

/** El borde dorado que late alrededor del próximo. */
function Pulse({ size, moving }: { size: number; moving: boolean }) {
  const reduced = useReducedMotion();
  const k = useSharedValue(0);
  const runs = moving && !reduced;
  useEffect(() => {
    if (!runs) {
      k.value = 0;
      return;
    }
    k.value = withRepeat(withTiming(1, { duration: 2000, easing: Easing.out(Easing.quad) }), -1);
    return () => cancelAnimation(k);
  }, [k, runs]);
  const style = useAnimatedStyle(() => ({
    opacity: 0.5 * (1 - Math.min(1, k.value / 0.7)),
    transform: [{ scale: 1 + (26 / size) * Math.min(1, k.value / 0.7) }],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.pulse, { width: size, height: size, borderRadius: size / 2 }, style]}
    />
  );
}

/** El camino: cada premio con su imagen. Tocar uno sólo lo muestra grande. */
export function PrizePath({
  prizes,
  qualified,
  waiting,
  next,
  selected,
  sizes,
  moving,
  onSelect,
}: {
  prizes: readonly InvitePrize[];
  qualified: number;
  /** Los que están por abrir. */
  waiting: readonly InvitePrize[];
  next: InvitePrize | null;
  selected: number;
  sizes: InviteSizes;
  moving: boolean;
  onSelect: (at: number) => void;
}) {
  const s = useStrings(inviteFriendsStrings);
  const texts = usePrizeTexts();
  const glowing = waiting[0] ?? next;
  return (
    <View style={[styles.path, { paddingTop: sizes.pathTop }]}>
      <View style={[styles.rail, { top: sizes.pathTop + (sizes.node - RAIL) / 2 }]}>
        <Rail fill={pathFill(prizes, qualified)} />
      </View>
      {prizes.map((p) => {
        const chest = waiting.includes(p);
        const done = p.grantedAt !== null && !chest;
        const on = p.at === selected;
        const isNext = glowing === p;
        return (
          <Pressable
            key={p.at}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            accessibilityLabel={[
              `${s.friends(p.at)}: ${texts(p).all}`,
              ...(done ? [s.yours] : chest ? [s.won] : []),
            ].join('. ')}
            onPress={() => onSelect(p.at)}
            style={styles.item}
            testID={`prize-${p.at}`}
          >
            <View style={on && styles.big}>
              {isNext ? <Pulse size={sizes.node} moving={moving} /> : null}
              <View
                style={[
                  styles.node,
                  { width: sizes.node, height: sizes.node, borderRadius: sizes.node / 2 },
                  on && styles.selected,
                  done && styles.done,
                  isNext && styles.next,
                ]}
              >
                <PrizeIcon prize={p} chest={chest} icon={sizes.icon} skin={sizes.skin} />
              </View>
              {done ? (
                <View style={styles.tick}>
                  <Check color={INK_GREEN} size={15} strokeWidth={3.6} />
                </View>
              ) : null}
            </View>
            <Text
              style={[styles.label, on && styles.labelOn]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {s.friends(p.at)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  path: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16 },
  rail: {
    position: 'absolute',
    left: 46,
    right: 46,
    height: RAIL,
    borderRadius: 9,
    backgroundColor: '#2F2160',
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 9, overflow: 'hidden' },
  item: { width: NODE, alignItems: 'center', gap: 5 },
  big: { transform: [{ scale: 1.12 }] },
  node: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#4A3391',
    backgroundColor: '#1D1146',
  },
  selected: { backgroundColor: '#5B25C9', borderColor: '#C4A8FF' },
  done: { borderColor: GREEN },
  next: { borderColor: C.goldEdge },
  pulse: { position: 'absolute', backgroundColor: C.goldEdge },
  tick: {
    position: 'absolute',
    right: -5,
    bottom: -3,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GREEN,
  },
  label: { fontSize: 14, lineHeight: 18, fontWeight: '700', color: '#B9ADDF' },
  labelOn: { color: C.white },
});
