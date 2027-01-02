import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from 'expo-router';
import { X } from 'lucide-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions, type ViewInstance } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { Mascot, Text } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { STAR_CHEST_ART } from '@/features/starChests/art';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';

import { hasStore, useTriedEnough } from './activities';
import { loadReviewHistory, updateReviewHistory } from './history';
import { openStoreReview } from './openStore';
import { addCardSeen, cardVisible, closeCard } from './rules';
import { storeReviewStrings } from './strings';

/** Cada cuánto se mira si ya está a la vista, hasta que lo esté. */
const LOOK_MS = 700;
const TAB_BAR = 80;
const HEIGHT = 132;
const EARS = 16;
const STARS = [0, 1, 2, 3, 4];
/** En pantallas angostas el zorro taparía el título y las estrellas. */
const NORMAL = { title: 23, star: 34, fox: HEIGHT + EARS, right: 26 };
const SMALL = { title: 20, star: 31, fox: HEIGHT, right: 20 };
const SMALLEST = { title: 18, star: 26, fox: 120, right: 6 };

/** «Califica PolyGo» en el perfil propio, cada tanto (rules.ts). Abre la tienda. */
export function ReviewCard() {
  const enough = useTriedEnough();
  return hasStore && enough ? <WhenDue /> : null;
}

function WhenDue() {
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  const closed = useRef(false);
  const box = useRef<ViewInstance>(null);
  const { height: screen } = useWindowDimensions();

  useFocusEffect(
    useCallback(() => {
      let left = false;
      let timer: ReturnType<typeof setInterval> | undefined;
      const look = () =>
        box.current?.measureInWindow((_x, y, _w, h) => {
          // Con las estrellas a la vista, por encima de la barra de pestañas.
          if (left || h === 0 || y < 0 || y + h * 0.85 > screen - TAB_BAR) return;
          clearInterval(timer);
          setSeen(true);
          void updateReviewHistory((history) => addCardSeen(history, Date.now()))
            .then((saved) => saved && track('store_review_card_shown'))
            .catch(() => {});
        });
      void loadReviewHistory()
        .then((history) => {
          if (left) return;
          const due = !closed.current && cardVisible(history, Date.now());
          setVisible(due);
          if (due) timer = setInterval(look, LOOK_MS);
        })
        // Sin poder leer cuándo se vio, no se muestra.
        .catch(() => setVisible(false));
      return () => {
        left = true;
        clearInterval(timer);
      };
    }, [screen]),
  );

  if (!visible) return null;
  return (
    <View ref={box} collapsable={false}>
      <ReviewCardView
        seen={seen}
        onPress={() =>
          void openStoreReview('card').then((opened) => {
            if (opened) setVisible(false);
          })
        }
        onClose={() => {
          closed.current = true;
          setVisible(false);
          track('store_review_card_dismissed');
          void updateReviewHistory((h) => closeCard(h, Date.now())).catch(() => {});
        }}
      />
    </View>
  );
}

/** La vista (separada para verla desde el panel interno). `seen`: ya está en pantalla, entran las estrellas. */
export function ReviewCardView({
  seen,
  onPress,
  onClose,
}: {
  seen: boolean;
  onPress: () => void;
  onClose: () => void;
}) {
  const t = useStrings(storeReviewStrings);
  const { width } = useWindowDimensions();
  const size = width < 350 ? SMALLEST : width < 375 ? SMALL : NORMAL;
  return (
    <View style={styles.wrap}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.card}
        accessibilityHint={t.opens}
        onPress={onPress}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <LinearGradient
          colors={['#7C3AED', '#5B21B6', '#4C1D95']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.back}
        >
          <Svg width="100%" height="100%">
            <Defs>
              <RadialGradient id="review-glow" cx="74%" cy="60%" rx="36%" ry="80%">
                <Stop offset="0" stopColor="#FFD766" stopOpacity={0.7} />
                <Stop offset="0.45" stopColor="#F59E0B" stopOpacity={0.3} />
                <Stop offset="1" stopColor="#F59E0B" stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#review-glow)" />
          </Svg>
        </LinearGradient>
        <View style={[styles.fox, { right: size.right }]}>
          <Mascot pose="celebrate" height={size.fox} />
        </View>
        <View style={styles.texts}>
          <Text
            style={[styles.title, { fontSize: size.title }]}
            maxFontSizeMultiplier={size === NORMAL ? 1.15 : 1}
          >
            {t.card}
          </Text>
          <View style={styles.stars}>
            {STARS.map((i) => (
              <Star key={i} index={i} seen={seen} size={size.star} />
            ))}
          </View>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.close}
        onPress={onClose}
        style={styles.close}
      >
        <View style={styles.cross}>
          <X color="#FFFFFF" size={13} strokeWidth={3.2} />
        </View>
      </Pressable>
    </View>
  );
}

function Star({ index, seen, size }: { index: number; seen: boolean; size: number }) {
  const still = useReducedMotion();
  const shown = useSharedValue(still ? 1 : 0);
  useEffect(() => {
    if (still || !seen) return;
    shown.value = withDelay(
      150 + index * 110,
      withTiming(1, { duration: 450, easing: Easing.out(Easing.back(1.8)) }),
    );
  }, [still, seen, index, shown]);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: shown.value }, { rotate: `${(1 - shown.value) * -40}deg` }],
  }));
  return (
    <Animated.View style={style}>
      <AppImage
        source={STAR_CHEST_ART.star}
        style={{ width: size, height: size }}
        resizeMode="contain"
        accessible={false}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: EARS },
  card: { height: HEIGHT },
  pressed: { transform: [{ scale: 0.98 }] },
  back: {
    ...StyleSheet.absoluteFill,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#C4B5FD',
    overflow: 'hidden',
  },
  fox: { position: 'absolute', right: 26, bottom: 0 },
  texts: { position: 'absolute', left: 16, top: 0, bottom: 0, justifyContent: 'center', gap: 10 },
  title: { lineHeight: 28, fontWeight: '800', color: '#FFFFFF' },
  stars: { flexDirection: 'row', marginLeft: -4 },
  close: {
    position: 'absolute',
    top: EARS - 2,
    right: 0,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cross: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(46,16,101,0.7)',
  },
});
