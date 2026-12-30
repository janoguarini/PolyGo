import { LinearGradient } from 'expo-linear-gradient';
import { Check, Lock, X } from 'lucide-react-native';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { ENERGY } from '@shared/energy';

import { TILE_COLORS } from '@/features/coach/plan/FlightLayer';
import { ChestArt } from '@/features/welcomeRewards/LegendaryChest';
import { useStrings } from '@/i18n';
import { plusScreenStrings } from '@/i18n/screens/plusScreen';

import { isBattery, litDays, type Stage } from './entrance';
import { CHEST_DAY, type Hero } from './hero';
import { C, GOLD, Pop, T, tall, type Fit } from './look';

/**
 * Lo suyo: sus errores, su semana, su partida o su energía. Mientras no se sabe cuál va, guarda el lugar.
 * Un toque termina la animación.
 */
export function HeroCard({
  hero,
  stage,
  fit,
  still,
  onSkip,
}: {
  hero: Hero | null;
  stage: Stage | null;
  fit: Fit;
  still: boolean;
  onSkip: () => void;
}) {
  const t = useStrings(plusScreenStrings);
  const { sizes: s } = fit;
  const label = hero && !isBattery(hero) ? t.labels[hero.id as keyof typeof t.labels] : null;
  const caption = typeof label === 'function' ? label(hero!.big) : label;
  return (
    <Pressable
      onPress={onSkip}
      accessible
      // El resultado, entero: el lector no lee el número mientras sube.
      accessibilityLabel={
        hero
          ? caption
            ? `${hero.big} ${caption}`
            : `${t.rows.energy}. ${t.refill(ENERGY.regenSeconds / 3600)}`
          : undefined
      }
      style={[styles.shell, { borderRadius: s.cardRadius }]}
      testID="plus-hero"
    >
      <LinearGradient
        colors={['#4A28AB', '#2A1669', '#1A1145']}
        locations={[0, 0.55, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.card,
          tall(fit, s.card),
          {
            borderRadius: s.cardRadius,
            paddingTop: s.cardPad.top,
            paddingBottom: s.cardPad.bottom,
            paddingHorizontal: s.cardPad.side,
          },
        ]}
      >
        {hero && stage ? (
          isBattery(hero) ? (
            <>
              <Battery stage={stage} fit={fit} still={still} />
              <T size={14} line={18} weight="600">
                {t.refill(ENERGY.regenSeconds / 3600)}
              </T>
            </>
          ) : (
            <>
              <View style={[styles.big, tall(fit, s.bigLine)]}>
                <Pop on={stage.count === hero.big} still={still}>
                  <T size={s.big} line={s.bigLine} weight="900" tone={C.gold} style={styles.number}>
                    {stage.count}
                  </T>
                </Pop>
                <T
                  size={s.label}
                  line={Math.round(s.label * 1.15)}
                  weight="800"
                  style={{ flexShrink: 1, maxWidth: 160 * fit.grow }}
                >
                  {caption}
                </T>
              </View>
              {hero.week ? <Week hero={hero} stage={stage} fit={fit} still={still} /> : null}
            </>
          )
        ) : null}
        {hero && !still ? <Shine /> : null}
      </LinearGradient>
    </Pressable>
  );
}

/** Los 7 días: hechos en verde, los de sus errores con su color, los que le faltan en dorado. */
function Week({ hero, stage, fit, still }: { hero: Hero; stage: Stage; fit: Fit; still: boolean }) {
  const { sizes: s } = fit;
  const { done, marks } = hero.week!;
  const lit = litDays(hero).slice(0, stage.days);
  const all = stage.days === litDays(hero).length;
  return (
    <View style={[styles.week, { height: s.strip }]}>
      <View style={styles.track} />
      {Array.from({ length: CHEST_DAY - 1 }, (_, i) => i + 1).map((day) => {
        const on = lit.includes(day);
        const mark = on ? marks.indexOf(day) : -1;
        const isDone = done.includes(day);
        const look = isDone
          ? styles.dotDone
          : mark >= 0
            ? { backgroundColor: TILE_COLORS[mark % TILE_COLORS.length], borderColor: '#FFFFFF' }
            : on
              ? styles.dotOn
              : null;
        return (
          <Pop key={day} on={on} still={still}>
            <View
              style={[styles.dot, { width: s.dot, height: s.dot }, look]}
              testID={isDone ? 'day-done' : mark >= 0 ? 'day-mark' : on ? 'day-next' : 'day'}
            >
              {isDone ? (
                <Check color="#04261A" size={14} strokeWidth={3.4} />
              ) : mark >= 0 ? (
                <X color="#FFFFFF" size={14} strokeWidth={3.4} />
              ) : done.length > 0 && !on ? (
                <Lock color="#CFC9F3" size={14} strokeWidth={3} />
              ) : (
                <T
                  size={s.dotFont}
                  line={s.dotFont + 3}
                  weight="800"
                  tone={on ? C.ink : '#CFC9F3'}
                  allowFontScaling={false}
                >
                  {day}
                </T>
              )}
            </View>
          </Pop>
        );
      })}
      <Pop on={all && stage.count === hero.big} still={still}>
        <View testID="plus-chest">
          <ChestArt width={s.chest} height={(s.chest * 220) / 240} />
        </View>
      </Pop>
    </View>
  );
}

