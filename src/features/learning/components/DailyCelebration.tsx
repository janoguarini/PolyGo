import * as Haptics from 'expo-haptics';
import { Bell, Check, Flame, Snowflake, Target } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { isStreakShareMilestone, type ShareAchievement } from '@shared/share';

import {
  calmEnter,
  softPop,
  Button,
  Card,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { Confetti } from '@/features/battle/components/Confetti';
import { useMyProfile } from '@/features/profile/hooks';
import { usePhonePermission } from '@/features/push/permission';
import { usePassiveAsk } from '@/features/push/usePassiveAsk';
import { acceptPushOffer } from '@/features/reminders/acceptPush';
import { useReminderPrefs, useSetReminderPrefs } from '@/features/reminders/hooks';
import { pushOfferStrings } from '@/features/reminders/pushOfferStrings';
import { useStreakPushTest } from '@/features/reminders/useStreakPushTest';
import { trackShare } from '@/features/share/events';
import { canShareImages } from '@/features/share/native';
import { ShareAchievementModal } from '@/features/share/ShareAchievement';
import { shareStrings } from '@/features/share/strings';
import { remindersSupported } from '@/features/reminders/notifications';
import { DEFAULT_REMINDER, formatReminderTime } from '@/features/reminders/schedule';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';
import { playSound } from '@/lib/sounds';

import { useLearningSummary } from '../hooks';
import { daysLabel, streakWeek, type Celebration } from '../streak';
import {
  flameTier,
  flameTierIndex,
  goalPolys,
  streakGameStrings,
  streakGoal,
} from '../streakLevels';
import { streakStrings } from '../strings';

type Strings = (typeof streakStrings)['es'];

function headline(c: Celebration, t: Strings) {
  if (!c.streakExtended) return t.goalMet;
  if (c.streakDays <= 1) return t.streakStarted;
  return t.inARow(daysLabel(c.streakDays));
}

function subtitle(c: Celebration, t: Strings) {
  if (!c.streakExtended) return t.goalToday(c.goalMinutes);
  if (c.streakDays <= 1) return t.comeBackSecond;
  return t.comeBack;
}

/** Festejo de la primera sesión del día (racha) y/o de cumplir el objetivo diario. */
export function DailyCelebration({
  celebration,
  onContinue,
}: {
  celebration: Celebration;
  onContinue: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(streakStrings);
  const summary = useLearningSummary();
  const week = streakWeek(
    celebration.streakDays,
    true,
    new Date(),
    summary.data?.frozen_dates ?? [],
  );
  const reminder = useReminderPrefs();
  const setReminder = useSetReminderPrefs('reminder');
  // «¡Empezaste tu racha!»: en el grupo B, la pregunta por los avisos va acá mismo.
  const push = useStreakPushTest(celebration.streakExtended && celebration.streakDays <= 1);
  const reminderOff =
    push.settled &&
    !push.ask &&
    remindersSupported &&
    celebration.streakExtended &&
    reminder.data?.enabled === false;
  // Sin el permiso del teléfono, activarlo es otro pedido: vale la regla de uno por día.
  const phone = usePhonePermission();
  const mayAsk = usePassiveAsk('reminder', reminderOff && phone?.granted === false);
  const offerReminder = reminderOff && (phone?.granted === true || mayAsk);

  const reduceMotion = useReducedMotion();
  const tier = flameTier(celebration.streakDays);
  const days = celebration.streakDays;
  // Subió de nivel la llama hoy, o cumplió una meta: festejo grande (confeti y «¡wujuu!»).
  const big =
    celebration.streakExtended &&
    (flameTierIndex(days) > flameTierIndex(days - 1) || streakGoal(days).reached);

  // Sin racha nueva (sólo el objetivo): la vibración de siempre. Con racha: golpe cuando el número
  // cambia, sonido según el nivel de la llama y, si es un festejo grande, el «¡wujuu!» después.
  useEffect(() => {
    if (Platform.OS === 'web') return;
    if (!celebration.streakExtended) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      return;
    }
    const level = flameTierIndex(days);
    const timers = [
      setTimeout(
        () => {
          playSound(level === 0 ? 'streak1' : level === 1 ? 'streak2' : 'streak3');
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        },
        reduceMotion ? 0 : FLIP_MS,
      ),
      setTimeout(
        () => void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
        reduceMotion ? 0 : TODAY_MS,
      ),
    ];
    if (big) timers.push(setTimeout(() => playSound('cheer'), reduceMotion ? 300 : 1300));
    return () => timers.forEach(clearTimeout);
  }, [celebration.streakExtended, days, big, reduceMotion]);

  // Hito de racha (3, 7, 14, 30, 50, 100…): se festeja aparte y se puede compartir como historia.
  const ts = useStrings(shareStrings);
  const language = useMyProfile().data?.profile.target_language;
  const milestone = celebration.streakExtended && isStreakShareMilestone(celebration.streakDays);
  const [sharing, setSharing] = useState<ShareAchievement | null>(null);
  const offerShare = milestone && canShareImages && Boolean(language);
  const { streakDays } = celebration;
  useEffect(() => {
    if (offerShare && language)
      trackShare('share_offered', { kind: 'streak', days: streakDays, language });
  }, [offerShare, language, streakDays]);

  return (
    <Screen
      edges={['top', 'bottom']}
      footer={
        offerShare && language ? (
          <View style={styles.footer}>
            <Button
              label={ts.shareAchievement}
              size="lg"
              onPress={() => setSharing({ kind: 'streak', days: celebration.streakDays, language })}
            />
            <Button label={t.continue} variant="ghost" onPress={onContinue} />
          </View>
        ) : push.ask ? (
          <PushQuestion onContinue={onContinue} />
        ) : push.settled ? (
          <Button label={t.continue} size="lg" onPress={onContinue} />
        ) : undefined
      }
    >
      <ShareAchievementModal achievement={sharing} onClose={() => setSharing(null)} />
      {celebration.streakExtended ? (
        <StreakHero
          days={celebration.streakDays}
          title={milestone ? ts.streakMilestone(celebration.streakDays) : headline(celebration, t)}
          subtitle={subtitle(celebration, t)}
        />
      ) : (
        <Animated.View entering={calmEnter()} style={styles.hero}>
          <Target color={colors.success} size={96} />
          <Text variant="title" align="center">
            {headline(celebration, t)}
          </Text>
          <Text color="textMuted" align="center">
            {subtitle(celebration, t)}
          </Text>
        </Animated.View>
      )}

      {celebration.streakExtended ? (
        <Animated.View entering={reduceMotion ? undefined : FadeIn.delay(300).duration(350)}>
          <Card style={styles.week} accessibilityLabel={t.yourWeek}>
            {week.map((d, i) => {
              // Los días encendidos se prenden uno detrás del otro; hoy, último y con onda.
              const order = week.slice(0, i).filter((w) => w.active).length;
              const delay = d.isToday ? TODAY_MS : 450 + order * 110;
              return (
                <View key={i} style={styles.day}>
                  <Text variant="caption" color={d.isToday ? 'streak' : 'textMuted'}>
                    {d.label}
                  </Text>
                  <View style={styles.dot}>
                    {d.isToday && d.active && !reduceMotion ? (
                      <Ring color={tier.color} delayMs={TODAY_MS} />
                    ) : null}
                    {d.active || d.frozen ? (
                      <Animated.View
                        entering={reduceMotion ? undefined : softPop(delay, 0.8)}
                        style={[
                          styles.dotFill,
                          d.active
                            ? { backgroundColor: d.isToday ? tier.color : colors.streak }
                            : styles.dotFrozen,
                        ]}
                      >
                        {d.active ? (
                          <Check color={colors.backgroundDeep} size={16} strokeWidth={3} />
                        ) : (
                          <Snowflake color={colors.backgroundDeep} size={16} strokeWidth={3} />
                        )}
                      </Animated.View>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </Card>
        </Animated.View>
      ) : null}

      {celebration.streakExtended ? <NextGoal days={celebration.streakDays} /> : null}

      {celebration.goalMet && celebration.streakExtended ? (
        <Card style={styles.goal}>
          <Target color={colors.success} size={22} />
          <Text variant="bodyStrong" style={styles.flex}>
            {t.alsoGoal(celebration.goalMinutes)}
          </Text>
        </Card>
      ) : null}

      {offerReminder ? (
        <Card style={styles.reminder}>
          <Text variant="bodyStrong">{t.remindTitle}</Text>
          <Text variant="caption">{t.remindBody(formatReminderTime(DEFAULT_REMINDER))}</Text>
          <Button
            label={t.enableReminder}
            variant="secondary"
            loading={setReminder.isPending}
            icon={<Bell color={colors.text} size={18} />}
            onPress={() => setReminder.mutate({ ...DEFAULT_REMINDER, enabled: true })}
          />
          {setReminder.data && setReminder.data !== 'granted' ? (
            <Text variant="caption" color="danger">
              {t.noPermission}
            </Text>
          ) : null}
        </Card>
      ) : null}
      {remindersSupported && setReminder.data === 'granted' ? (
        <Text variant="caption" align="center" color="success">
          {t.reminderSet(formatReminderTime(DEFAULT_REMINDER))}
        </Text>
      ) : null}
      {big ? (
        <Confetti palette={[tier.color, colors.streak, '#FACC15', '#FFFFFF']} pieces={24} />
      ) : null}
    </Screen>
  );
}

/**
 * Prueba «avisos-en-racha», grupo B. «Sí» abre el permiso del sistema y sigue con lo que respondan;
 * «Ahora no» no lo abre (se puede volver a ofrecer al perder la racha o al subir de rango).
 */
function PushQuestion({ onContinue }: { onContinue: () => void }) {
  const styles = useStyles();
  const t = useStrings(streakStrings);
  const tp = useStrings(pushOfferStrings);
  const [asking, setAsking] = useState(false);
  return (
    <View style={styles.footer}>
      <Text variant="heading" align="center">
        {t.remindTitle}
      </Text>
      <Text variant="caption" align="center">
        {tp.body}
      </Text>
      <Button
        label={tp.acceptMe}
        size="lg"
        loading={asking}
        icon={<Bell color={colors.onPrimary} size={18} />}
        onPress={() => {
          setAsking(true);
          void acceptPushOffer('streak').then(onContinue);
        }}
      />
      <Button
        label={tp.later}
        variant="ghost"
        disabled={asking}
        onPress={() => {
          track('push_prompt_dismissed', { source: 'streak' });
          onContinue();
        }}
      />
    </View>
  );
}

/** El número cambia de ayer a hoy en este momento (con el golpe y el sonido). */
const FLIP_MS = 750;
/** El día de hoy se prende en la semana (con la onda). */
const TODAY_MS = 1150;

/** Llama grande que evoluciona por nivel, resplandor, chispas, el número que sube y el nivel. */
function StreakHero({ days, title, subtitle }: { days: number; title: string; subtitle: string }) {
  const styles = useStyles();
  const t = useStrings(streakStrings);
  const tg = useStrings(streakGameStrings);
  const reduceMotion = useReducedMotion();
  const tier = flameTier(days);
  const evolved = flameTierIndex(days) > flameTierIndex(days - 1);
  const [shown, setShown] = useState(reduceMotion ? days : days - 1);
  const plus = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setTimeout(() => setShown(days), FLIP_MS);
    plus.value = withDelay(
      FLIP_MS,
      withTiming(1, { duration: 900, easing: Easing.out(Easing.quad) }),
    );
    return () => clearTimeout(timer);
  }, [days, reduceMotion, plus]);

  const plusStyle = useAnimatedStyle(() => ({
    opacity: plus.value === 0 ? 0 : 1 - plus.value,
    transform: [{ translateY: -26 * plus.value }, { scale: 1 + 0.1 * plus.value }],
  }));

  return (
    <View style={styles.hero}>
      <View
        style={styles.flameStage}
        accessible
        accessibilityLabel={t.streakLabel(daysLabel(days))}
      >
        {reduceMotion ? null : <Glow color={tier.color} />}
        {reduceMotion ? null : <Embers color={tier.color} />}
        <Animated.View entering={reduceMotion ? undefined : softPop(0, 0.9)}>
          <Flame color={tier.color} fill={tier.color} size={112} />
        </Animated.View>
      </View>
      <View style={styles.numberRow}>
        <Animated.View
          key={shown}
          entering={reduceMotion || shown !== days ? undefined : softPop(0, 0.85)}
        >
          <Text style={[styles.number, { color: tier.color }]}>{shown}</Text>
        </Animated.View>
        {reduceMotion ? null : (
          <Animated.View style={[styles.plus, plusStyle]} pointerEvents="none">
            <Text style={[styles.plusText, { color: tier.color }]}>+1</Text>
          </Animated.View>
        )}
      </View>
      <Animated.View
        entering={reduceMotion ? undefined : softPop(FLIP_MS + 150)}
        style={[styles.tierChip, { borderColor: tier.color }]}
      >
        <Text variant="bodyStrong" style={{ color: tier.color }}>
          🔥 {evolved ? tg.evolved : tg.tiers[tier.key]}
        </Text>
      </Animated.View>
      <Animated.View
        entering={reduceMotion ? undefined : FadeIn.delay(200).duration(350)}
        style={styles.titles}
      >
        <Text variant="title" align="center">
          {title}
        </Text>
        <Text color="textMuted" align="center">
          {subtitle}
        </Text>
      </Animated.View>
    </View>
  );
}

/** Resplandor del color de la llama que late unas veces detrás. */
function Glow({ color }: { color: string }) {
  const styles = useStyles();
  const pulse = useSharedValue(0);
  useEffect(() => {
    // Late tres veces y se apaga hasta quedar un halo tenue (sin desenfoque en RN, un disco fuerte se ve duro).
    pulse.value = withDelay(
      150,
      withSequence(
        withRepeat(
          withSequence(
            withTiming(1, { duration: 800, easing: Easing.inOut(Easing.quad) }),
            withTiming(0.35, { duration: 800, easing: Easing.inOut(Easing.quad) }),
          ),
          2,
          false,
        ),
        withTiming(0, { duration: 900 }),
      ),
    );
  }, [pulse]);
  const style = useAnimatedStyle(() => ({
    opacity: 0.08 + 0.12 * pulse.value,
    transform: [{ scale: 0.9 + 0.12 * pulse.value }],
  }));
  return <Animated.View style={[styles.glow, { backgroundColor: color }, style]} />;
}

const EMBERS = 6;

/** Chispas que suben desde la llama. */
function Embers({ color }: { color: string }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: EMBERS }, (_, i) => (
        <Ember key={i} index={i} color={i % 3 === 0 ? '#FACC15' : color} />
      ))}
    </View>
  );
}

function rand(i: number, salt: number) {
  const x = Math.sin(i * 91.7 + salt * 271.3) * 43758.5453;
  return x - Math.floor(x);
}

function Ember({ index, color }: { index: number; color: string }) {
  const styles = useStyles();
  const t = useSharedValue(0);
  const x = (rand(index, 1) - 0.5) * 120;
  const drift = (rand(index, 2) - 0.5) * 40;
  const size = 4 + rand(index, 3) * 5;
  const rise = 60 + rand(index, 4) * 40;
  const delay = 250 + rand(index, 5) * 900;
  const duration = 1100 + rand(index, 6) * 700;
  useEffect(() => {
    t.value = withDelay(delay, withTiming(1, { duration, easing: Easing.out(Easing.quad) }));
  }, [t, delay, duration]);
  const style = useAnimatedStyle(() => ({
    opacity: t.value === 0 ? 0 : 1 - t.value,
    transform: [
      { translateX: x + drift * t.value },
      { translateY: -rise * t.value },
      { scale: 1 - 0.5 * t.value },
    ],
  }));
  return (
    <Animated.View
      style={[
        styles.ember,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
        style,
      ]}
    />
  );
}

/** Onda que se expande alrededor del día de hoy cuando se prende. */
function Ring({ color, delayMs }: { color: string; delayMs: number }) {
  const styles = useStyles();
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withDelay(
      delayMs,
      withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) }),
    );
  }, [t, delayMs]);
  const style = useAnimatedStyle(() => ({
    opacity: t.value === 0 ? 0 : 1 - t.value,
    transform: [{ scale: 1 + 0.6 * t.value }],
  }));
  return <Animated.View style={[styles.ring, { borderColor: color }, style]} />;
}

