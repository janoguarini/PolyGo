import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Sparkles } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { xpProgress } from '@shared/xp';

import { calmEnter, Card, Text, colors, spacing, themedStyles } from '@/design-system';
import { useCountUp } from '@/features/learning/useCountUp';
import { useLocale, useStrings } from '@/i18n';
import { playSound } from '@/lib/sounds';

import { suppressXpAnnouncements } from './announce';
import { useXp, type XpState } from './api';
import { LevelBadge } from './LevelBadge';
import { requestLevelUp } from './levelUpBus';
import { XP_BAR_COLORS } from './LevelProgress';
import { xpStrings } from './strings';

/** Si el servidor tarda, se muestra lo que haya (nunca se queda «sumando» para siempre). */
const SETTLE_FALLBACK_MS = 6_000;
const FILL_MS = 1_300;
/** Desde que se sabe la ganancia hasta abrir la subida de nivel: la barra llega y se ve el nivel. */
const LEVEL_UP_AT_MS = 2_000;

const ratioOf = (xp: XpState) => (xp.need > 0 ? Math.min(1, xp.into / xp.need) : 1);

/** El estado que deja sumar `gain` a `before` (la misma curva que la base: shared/xp.ts). */
function predictXp(before: XpState, gain: number): XpState {
  const p = xpProgress(before.total + gain);
  return {
    total: p.total,
    level: p.level,
    into: p.into,
    need: p.need,
    remaining: p.remaining,
    level_before: before.level,
    initial: false,
    granted: [],
    granted_total: gain,
  };
}

/**
 * La experiencia que dio la sesión, en los resultados: «+20 XP» que sube contando y la barra del nivel
 * que se va llenando desde donde estaba. Si subís de nivel, la barra se completa, el nivel salta con
 * vibración y sonido, y se vuelve a llenar en el nivel nuevo.
 *
 * La XP la decide el servidor (sync_xp, después de guardar la sesión): mientras tanto se ve
 * «Sumando experiencia…» con la barra donde estaba. Mientras esta tarjeta está a la vista, el aviso
 * global de XP no se superpone (suppressXpAnnouncements).
 */