/** Empieza con la energía que tiene y termina en infinito. */
function Battery({ stage, fit, still }: { stage: Stage; fit: Fit; still: boolean }) {
  const { battery } = fit.sizes;
  const empty = stage.cells === 0;
  const edge = empty ? C.bad : '#FFFFFF';
  return (
    <View style={[styles.battery, tall(fit, battery.row)]}>
      <View style={{ width: battery.width + 10 }}>
        <View
          style={[
            styles.cells,
            { width: battery.width, height: battery.height, borderColor: edge },
          ]}
        >
          {Array.from({ length: ENERGY.max }, (_, i) =>
            i < stage.cells ? (
              <LinearGradient
                key={i}
                colors={[GOLD[0], GOLD[2]]}
                style={styles.cell}
                testID="battery-on"
              />
            ) : (
              <View key={i} style={[styles.cell, styles.cellOff]} />
            ),
          )}
        </View>
        <View style={[styles.tip, { top: battery.height / 2 - 10, backgroundColor: edge }]} />
      </View>
      <Pop on={stage.full} still={still}>
        <T
          size={battery.inf}
          line={battery.height}
          weight="900"
          tone={empty ? C.bad : C.gold}
          allowFontScaling={false}
        >
          {stage.full ? '∞' : stage.cells}
        </T>
      </Pop>
    </View>
  );
}

/** El brillo que cruza la tarjeta, una vez. */
function Shine() {
  const x = useSharedValue(0);
  useEffect(() => {
    x.value = withDelay(150, withTiming(1, { duration: 900, easing: Easing.out(Easing.quad) }));
  }, [x]);
  const sweep = useAnimatedStyle(() => ({
    transform: [{ translateX: -140 + 640 * x.value }, { rotate: '14deg' }],
  }));
  return (
    <Animated.View style={[styles.shine, sweep]} pointerEvents="none">
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.3)', 'rgba(255,255,255,0)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shell: { boxShadow: '0 0 26px rgba(255,201,74,0.22)' },
  card: {
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: C.gold,
    overflow: 'hidden',
  },
  big: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  number: {
    letterSpacing: -2,
    fontVariant: ['tabular-nums'],
    textShadowColor: 'rgba(255,201,74,0.35)',
    textShadowRadius: 24,
    // El espaciado negativo recorta el último número en iPhone.
    paddingRight: 3,
  },
  week: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  track: {
    position: 'absolute',
    left: 14,
    right: 22,
    top: '50%',
    height: 4,
    marginTop: -2,
    borderRadius: 4,
    backgroundColor: 'rgba(7,6,15,0.5)',
  },
  dot: {
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: C.outline,
    backgroundColor: '#1B1147',
  },
  dotDone: { backgroundColor: C.ok, borderColor: C.ok },
  dotOn: { backgroundColor: C.gold, borderColor: '#FFF3C4' },
  battery: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cells: { flexDirection: 'row', gap: 4, padding: 5, borderRadius: 14, borderWidth: 3 },
  cell: { flex: 1, borderRadius: 7 },
  cellOff: { backgroundColor: 'rgba(7,6,15,0.5)' },
  tip: {
    position: 'absolute',
    right: 0,
    width: 6,
    height: 20,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
  shine: { position: 'absolute', top: '-20%', bottom: '-20%', left: 0, width: 60 },
});
