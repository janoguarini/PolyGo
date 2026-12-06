import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Flame,
  ShieldCheck,
  Snowflake,
  Trophy,
  X,
} from 'lucide-react-native';
import { useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Modal,
  type GestureResponderEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  SlideInLeft,
  SlideInRight,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Card, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useLocale, useStrings } from '@/i18n';

import { useActivityDays } from '../hooks';
import {
  hoursUntilMidnight,
  monthGrid,
  monthRange,
  monthStats,
  nextMilestone,
  type CalendarDay,
} from '../streak';
import { FLAME_GRADIENTS, flameTier, nextFlameTier, streakGameStrings } from '../streakLevels';
import { streakStrings } from '../strings';
import { AppImage } from '@/design-system/components/AppImage';

interface Props {
  visible: boolean;
  onClose: () => void;
  /** Racha actual, tal como la calcula el servidor (get_learning_summary). */
  streak: number;
  activeToday: boolean;
  /** Protectores de racha guardados. */
  freezes?: number;
  /** Botón «Practicar ahora» cuando hoy todavía no hubo estudio. Sin él, sólo cierra. */
  onPractice?: () => void;
}

const FIRE: readonly [string, string, string] = ['#FDBA74', '#F97316', '#DC2626'];
const EMBER: readonly [string, string] = ['#3B2F5C', '#1E1A33'];

/**
 * Calendario de racha: se abre tocando el fuego de Aprender. Muestra mes a mes los días con estudio
 * y los cubiertos por un protector, leídos de la base (user_daily_activity, user_frozen_days), con el
 * estado de hoy, el próximo hito y las tandas del mes. Sólo lee: abrirlo o cerrarlo no cambia la racha.
 */