export function XpRewardCard({
  before,
  saved,
  compact = false,
  predictedGain,
  nextGain,
}: {
  /** XP antes de la sesión (null: el servidor todavía no tiene XP; undefined: no se leyó). */
  before: XpState | null | undefined;
  /** La sesión ya se guardó (recién ahí el servidor acredita la XP). */
  saved: boolean;
  /** Versión baja (resultado de Ranked): una fila con la ganancia, la barra y el nivel. */
  compact?: boolean;
  /**
   * XP que va a dar la sesión según las reglas (shared/xp.ts). Con esto la ganancia se ve al
   * instante, sin «Sumando experiencia…»; cuando responde el servidor, si dio otra cosa (p. ej. un
   * tope diario), se corrige a lo real.
   */
  predictedGain?: number;
  /** XP de la próxima lección: tramo claro en la barra y «3 lecciones más y llegas al nivel 10». */
  nextGain?: number;
}) {
  const styles = useStyles();
  const t = useStrings(xpStrings);
  const nf = new Intl.NumberFormat(useLocale());
  const reduceMotion = useReducedMotion();
  const xp = useXp();
  const [after, setAfter] = useState<XpState | null>(null);
  // El «después» ya es el del servidor (no el previsto).
  const [confirmed, setConfirmed] = useState(false);
  // Nivel nuevo una vez que la barra lo alcanzó (con animación, a mitad de camino).
  const [reachedLevel, setReachedLevel] = useState<number | null>(null);
  const fill = useSharedValue(before ? ratioOf(before) : 0);

  useEffect(() => suppressXpAnnouncements(), []);

  // Al instante: lo previsto por las reglas.
  if (!after && before && predictedGain && predictedGain > 0) {
    setAfter(predictXp(before, predictedGain));
  }
  // La respuesta nueva de sync_xp (llega después de guardar) es el «después» real; se fija una vez.
  // Si coincide con lo previsto (lo normal) no cambia nada en pantalla. Se compara el total (no el
  // objeto): una relectura durante la lección trae otro objeto con la misma XP de antes.
  // Sin previsión (Ranked) alcanza con que llegue una respuesta nueva, como siempre.
  const fresh =
    xp.data && before && (predictedGain ? xp.data.total !== before.total : xp.data !== before);
  if (!confirmed && saved && before && xp.data && fresh) {
    setConfirmed(true);
    if (!after || after.total !== xp.data.total) setAfter(xp.data);
  }
  // Si el servidor tarda, se muestra lo que haya.
  useEffect(() => {
    if (confirmed || !saved || !before) return;
    const timer = setTimeout(() => {
      setConfirmed(true);
      setAfter((prev) => prev ?? xp.data ?? before);
      // (Sin XP nueva, p. ej. por el tope diario de repeticiones, la previsión queda: diferencia chica.)
    }, SETTLE_FALLBACK_MS);
    return () => clearTimeout(timer);
  }, [confirmed, saved, before, xp.data]);

  const up = Boolean(after && before && after.level > before.level);
  // Con «reducir movimiento» el nivel nuevo se ve enseguida; si no, cuando la barra lo alcanza.
  const levelUp = up ? (reduceMotion ? after!.level : reachedLevel) : null;
  const shownLevel = levelUp ?? before?.level ?? 1;

  useEffect(() => {
    if (!after || !before) return;
    const target = ratioOf(after);
    if (reduceMotion) {
      fill.value = target;
      return;
    }
    const ease = { duration: FILL_MS, easing: Easing.out(Easing.cubic) };
    if (!up) {
      fill.value = withDelay(350, withTiming(target, ease));
      return;
    }
    // Sube de nivel: completa la barra, salta el nivel y vuelve a llenarse en el nuevo.
    fill.value = withDelay(
      350,
      withSequence(
        withTiming(1, { duration: 750, easing: Easing.in(Easing.quad) }),
        withTiming(0, { duration: 0 }),
        withTiming(target, { duration: 900, easing: Easing.out(Easing.cubic) }),
      ),
    );
    const timer = setTimeout(() => {
      setReachedLevel(after.level);
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      playSound('streak3');
    }, 1_100);
    return () => clearTimeout(timer);
  }, [after, before, fill, reduceMotion, up]);

  // La subida de nivel a pantalla completa, recién cuando el servidor la confirmó (nunca por una
  // previsión). Si la persona sigue antes, queda pedida para después.
  const levelFrom = before?.level ?? 0;
  const levelTo = xp.data && before && xp.data.level > before.level ? xp.data.level : 0;
  const celebrate = useRef<{ from: number; to: number } | null>(null);
  useEffect(() => {
    if (!levelTo || !after) return;
    celebrate.current = { from: levelFrom, to: levelTo };
    const timer = setTimeout(
      () => {
        if (celebrate.current) requestLevelUp({ ...celebrate.current, now: true });
        celebrate.current = null;
      },
      reduceMotion ? 900 : LEVEL_UP_AT_MS,
    );
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `after` sólo marca que ya hay ganancia
  }, [levelFrom, levelTo, Boolean(after), reduceMotion]);
  useEffect(
    () => () => {
      if (celebrate.current) requestLevelUp({ ...celebrate.current, now: false });
    },
    [],
  );

  const gained = after && before ? Math.max(0, after.total - before.total) : 0;
  const shownGain = useCountUp(gained, { enabled: Boolean(after), delay: 150, duration: 900 });
  const bar = useAnimatedStyle(() => ({ width: `${fill.value * 100}%` }));

  if (!before) return null;
  const current = after ?? before;
  const maxed = current.need === 0;

  // Hasta dónde llegarías con una lección más (no se muestra mientras la barra está subiendo de nivel).
  const settled = Boolean(after) && (!up || levelUp !== null);
  const ghost =
    settled && nextGain && !maxed ? Math.min(1, (current.into + nextGain) / current.need) : 0;
  const caption = maxed
    ? t.maxReached
    : nextGain
      ? t.rewardLessonsLeft(Math.ceil(current.remaining / nextGain), current.level + 1)
      : t.remaining(nf.format(current.remaining), current.level + 1);

  const badge = (size: number) => (
    <Animated.View key={shownLevel} entering={levelUp && !reduceMotion ? calmEnter() : undefined}>
      <LevelBadge level={shownLevel} size={size} />
    </Animated.View>
  );
  const track = (
    <View style={[styles.track, compact && styles.trackCompact]}>
      {ghost > 0 ? <View style={[styles.ghost, { width: `${ghost * 100}%` }]} /> : null}
      <Animated.View style={[styles.fill, bar]}>
        <LinearGradient
          colors={XP_BAR_COLORS}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
  const progress = maxed
    ? t.maxReached
    : `${nf.format(current.into)} / ${nf.format(current.need)} XP`;

  if (compact) {
    return (
      <Animated.View
        entering={reduceMotion ? undefined : calmEnter(200)}
        accessible
        accessibilityLabel={after ? t.rewardA11y(gained, current.level) : t.rewardAdding}
      >
        <Card style={[styles.card, styles.cardCompact]}>
          {badge(40)}
          <View style={styles.flex}>
            <View style={styles.compactTop}>
              {after ? (
                <View style={[styles.gainRow, styles.gainRowCompact]}>
                  <Sparkles color={colors.gold} size={16} />
                  <Text style={styles.gainCompact}>+{nf.format(shownGain)} XP</Text>
                </View>
              ) : (
                <View style={[styles.gainRow, styles.gainRowCompact]}>
                  <ActivityIndicator color={colors.gold} size="small" />
                  <Text variant="caption" color="text">
                    {t.rewardAdding}
                  </Text>
                </View>
              )}
              <Text variant="caption" color={levelUp ? 'gold' : 'text'} style={styles.tabular}>
                {levelUp ? t.rewardLevelUp(levelUp) : t.level(shownLevel)}
              </Text>
            </View>
            {track}
            <Text variant="caption" style={styles.tabular}>
              {progress}
            </Text>
          </View>
        </Card>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      entering={reduceMotion ? undefined : calmEnter(200)}
      accessible
      accessibilityLabel={after ? t.rewardA11y(gained, current.level) : t.rewardAdding}
    >
      <Card style={styles.card}>
        <View style={styles.top}>
          {after ? (
            <Text style={styles.gain}>+{nf.format(shownGain)} XP</Text>
          ) : (
            <View style={styles.gainRow}>
              <ActivityIndicator color={colors.gold} size="small" />
              <Text variant="caption" color="text">
                {t.rewardAdding}
              </Text>
            </View>
          )}
          {settled && !maxed ? (
            <Text variant="bodyStrong" color="text" style={styles.tabular}>
              {t.rewardMissing(nf.format(current.remaining))}
            </Text>
          ) : null}
        </View>

        {/* Del nivel de hoy al que viene: se ve de dónde a dónde vas. */}
        <View style={styles.road}>
          {badge(40)}
          <View style={styles.flex}>{track}</View>
          {maxed ? null : <LevelBadge level={shownLevel + 1} size={40} locked />}
        </View>

        {levelUp ? (
          <Animated.View entering={reduceMotion ? undefined : calmEnter()} style={styles.levelUp}>
            <Text style={styles.levelUpText}>{t.rewardLevelUp(levelUp)}</Text>
          </Animated.View>
        ) : (
          <Text variant="caption" color="text" align="center" style={styles.tabular}>
            {settled ? caption : ' '}
          </Text>
        )}
      </Card>
    </Animated.View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: { gap: spacing.sm, paddingVertical: spacing.md, borderColor: colors.goldStrong },
    top: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    road: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    flex: { flex: 1, gap: spacing.xxs },
    gainRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, minHeight: 36 },
    gain: {
      color: colors.gold,
      fontSize: 30,
      lineHeight: 36,
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
    },
    cardCompact: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.sm,
    },
    compactTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    gainCompact: {
      color: colors.gold,
      fontSize: 20,
      lineHeight: 26,
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
    },
    trackCompact: { height: 8 },
    gainRowCompact: { minHeight: 26 },
    track: {
      height: 14,
      borderRadius: 999,
      backgroundColor: colors.inset,
      overflow: 'hidden',
    },
    fill: { height: '100%', borderRadius: 999, overflow: 'hidden' },
    ghost: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      borderRadius: 999,
      backgroundColor: '#4A3A8C',
    },
    tabular: { fontVariant: ['tabular-nums'] },
    levelUp: {
      alignSelf: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: 999,
      backgroundColor: colors.gold,
    },
    levelUpText: { color: '#1A1033', fontSize: 15, fontWeight: '900', letterSpacing: 1 },
  }),
);