/** Próxima meta: la barra avanza de ayer a hoy; al cumplirla, se llena y anuncia la siguiente. */
function NextGoal({ days }: { days: number }) {
  const styles = useStyles();
  const t = useStrings(streakStrings);
  const tg = useStrings(streakGameStrings);
  const reduceMotion = useReducedMotion();
  const goal = streakGoal(days);
  const nextTier = flameTier(goal.reached ? goal.next : goal.goal);
  const evolvesAtGoal = !goal.reached && nextTier.key !== flameTier(days).key;
  // Premio de la meta que viene (el servidor lo paga una sola vez por meta, según tu mejor racha).
  const reward = goalPolys(goal.reached ? goal.next : goal.goal);
  const fill = useSharedValue(reduceMotion ? goal.to : goal.from);
  useEffect(() => {
    if (reduceMotion) return;
    fill.value = withDelay(
      1500,
      withTiming(goal.to, { duration: 800, easing: Easing.out(Easing.cubic) }),
    );
  }, [fill, goal.to, reduceMotion]);
  const barStyle = useAnimatedStyle(() => ({ width: `${fill.value * 100}%` }));
  const color = goal.reached ? colors.gold : flameTier(days).color;

  return (
    <Animated.View entering={reduceMotion ? undefined : FadeIn.delay(1300).duration(350)}>
      <Card style={[styles.goalCard, goal.reached && styles.goalReached]}>
        <View style={styles.goalHead}>
          <Text variant="overline" color={goal.reached ? 'gold' : 'textMuted'} style={styles.flex}>
            {goal.reached ? tg.reached(goal.goal) : tg.nextGoal}
          </Text>
          <Text variant="bodyStrong" color="textStrong">
            🏆 {t.days(goal.goal)}
          </Text>
        </View>
        <View style={styles.goalTrack}>
          <Animated.View style={[styles.goalFill, { backgroundColor: color }, barStyle]} />
        </View>
        <Text variant="caption">
          {[
            goal.reached ? tg.nextAfter(goal.next) : tg.left(goal.left),
            reward ? `+${reward} Polys` : null,
            evolvesAtGoal ? tg.evolves(tg.tiers[nextTier.key]) : null,
          ]
            .filter(Boolean)
            .join(' · ')}
        </Text>
      </Card>
    </Animated.View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    hero: { alignItems: 'center', gap: spacing.sm, paddingTop: spacing.huge },
    footer: { gap: spacing.xs },
    titles: { alignItems: 'center', gap: spacing.xs, marginTop: spacing.xs },
    flameStage: { width: 200, height: 150, alignItems: 'center', justifyContent: 'center' },
    glow: { position: 'absolute', width: 170, height: 170, borderRadius: 85 },
    ember: { position: 'absolute', bottom: 30, left: 100 },
    numberRow: {
      height: 70,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: -spacing.sm,
    },
    number: { fontSize: 60, lineHeight: 70, fontWeight: '900', fontVariant: ['tabular-nums'] },
    plus: { position: 'absolute', right: -44, top: 6 },
    plusText: { fontSize: 24, lineHeight: 30, fontWeight: '900' },
    tierChip: {
      borderWidth: 1.5,
      borderRadius: radii.pill,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xxs,
    },
    week: { flexDirection: 'row', justifyContent: 'space-between' },
    day: { alignItems: 'center', gap: spacing.xs },
    dot: {
      width: 30,
      height: 30,
      borderRadius: radii.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceHighlight,
    },
    dotFill: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: radii.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dotFrozen: { backgroundColor: colors.info },
    ring: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: radii.pill,
      borderWidth: 2,
    },
    goalCard: { gap: spacing.sm },
    goalReached: { borderColor: colors.goldStrong },
    goalHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    goalTrack: {
      height: 12,
      borderRadius: 6,
      backgroundColor: colors.surfaceHighlight,
      overflow: 'hidden',
    },
    goalFill: { height: '100%', borderRadius: 6 },
    goal: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    flex: { flex: 1 },
    reminder: { gap: spacing.sm },
  }),
);