export function StreakCalendar({
  visible,
  onClose,
  streak,
  activeToday,
  freezes = 0,
  onPractice,
}: Props) {
  const styles = useStyles();
  const t = useStrings(streakStrings);
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  // Sin proveedor (tests), sin márgenes extra.
  const insets = useContext(SafeAreaInsetsContext) ?? { top: 0, bottom: 0 };
  const now = new Date();
  const [month, setMonth] = useState({ year: now.getFullYear(), month: now.getMonth() });
  const { from, to } = monthRange(month.year, month.month);
  const isCurrentMonth = month.year === now.getFullYear() && month.month === now.getMonth();
  // El mes anterior, precargado mientras está abierto: deslizar hacia atrás no muestra la ruedita.
  const prev = monthRange(month.year, month.month - 1);
  useActivityDays(prev.from, prev.to, visible);
  // El mes actual se pide apenas se monta Inicio (cerrado): al tocar el fuego ya está, sin ruedita.
  const activity = useActivityDays(from, to, visible || isCurrentMonth);
  // Un solo formateador para las 42 casillas (toLocaleDateString arma uno nuevo por llamada).
  const dayFormat = dayFormatter(locale);
  const weeks = monthGrid(
    month.year,
    month.month,
    activity.data?.studied ?? [],
    activity.data?.frozen ?? [],
    now,
  );
  const stats = monthStats(weeks);
  const milestone = nextMilestone(streak);
  const tg = useStrings(streakGameStrings);
  const tier = flameTier(Math.max(1, streak));
  const nextTier = nextFlameTier(Math.max(1, streak));
  const title = new Date(month.year, month.month, 1).toLocaleDateString(locale, {
    month: 'long',
    year: 'numeric',
  });

  const [slideFrom, setSlideFrom] = useState<'left' | 'right' | null>(null);
  const entering =
    reduceMotion || !slideFrom
      ? undefined
      : (slideFrom === 'right' ? SlideInRight : SlideInLeft).duration(200);

  const shift = (delta: number) => {
    void Haptics.selectionAsync();
    setSlideFrom(delta > 0 ? 'right' : 'left');
    setMonth((m) => {
      const d = new Date(m.year, m.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  // Deslizar la grilla de costado cambia de mes (izquierda → siguiente, derecha → anterior). Sólo
  // cuenta un gesto claramente horizontal; nunca pasa del mes actual (igual que la flecha).
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onGridTouchStart = (e: GestureResponderEvent) => {
    touchStart.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
  };
  const onGridTouchEnd = (e: GestureResponderEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.nativeEvent.pageX - start.x;
    const dy = e.nativeEvent.pageY - start.y;
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx > 0) shift(-1);
    else if (!isCurrentMonth) shift(1);
  };

  const close = () => {
    setSlideFrom(null);
    onClose();
    // La próxima vez abre en el mes actual.
    setMonth({ year: now.getFullYear(), month: now.getMonth() });
  };

  const practice = () => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    close();
    onPractice?.();
  };

  useEffect(() => {
    if (visible && activeToday) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, [visible, activeToday]);

  const status = activeToday
    ? { title: t.safeToday, sub: t.safeTodaySub }
    : streak > 0
      ? { title: t.atRisk(hoursUntilMidnight(now)), sub: t.atRiskSub }
      : { title: t.startToday, sub: t.startTodaySub };

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={close}>
      <Pressable
        style={[styles.backdrop, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 8 }]}
        accessibilityLabel={t.close}
        onPress={close}
      >
        {/* Los toques dentro de la tarjeta no cierran el calendario. */}
        <Pressable onPress={() => undefined} accessible={false} style={styles.sheetWrap}>
          <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
            <Card style={styles.sheet}>
              <LinearGradient
                colors={activeToday ? FLAME_GRADIENTS[tier.key] : EMBER}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.hero}
              >
                <View style={styles.heroTop}>
                  <Text variant="overline" style={styles.onFire}>
                    {t.calendarTitle}
                  </Text>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={t.close}
                    onPress={close}
                    hitSlop={10}
                    style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
                  >
                    <X color="#FFFFFF" size={18} />
                  </Pressable>
                </View>

                <View
                  style={styles.heroBody}
                  accessible
                  accessibilityLabel={`${streak} ${t.streakCount(streak)}`}
                >
                  <PulsingFlame lit={activeToday} animate={visible && !reduceMotion} />
                  <View style={styles.heroCount}>
                    <Text variant="display" style={[styles.onFire, styles.bigNumber]}>
                      {streak}
                    </Text>
                    <Text variant="bodyStrong" style={styles.onFireSoft}>
                      {t.streakCount(streak)}
                    </Text>
                  </View>
                </View>

                {/* Nivel de la llama (estilo videojuego) y cuánto falta para el siguiente. */}
                <View style={styles.tierRow}>
                  <View style={styles.tierChip}>
                    <Text variant="bodyStrong" style={styles.onFire}>
                      🔥 {tg.tiers[tier.key]}
                    </Text>
                  </View>
                  <Text
                    variant="caption"
                    style={[styles.onFireSoft, styles.flex]}
                    numberOfLines={2}
                  >
                    {nextTier
                      ? tg.nextLevel(tg.tiers[nextTier.tier.key], nextTier.left)
                      : tg.maxLevel}
                  </Text>
                </View>

                <View style={styles.milestone}>
                  <View style={styles.milestoneRow}>
                    <Trophy color="#FDE68A" size={14} />
                    <Text variant="caption" style={styles.onFireSoft}>
                      {t.milestoneLeft(
                        milestone.target - streak,
                        milestone.target,
                        milestone.polys,
                      )}
                    </Text>
                  </View>
                  <ProgressBar progress={milestone.progress} />
                </View>

                {/* Estadísticas del mes en pastillas chicas: lo principal es la racha y el calendario. */}
                <View style={styles.stats}>
                  <Stat
                    icon={<CalendarCheck color="#FFFFFF" size={14} />}
                    value={stats.studied}
                    label={t.statMonth}
                  />
                  <Stat
                    icon={<Flame color={colors.streak} fill={colors.streak} size={14} />}
                    value={stats.bestRun}
                    label={t.statBest}
                  />
                  <Stat
                    icon={<Snowflake color={colors.info} size={14} />}
                    value={freezes}
                    label={t.statFreezes}
                  />
                </View>
              </LinearGradient>

              {/* Un solo bloque: si hoy ya estudiaste, la confirmación; si no, el botón con el aviso. */}
              {activeToday ? (
                <View
                  style={[styles.status, styles.statusSafe]}
                  accessible
                  accessibilityLabel={`${status.title}. ${status.sub}`}
                >
                  <ShieldCheck color={colors.success} size={20} />
                  <Text variant="bodyStrong" color="success" style={styles.flex}>
                    {status.title}
                  </Text>
                </View>
              ) : (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${t.practiceNow}. ${status.title}`}
                  onPress={practice}
                  style={({ pressed }) => [pressed && styles.ctaPressed]}
                >
                  <LinearGradient
                    colors={FIRE}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.cta}
                  >
                    <Flame color="#FFFFFF" fill="#FFFFFF" size={20} />
                    <View>
                      <Text variant="bodyStrong" style={styles.onFire}>
                        {t.practiceNow}
                      </Text>
                      <Text variant="caption" style={styles.onFireSoft} numberOfLines={1}>
                        {status.title}
                      </Text>
                    </View>
                  </LinearGradient>
                </Pressable>
              )}

              <View style={styles.monthRow}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t.prevMonth}
                  onPress={() => shift(-1)}
                  hitSlop={10}
                  style={({ pressed }) => [styles.navButton, pressed && styles.pressed]}
                >
                  <ChevronLeft color={colors.primarySoft} size={20} />
                </Pressable>
                <Text variant="bodyStrong" color="textStrong" style={styles.monthTitle}>
                  {title.charAt(0).toUpperCase() + title.slice(1)}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t.nextMonth}
                  accessibilityState={{ disabled: isCurrentMonth }}
                  disabled={isCurrentMonth}
                  onPress={() => shift(1)}
                  hitSlop={10}
                  style={({ pressed }) => [
                    styles.navButton,
                    isCurrentMonth && styles.navDisabled,
                    pressed && styles.pressed,
                  ]}
                >
                  <ChevronRight color={colors.primarySoft} size={20} />
                </Pressable>
              </View>

              <View style={styles.week}>
                {t.weekLabels.map((label, i) => (
                  <Text key={i} variant="caption" align="center" style={styles.cell}>
                    {label}
                  </Text>
                ))}
              </View>

              <View
                testID="streak-calendar-grid"
                style={styles.grid}
                onTouchStart={onGridTouchStart}
                onTouchEnd={onGridTouchEnd}
                onTouchCancel={() => (touchStart.current = null)}
              >
                {activity.isError ? (
                  <View style={styles.state}>
                    <Text variant="caption" align="center">
                      {t.loadError}
                    </Text>
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => void activity.refetch()}
                      hitSlop={8}
                    >
                      <Text variant="bodyStrong" color="primarySoft">
                        {t.retry}
                      </Text>
                    </Pressable>
                  </View>
                ) : (
                  <Animated.View
                    key={`${month.year}-${month.month}`}
                    entering={entering}
                    style={styles.weeks}
                  >
                    {weeks.map((week, w) => {
                      const perfect = week.every((d) => d && (d.studied || d.frozen));
                      return (
                        <View key={w} style={styles.week}>
                          {week.map((day, i) => {
                            if (!day) return <View key={`empty-${w}-${i}`} style={styles.cell} />;
                            const linked = (d: CalendarDay | null | undefined) =>
                              Boolean(d && (d.studied || d.frozen));
                            const inChain = linked(day);
                            return (
                              <DayCell
                                key={day.key}
                                day={day}
                                perfect={perfect}
                                linkLeft={inChain && linked(week[i - 1])}
                                linkRight={inChain && linked(week[i + 1])}
                                label={t.dayA11y(
                                  dayFormat.format(new Date(month.year, month.month, day.day)),
                                  day.studied ? 'studied' : day.frozen ? 'frozen' : 'none',
                                )}
                              />
                            );
                          })}
                        </View>
                      );
                    })}
                  </Animated.View>
                )}
                {activity.isPending && visible ? (
                  <View style={styles.loading} pointerEvents="none">
                    <ActivityIndicator color={colors.primarySoft} />
                  </View>
                ) : null}
              </View>

              <View style={styles.legend}>
                <Legend swatch={<View style={[styles.swatch, styles.studiedDot]} />}>
                  {t.legendStudied}
                </Legend>
                <Legend
                  swatch={
                    <View style={[styles.swatch, styles.frozen]}>
                      <Snowflake color={colors.info} size={9} />
                    </View>
                  }
                >
                  {t.legendFrozen}
                </Legend>
                <Legend swatch={<View style={[styles.swatch, styles.perfectDot]} />}>
                  {t.legendPerfect}
                </Legend>
                <Legend swatch={<View style={[styles.swatch, styles.today]} />}>
                  {t.legendToday}
                </Legend>
              </View>
            </Card>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const dayFormatters = new Map<string, Intl.DateTimeFormat>();
function dayFormatter(locale: string): Intl.DateTimeFormat {
  let f = dayFormatters.get(locale);
  if (!f) {
    f = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' });
    dayFormatters.set(locale, f);
  }
  return f;
}

/** Llama 3D (Fluent Emoji, MIT: assets/streak/LICENSE-fluent-emoji.txt); en gris si hoy no estudiaste. */
const FLAME_3D = require('../../../../assets/streak/flame-3d.webp');
const FLAME_3D_OFF = require('../../../../assets/streak/flame-3d-off.webp');

/** Fuego del héroe: late y brilla si hoy ya estudiaste; apagado y quieto si no. */
function PulsingFlame({ lit, animate }: { lit: boolean; animate: boolean }) {
  const styles = useStyles();
  const pulse = useSharedValue(0);
  useEffect(() => {
    if (!animate) {
      pulse.value = 0;
      return;
    }
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: lit ? 700 : 1100, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration: lit ? 700 : 1100, easing: Easing.inOut(Easing.quad) }),
      ),
      -1,
    );
    return () => cancelAnimation(pulse);
  }, [animate, lit, pulse]);
  // Sólo el halo respira (brillo, sin cambiar de tamaño); la llama queda quieta.
  const glow = useAnimatedStyle(() => ({
    opacity: (lit ? 0.35 : 0.12) + pulse.value * (lit ? 0.2 : 0.06),
  }));
  return (
    <View style={styles.flameBox}>
      {/* Halo dorado en dos capas (afuera suave, adentro intenso). */}
      <Animated.View style={[styles.flameGlow, glow]} />
      <Animated.View style={[styles.flameGlowCore, glow]} />
      <AppImage
        source={lit ? FLAME_3D : FLAME_3D_OFF}
        style={styles.flameArt}
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}

function ProgressBar({ progress }: { progress: number }) {
  const styles = useStyles();
  return (
    <View style={styles.track}>
      <View style={[styles.trackFill, { width: `${Math.max(4, progress * 100)}%` }]} />
    </View>
  );
}

function DayCell({
  day,
  label,
  perfect,
  linkLeft,
  linkRight,
}: {
  day: CalendarDay;
  label: string;
  perfect: boolean;
  linkLeft: boolean;
  linkRight: boolean;
}) {
  const styles = useStyles();
  const band = perfect ? styles.bandPerfect : styles.band;
  const pendingToday = day.isToday && !day.studied && !day.frozen;

  const dot = (
    <View
      style={[
        styles.dayDot,
        day.studied && (perfect ? styles.perfectDot : styles.studiedDot),
        day.frozen && styles.frozen,
        day.isToday && day.studied && styles.todayStudied,
      ]}
    >
      {day.frozen ? (
        <Snowflake color={colors.info} size={14} />
      ) : (
        <Text
          variant="caption"
          color={day.isToday ? 'textStrong' : 'text'}
          style={[styles.dayText, day.studied && styles.dayTextOn, day.isFuture && styles.future]}
        >
          {day.day}
        </Text>
      )}
    </View>
  );

  return (
    <View style={styles.cell} accessible accessibilityLabel={label}>
      {linkLeft ? <View style={[band, styles.bandLeft]} /> : null}
      {linkRight ? <View style={[band, styles.bandRight]} /> : null}
      {pendingToday ? <View style={styles.todayRing} /> : null}
      {dot}
    </View>
  );
}

function Stat({ icon, value, label }: { icon: ReactNode; value: number; label: string }) {
  const styles = useStyles();
  return (
    <View style={styles.stat} accessible accessibilityLabel={`${label}: ${value}`}>
      {icon}
      <Text variant="caption" style={[styles.onFire, styles.statValue]}>
        {value}
      </Text>
      <Text variant="caption" style={styles.onFireSoft} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

function Legend({ swatch, children }: { swatch: ReactNode; children: string }) {
  const styles = useStyles();
  return (
    <View style={styles.legendItem}>
      {swatch}
      <Text variant="caption">{children}</Text>
    </View>
  );
}

const DOT = 30;
/** Desplazamiento horizontal mínimo (px) para cambiar de mes al deslizar. */
const SWIPE_MIN = 50;

const useStyles = themedStyles(() =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      justifyContent: 'center',
      // Margen mínimo a los costados; arriba y abajo lo pone el área segura (ver el componente).
      paddingHorizontal: spacing.md,
      backgroundColor: 'rgba(7,6,15,0.78)',
    },
    sheetWrap: { width: '100%', maxWidth: 420, maxHeight: '100%', alignSelf: 'center' },
    sheet: { gap: spacing.sm + 2, borderColor: colors.brandBorder, overflow: 'hidden' },
    flex: { flex: 1 },
    pressed: { opacity: 0.7 },
    hero: { borderRadius: 18, padding: spacing.md, gap: spacing.xs + 2 },
    heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    onFire: { color: '#FFFFFF' },
    onFireSoft: { color: 'rgba(255,255,255,0.88)' },
    closeButton: {
      width: 30,
      height: 30,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.22)',
    },
    heroBody: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    heroCount: { flex: 1 },
    bigNumber: { fontSize: 38, lineHeight: 42, fontVariant: ['tabular-nums'] },
    flameBox: { width: 58, height: 58, alignItems: 'center', justifyContent: 'center' },
    flameGlow: {
      position: 'absolute',
      width: 58,
      height: 58,
      borderRadius: 29,
      backgroundColor: '#FDE68A',
    },
    flameGlowCore: {
      position: 'absolute',
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: '#FFF7D6',
    },
    flameArt: { width: 48, height: 48 },
    milestone: { gap: 6 },
    tierRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    tierChip: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xxs,
      borderRadius: radii.pill,
      backgroundColor: 'rgba(0,0,0,0.22)',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.35)',
    },
    milestoneRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    track: {
      height: 10,
      borderRadius: 5,
      backgroundColor: 'rgba(0,0,0,0.25)',
      overflow: 'hidden',
    },
    trackFill: { height: '100%', borderRadius: 5, backgroundColor: '#FDE68A' },
    status: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      padding: spacing.sm,
      borderRadius: 14,
      borderWidth: 1,
    },
    statusSafe: { backgroundColor: 'rgba(52,211,153,0.1)', borderColor: colors.success },
    statusRisk: { backgroundColor: 'rgba(251,146,60,0.1)', borderColor: colors.streak },
    cta: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      paddingVertical: 8,
      borderRadius: 14,
    },
    ctaPressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
    // Las tres en una sola fila: se achican si el ancho no alcanza.
    stats: { flexDirection: 'row', gap: 6 },
    stat: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 7,
      flexShrink: 1,
      paddingVertical: 3,
      borderRadius: 999,
      backgroundColor: 'rgba(0,0,0,0.25)',
    },
    statValue: { fontWeight: '900', fontVariant: ['tabular-nums'] },
    tabular: { fontVariant: ['tabular-nums'] },
    monthRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    monthTitle: { flex: 1, textAlign: 'center' },
    navButton: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceRaised,
    },
    navDisabled: { opacity: 0.35 },
    week: { flexDirection: 'row' },
    grid: { gap: 2, minHeight: 6 * DOT, overflow: 'hidden' },
    weeks: { gap: 2 },
    cell: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: DOT },
    band: {
      position: 'absolute',
      top: 4,
      bottom: 4,
      backgroundColor: 'rgba(251,146,60,0.28)',
    },
    bandPerfect: {
      position: 'absolute',
      top: 4,
      bottom: 4,
      backgroundColor: 'rgba(245,197,66,0.32)',
    },
    bandLeft: { left: 0, right: '50%' },
    bandRight: { left: '50%', right: 0 },
    dayDot: {
      width: DOT,
      height: DOT,
      borderRadius: DOT / 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dayText: { fontWeight: '600', fontVariant: ['tabular-nums'] },
    dayTextOn: { color: '#FFFFFF', fontWeight: '800' },
    future: { opacity: 0.4 },
    studiedDot: { backgroundColor: '#F97316' },
    perfectDot: { backgroundColor: colors.goldStrong },
    todayStudied: { borderWidth: 2, borderColor: '#FFFFFF' },
    frozen: { backgroundColor: 'rgba(56,189,248,0.22)' },
    today: { borderWidth: 2, borderColor: colors.primaryBright },
    todayRing: {
      position: 'absolute',
      width: DOT,
      height: DOT,
      borderRadius: DOT / 2,
      borderWidth: 2,
      borderColor: colors.primaryBright,
    },
    state: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
    loading: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    legend: {
      flexDirection: 'row',
      justifyContent: 'center',
      flexWrap: 'wrap',
      columnGap: spacing.md,
      rowGap: spacing.xs,
      paddingTop: spacing.sm,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.border,
    },
    legendItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    swatch: {
      width: 14,
      height: 14,
      borderRadius: 7,
      alignItems: 'center',
      justifyContent: 'center',
    },
  }),
);
