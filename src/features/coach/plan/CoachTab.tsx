import { router } from 'expo-router';
import { ChevronRight, Layers, ListChecks, Play, Zap } from 'lucide-react-native';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type ScrollViewInstance,
  type ViewInstance,
} from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import {
  BrandCard,
  Button,
  Mascot,
  MIN_TOUCH,
  Screen,
  Text,
  colors,
  spacing,
  themedStyles,
} from '@/design-system';
import { plusHref } from '@/features/plus/plusLink';
import { useNextLessonId } from '@/features/onboarding/tour';
import { LegendaryChest } from '@/features/welcomeRewards/LegendaryChest';
import { useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';
import { useTabPressScroll } from '@/lib/useTabPressScroll';

import { useIntroSeen, type CoachHomeOn } from './api';
import { usePlanCopy } from './copy';
import { trackCoach, useSeen } from './events';
import { launch, useFlight } from './flight';
import { FlightLayer } from './FlightLayer';
import { PlanIntro } from './PlanIntro';
import { asksFirst, TodayCard } from './TodayCard';
import { WeekPath } from './WeekPath';
import { WordCard } from './WordCard';

/** La pestaña Coach: hoy, la palabra del día, la semana, y el repaso libre. */
export function CoachTab({
  home,
  refreshing,
  onRefresh,
}: {
  home: CoachHomeOn;
  refreshing: boolean;
  onRefresh: () => void;
}) {
  const styles = useStyles();
  const t = usePlanCopy();
  const scrollRef = useRef<ScrollViewInstance>(null);
  useTabPressScroll(scrollRef);
  const g = useStrings(coachGameStrings);
  const reduced = useReducedMotion();
  const seen = useIntroSeen();
  const weekY = useRef(0);
  const flight = useFlight();
  // La tira de los 7 días: cada tema de la presentación vuela a su lugar.
  const days = useRef(new Map<number, ViewInstance | null>());
  const [ready, setReady] = useState(false);
  const dayRef = useCallback((day: number, view: ViewInstance | null) => {
    days.current.set(day, view);
  }, []);
  const { plan, started, news } = home;
  const found = plan?.intro ?? (plan ? news : null);
  useSeen(
    'plan_viewed',
    plan && !found
      ? {
          day: home.today.day,
          status: home.today.status,
          week: plan.week,
          free_left: home.trial_remaining,
          plus: home.plus,
        }
      : null,
  );
  if (plan && found) {
    const kind = plan.intro ? 'first' : 'news';
    return (
      <PlanIntro
        key={kind}
        kind={kind}
        errors={found.errors}
        rows={found.rows ?? []}
        offer={home.today.status === 'locked'}
        freeLeft={home.trial_remaining}
        plus={home.plus}
        onWeek={(tiles) => {
          setReady(false);
          launch(tiles);
          seen(plan.id);
        }}
        onPlus={() => {
          trackCoach('plus_offer_tapped', { place: 'intro', type: kind });
          seen(plan.id);
          router.push(plusHref('coach_intro'));
        }}
      />
    );
  }

  const ask = plan !== null && asksFirst(home);
  const { status } = home.today;
  const { to_train: left } = home.counts;
  const pending = home.chest?.pending;
  return (
    <Screen
      scrollRef={scrollRef}
      onRefresh={onRefresh}
      refreshing={refreshing}
      contentStyle={styles.content}
      overlay={
        flight && ready ? (
          <FlightLayer flight={flight} dayView={(day) => days.current.get(day)} />
        ) : null
      }
    >
      <View style={[styles.header, plan && !ask && styles.headerFox]}>
        <Text variant="display" accessibilityRole="header" style={styles.flex}>
          {t.title}
        </Text>
        {/* Parado sobre la tarjeta de hoy. Con las 6 preguntas, el zorro va adentro. */}
        {ask ? null : plan ? (
          <View pointerEvents="none" style={styles.fox}>
            <Mascot
              pose={status === 'done' ? 'celebrate' : status === 'locked' ? 'wave' : 'pointUp'}
              height={104}
            />
          </View>
        ) : (
          <View pointerEvents="none">
            <Mascot pose="thinking" height={64} />
          </View>
        )}
      </View>

      {pending ? <PendingChest {...pending} /> : null}

      {!started ? (
        <NoLessons />
      ) : plan ? (
        <TodayCard
          home={home}
          dayRef={dayRef}
          onReady={() => setReady(true)}
          onWeek={() => scrollRef.current?.scrollTo({ y: weekY.current, animated: !reduced })}
        />
      ) : (
        <ClassicToday />
      )}

      <WordCard />

      {/* Antes de las 6 preguntas todavía no hay semana que mostrar. */}
      {plan && !ask ? (
        <View onLayout={(e) => (weekY.current = e.nativeEvent.layout.y)}>
          <Section title={t.week}>
            <WeekPath home={home} />
          </Section>
        </View>
      ) : null}

      {started ? (
        <View>
          <Row
            icon={<ListChecks color={colors.primarySoft} size={22} />}
            title={t.allErrors}
            subtitle={left > 0 ? `${left} ${g.toTrain}` : undefined}
            onPress={() => router.push('/coach-errors')}
          />
        </View>
      ) : null}

      <Section title={t.freeReview}>
        <Row
          icon={<Zap color={colors.primarySoft} size={22} />}
          title={t.freePractice}
          subtitle={t.freePracticeSub}
          onPress={() => router.push({ pathname: '/review', params: { mode: 'practice' } })}
        />
        <Row
          icon={<Layers color={colors.primarySoft} size={22} />}
          title={t.topicReview}
          subtitle={t.topicReviewSub}
          onPress={() => router.push('/review-topics')}
        />
      </Section>
    </Screen>
  );
}

/** Terminó una semana y no abrió su cofre: sigue acá hasta que lo abra. */
function PendingChest({ plan, week }: { plan: string; week: number }) {
  const styles = useStyles();
  const w = useStrings(coachWeekStrings);
  return (
    <BrandCard contentStyle={styles.card}>
      <View style={styles.pending}>
        <LegendaryChest size={72} open={false} celebrate={false} />
        <View style={styles.flex}>
          <Text variant="bodyStrong" color="textStrong" accessibilityRole="header">
            {w.pendingTitle}
          </Text>
          <Text color="text">{w.pendingBody(week)}</Text>
        </View>
      </View>
      <Button
        label={w.pendingCta}
        variant="gold"
        onPress={() => router.push({ pathname: '/coach-week', params: { plan } })}
      />
    </BrandCard>
  );
}

/** Todavía no hizo ninguna lección: su Coach necesita una para empezar. */
function NoLessons() {
  const styles = useStyles();
  const t = usePlanCopy();
  const lesson = useNextLessonId();
  return (
    <BrandCard highlight glow contentStyle={styles.card}>
      <Text variant="title" color="textStrong" accessibilityRole="header">
        {t.noLessons}
      </Text>
      <Button
        label={t.noLessonsCta}
        size="lg"
        onPress={() =>
          lesson
            ? router.push({ pathname: '/lesson/[id]', params: { id: lesson } })
            : router.navigate('/')
        }
      />
    </BrandCard>
  );
}

/** Curso sin plan: la sesión de siempre. */
function ClassicToday() {
  const styles = useStyles();
  const t = usePlanCopy();
  return (
    <BrandCard highlight glow contentStyle={styles.card}>
      <Text variant="title" color="textStrong" accessibilityRole="header">
        {t.classicTitle}
      </Text>
      <Text color="text">{t.classicBody}</Text>
      <Button
        label={t.start}
        size="lg"
        icon={<Play color={colors.onPrimary} fill={colors.onPrimary} size={18} />}
        onPress={() => router.push('/coach')}
      />
    </BrandCard>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const styles = useStyles();
  return (
    <View style={styles.section}>
      <Text variant="heading" color="textStrong" accessibilityRole="header">
        {title}
      </Text>
      {children}
    </View>
  );
}

export function Row({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  onPress: () => void;
}) {
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {icon}
      <View style={styles.flex}>
        <Text variant="bodyStrong" color="textStrong">
          {title}
        </Text>
        {subtitle ? <Text variant="caption">{subtitle}</Text> : null}
      </View>
      <ChevronRight color={colors.textSubtle} size={20} />
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: { gap: spacing.xxl },
    header: { flexDirection: 'row', alignItems: 'center' },
    headerFox: { alignItems: 'flex-start', height: 84, marginBottom: -30, zIndex: 1 },
    fox: { position: 'absolute', right: 6, bottom: -8 },
    flex: { flex: 1 },
    card: { gap: spacing.md, padding: spacing.xl },
    pending: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    section: { gap: spacing.sm },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: MIN_TOUCH + 12,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.sm,
    },
    pressed: { opacity: 0.7 },
  }),
);
